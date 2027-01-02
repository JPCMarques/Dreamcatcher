// Turns the text tables in data/ into checklist items, and works out schedules and resets.
(function () {
  const DC = window.DC;
  const lines = t => t.trim().split("\n");
  const slug = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  DC.slug = slug;

  const DAYS = "UMTWRFS";
  // Returns seven lists (Sunday first) of [from, to] hours, or null when there is no schedule.
  DC.parseSchedule = function (text) {
    if (!text) return null;
    const week = [[], [], [], [], [], [], []];
    for (const token of text.split(" ")) {
      const [days, range] = token.split("@");
      const hours = range ? range.split("-").map(Number) : [0, 24];
      for (const d of days === "*" ? DAYS : days) week[DAYS.indexOf(d)].push(hours);
    }
    return week;
  };
  DC.isAlways = week => week.every(d => d.length === 1 && d[0][0] === 0 && d[0][1] === 24);
  DC.isOpen = function (week, date) {
    const h = date.getHours() + date.getMinutes() / 60;
    return week[date.getDay()].some(([a, b]) => h >= a && h < b);
  };

  // Every schedule starts and ends on the hour, so checking each hour of the next week finds the next change.
  const hourAfter = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours() + n);
  DC.nextCycle = function (items, now) {
    const open = d => items.filter(i => DC.isOpen(i.week, d));
    const key = list => list.map(i => i.id).join();
    const current = key(open(now));
    for (let n = 1; n <= 169; n++) {
      const at = hourAfter(now, n), list = open(at);
      if (key(list) !== current) return { at, items: list };
    }
    return null;
  };
  DC.closesAt = function (item, now) {
    for (let n = 1; n <= 169; n++) { const at = hourAfter(now, n); if (!DC.isOpen(item.week, at)) return at; }
    return null;
  };

  // The moment the current period of a repeatable task began.
  DC.lastReset = function (kind, now) {
    const d = new Date(now);
    if (kind === "midnight") d.setHours(0, 0, 0, 0);
    else if (kind === "five") { d.setHours(5, 0, 0, 0); if (d > now) d.setDate(d.getDate() - 1); }
    else if (kind === "stalls") { d.setUTCHours(8, 0, 0, 0); if (d > now) d.setUTCDate(d.getUTCDate() - 1); }
    else if (kind === "monday") { d.setHours(5, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); if (d > now) d.setDate(d.getDate() - 7); }
    else if (kind === "wednesday") { d.setUTCHours(13, 0, 0, 0); d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 4) % 7); if (d > now) d.setUTCDate(d.getUTCDate() - 7); }
    return d.getTime();
  };

  const hour = h => h % 24 === 0 ? "midnight" : h === 12 ? "noon" : (h % 12) + (h < 12 ? " AM" : " PM");
  const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  DC.describeSchedule = function (week) {
    if (DC.isAlways(week)) return "Any time";
    const groups = new Map();
    week.forEach((ranges, d) => {
      if (!ranges.length) return;
      const text = ranges.map(([a, b]) => a === 0 && b === 24 ? "all day" : hour(a) + " to " + hour(b)).join(" and ");
      groups.set(text, (groups.get(text) || []).concat(DAY_NAMES[d]));
    });
    return [...groups].map(([text, days]) => (days.length === 7 ? "Daily" : days.join(", ")) + " " + text).join(". ");
  };

  const item = (cat, name, area, detail, extra) => Object.assign({ id: cat + ":" + slug(name), name, area, detail: detail || "" }, extra);
  const grouped = (cat, text, prefix) => lines(text).flatMap(l => {
    const bar = l.indexOf("|"), colon = l.indexOf(": ", bar), area = l.slice(0, bar), group = l.slice(bar + 1, colon);
    return l.slice(colon + 2).split("; ").map(n => Object.assign(item(cat, prefix ? group + " " + n : n, area, group), { name: n, group }));
  });

  const critters = lines(DC.critters).map(l => {
    const [name, species, area, where, sched, note] = l.split("|");
    return item("critters", name, area, where, { group: species, week: DC.parseSchedule(sched), note });
  });
  const fish = lines(DC.fish).map(l => {
    const [name, area, ripple, where, sched, note] = l.split("|");
    return item("fish", name, area, where + (ripple ? ". " + ripple + " ripple" : ""), { week: DC.parseSchedule(sched), note });
  });
  const gems = lines(DC.gems).flatMap(l => {
    const [name, area, where, shiny] = l.split("|");
    return [name].concat(shiny ? ["Shiny " + name] : []).map(n => item("gems", n, area, where));
  });
  const COURSES = { A: "Appetizer", E: "Entrée", D: "Dessert" };
  const meals = Object.entries(DC.meals).flatMap(([area, text]) => lines(text).map(l => {
    const [name, type, ingredients] = l.split("|");
    return item("meals", name, area, ingredients || "Recipe to be added", { group: type ? COURSES[type[0]] : "Other", stars: +type[1] || 0 });
  }));
  const crafting = Object.keys(DC.crafting).flatMap(area =>
    lines(DC.crafting[area]).map(l => { const [n, m] = l.split("|"); return item("crafting", n, area, m); })
      .concat((DC.craftingNames[area] || "").split("; ").filter(Boolean).map(n => item("crafting", n, area, "Materials to be added"))));
  const companions = Object.entries(DC.companions).flatMap(([area, t]) => t.split("; ").map(n => item("companions", n, area, DC.companionNotes[n])));
  const characters = grouped("characters", DC.characters);
  characters.forEach(c => { c.detail = [c.group, DC.characterNotes[c.name]].filter(Boolean).join(". "); });
  const memories = [];
  // These sets have one picture for all their pages, saved under the set's name.
  const ONE_PICTURE = ["Aurora's Journals", "Gaston's Journal", "Jafar's Journal", "Cruella's Journals", "Rapunzel's Lyrics", "Monsters, Inc. Sticky Notes", "Agrabah Marketplace Diaries", "TripleDent Gum Wrappers"];
  // Dreamlight Valley Memories keep their short names, "Memory 12", so ticks saved earlier still count.
  for (const row of DC.memoryGroups) {
    const [label, group, which, area] = typeof row[1] === "number" ? [row[0] + " Memory", row[0], row[1]] : row, short = label === "Dreamlight Valley Memory";
    if (group === "Old Ruler's Lost Diaries") for (let n = 1; n <= 62; n++) { if (n !== 22) memories.push(item("memories", label + " " + n, n >= 50 && n <= 58 ? "ei" : "dv", DC.diaries[n], { group })); }
    else for (const n of Array.isArray(which) ? which : Array.from({ length: which }, (x, k) => k + 1))
      memories.push(item("memories", (short ? "Memory" : label) + " " + n, area || (short && Object.keys(DC.memoryAreas).find(a => DC.memoryAreas[a].includes(n))) || "dv", short ? DC.memoryNotes[n] : "", { group, icon: ONE_PICTURE.includes(group) ? group : label + " " + n }));
  }
  // Notes in DC.extraWhere are "text" or "heading|text". For companions and memories the text also shows in the list.
  const extra = name => { const v = DC.extraWhere[name], bar = v.indexOf("|"); return bar < 0 ? ["Find it", v] : [v.slice(0, bar), v.slice(bar + 1)]; };
  for (const i of companions.concat(memories)) if (DC.extraWhere[i.name]) i.detail = extra(i.name)[1] || extra(i.name)[0];
  const puzzles = lines(DC.puzzles).map(l => { const [group, area, n, how] = l.split("|"); return item("puzzles", n, area, how, { group }); });

  const byDetail = (cat, area, table, more) => Object.entries(table).flatMap(([how, names]) => names.split("; ").map(n => item(cat, n, area, how, more)));
  const scramblecoin = byDetail("scramblecoin", "ei", DC.scramblecoin);
  scramblecoin.find(i => i.name === "Fairy Godmother").icon = "The Fairy Godmother";
  const gear = byDetail("gear", "wm", DC.gear);
  const tales = lines(DC.tales).map(l => { const [n, quest, cost] = l.split("|"); return item("tales", n, "sv", cost.replace(/\d+/g, "$& ×"), { quest, cost }); });

  // Furniture, clothing and motifs come grouped: { group: "name|source|area" lines }. The same name can't be ticked twice, so the first one counts.
  const fromGroups = (cat, table) => {
    const seen = new Set();
    return Object.entries(table).flatMap(([group, text]) => text.trim() ? lines(text).map(l => { const [n, how, area] = l.trim().split("|"); return item(cat, n, area || "dv", how, { group }); }) : [])
      .filter(i => !seen.has(i.id) && seen.add(i.id));
  };
  const BIG = [["furniture", "Furniture Sets", DC.furniture], ["clothing", "Clothing Sets", DC.clothing], ["motifs", "Touch of Magic Motifs", DC.motifs]].map(([id, title, table]) => ({ id, title, items: fromGroups(id, table) }));
  DC.notYet = BIG.filter(c => !c.items.length).map(c => c.title);

  DC.collections = [
    { id: "characters", title: "Characters", items: characters },
    { id: "critters", title: "Critters", items: critters, note: "Times are your local time." },
    { id: "companions", title: "Companions", items: companions, note: "Companions other than wild critters. Many come from past events or the Premium Shop." },
    { id: "fish", title: "Fish", items: fish },
    { id: "gems", title: "Gems", items: gems },
    { id: "foraging", title: "Foraging and materials", items: grouped("foraging", DC.foraging) },
    { id: "ingredients", title: "Ingredients", items: grouped("ingredients", DC.ingredients) },
    { id: "meals", title: "Meals", items: meals },
    { id: "crafting", title: "Crafting recipes", items: crafting, note: `${crafting.filter(c => c.detail === "Materials to be added").length} recipes still need their materials filled in, and some event recipes may be missing.` },
    { id: "memories", title: "Memories", items: memories, note: "Numbered as on the wiki. We don't know the area of every one, so those count as Dreamlight Valley. Event memories come last." },
    { id: "timebending", title: "Timebending finds", items: grouped("timebending", DC.timebending) },
    { id: "snippets", title: "Snippets", items: grouped("snippets", DC.snippets).map(i => Object.assign(i, { icon: i.name + " Snippet" })) },
    { id: "mounts", title: "Mounts", items: grouped("mounts", DC.mounts) },
    { id: "gear", title: "Mounts Gear", items: gear },
    { id: "scramblecoin", title: "Scramblecoin", items: scramblecoin },
    { id: "puzzles", title: "Puzzles", items: puzzles, note: "A Haunted Festival Tale could only be solved during its event." },
    { id: "tales", title: "Lorekeeper Tales", items: tales, note: "Each tale lists the Snippets it takes to put in order." }
  ].concat(BIG.filter(c => c.items.length));
  // The same items nested as in the game's Collection menu.
  const listOf = id => DC.collections.find(c => c.id === id).items;
  const split = (items, groups, rest) => {
    const at = new Map(), out = new Map(Object.keys(groups).map(t => [t, []]));
    for (const [title, names] of Object.entries(groups)) for (const n of names.split("; ")) at.set(n, title);
    for (const i of items) { const t = at.get(i.name) || rest(i); if (!out.has(t)) out.set(t, []); out.get(t).push(i); }
    return [...out].map(([title, items]) => ({ title, items })).filter(g => g.items.length);
  };
  const ordered = (titles, items, of) => split(items, Object.fromEntries(titles.map(t => [t, ""])), of);
  const HOW = [[/fishing/i, "Fishing"], [/underwater/i, "Underwater"], [/salvaging/i, "Salvaging"], [/digging|sparkling holes/i, "Digging"], [/mining/i, "Mining"]];
  const MINED = /^(Silver Ore|Grassy Ore)$/;
  const PAVING = /\b(Road|Path|Pathway|Trolley Tracks)\b|^Ancient Tile/;
  // The game lists this one under both Materials and Ingredients. It is one item, so ticking it in either place counts in both.
  const kelp = listOf("foraging").find(i => i.name === "Electric Eel Kelp");
  // Materials that are also under Ingredients or Fish are one item with one tick, the same way. Ticks saved under the Materials id move over.
  const twin = new Map(listOf("ingredients").concat(fish.filter(i => i.name !== "Balloon Fish")).map(i => [i.name, i]));
  const shared = {};
  const group = i => i.id.startsWith("gems:") ? "Mining" : i.id.startsWith("fish:") ? "Fishing" : MINED.test(i.name) ? "Mining" : (HOW.find(h => h[0].test(i.detail)) || [0, "Foraging"])[1];
  const materials = ordered(["Foraging", "Fishing", "Mining", "Underwater", "Digging", "Salvaging"], listOf("foraging").concat(gems, fish.filter(i => i.name === "Balloon Fish")), group)
    .map(g => ({ title: g.title, items: g.items.map(i => { const t = twin.get(i.name); if (!t || t === i) return i; shared[i.id] = t.id; return t; }) }));
  const menu = [
    ["characters", "Characters", split(listOf("characters"), {}, () => "Characters")],
    ["adventure", "Adventure Companions", split(listOf("companions").filter(i => DC.adventureCompanions.split("; ").includes(i.name)), {}, () => "Adventure Companions")],
    ["companions", "Companions", split(listOf("companions").filter(i => !DC.adventureCompanions.split("; ").includes(i.name)).concat(critters), { "Notable Companions": DC.notableCompanions }, () => "Companions")],
    ["meals", "Cooking Recipes", ordered(["Appetizers", "Entrées", "Desserts"], meals, i => i.group === "Other" ? "Course not known yet" : i.group + "s")],
    ["ingredients", "Ingredients", split(listOf("ingredients").concat(kelp, fish.filter(i => i.name !== "Balloon Fish")), DC.ingredientGroups, i => i === kelp ? "Vegetables" : "Fish")],
    ["crafting", "Crafting Recipes", split(crafting, DC.craftingGroups, i => /\bFence\b/.test(i.name) ? "Fences" : PAVING.test(i.name) ? "Paving" : "Furniture")],
    ["materials", "Materials", materials],
    ...BIG.filter(c => c.items.length).map(c => [c.id, c.title, ordered([], c.items, i => i.group)]),
    ["memories", "Memories", ordered([], memories, i => i.group)],
    ["timebending", "Timebending", split(listOf("timebending"), {}, () => "Timebending")],
    ["scramblecoin", "Scramblecoin", split(scramblecoin, {}, () => "Scramblecoin")],
    ["snippets", "Snippets", split(listOf("snippets"), {}, () => "Snippets")],
    ["tales", "Lorekeeper Tales", split(tales, {}, () => "Lorekeeper Tales")],
    ["puzzles", "Puzzles", ordered([], puzzles, i => i.group)],
    ["mounts", "Mounts", split(listOf("mounts").concat(gear), {}, i => i.id.startsWith("gear:") ? "Mounts Gear" : "Mounts")]
  ];
  DC.menu = menu.map(([id, title, groups]) => ({ id, title, groups, items: groups.flatMap(g => g.items), note: (DC.collections.find(c => c.id === id) || {}).note }));
  DC.menu.find(c => c.id === "companions").note = "Includes wild critters. Times are your local time.";
  // What the game keeps apart under "Premium & Limited Time": Premium Shop, Star Path, event and bonus items, judged by where they come from.
  // A recipe counts too when one of its ingredients only exists during an event. Unknown sources stay in the regular lists.
  const SPECIAL = /premium (shop|mount|reward)|star path|moonstone|\bevents?\b|limited time|founder's pack|deluxe edition|twitch|redemption code|early adopter|floating festival|memory mania/i;
  const inSection = DC.menu.filter(c => !["characters", "adventure"].includes(c.id)).flatMap(c => c.items);
  for (const i of inSection) i.special = SPECIAL.test(i.detail + " " + (DC.extraWhere[i.name] || "")) || i.id.startsWith("memories:") && i.group === "Events";
  const eventOnly = new Set(inSection.filter(i => i.special && /^(ingredients|foraging):/.test(i.id)).map(i => i.name));
  for (const i of meals.concat(crafting)) if (i.detail.split(", ").some(x => eventOnly.has(x.replace(/^[\d,]+ (× )?/, "")))) i.special = true;
  DC.findList = id => DC.menu.find(c => c.id === id) || DC.collections.find(c => c.id === id);
  // Adds up what it takes to make each given recipe once. Amounts are written "2 × Butter" in meals and "5 Clay" in crafting.
  const UNKNOWN = ["Materials to be added", "Recipe to be added"];
  const MATERIAL_GROUPS = [["ingredients", "Ingredients"], ["foraging", "Foraging and materials"], ["fish", "Fish"], ["gems", "Gems"], ["snippets", "Snippets"], ["timebending", "Timebending finds"], ["meals", "Meals"], ["crafting", "Items you craft first"]];
  let groupOf;
  DC.materials = recipes => {
    if (!groupOf) {
      groupOf = new Map([["Dreamlight", "Currency"], ["Storybook Magic", "Currency"]]);
      for (const [id, title] of MATERIAL_GROUPS) for (const i of DC.collections.find(c => c.id === id).items) { const n = id === "snippets" ? i.icon : i.name; if (!groupOf.has(n)) groupOf.set(n, title); }
    }
    const totals = new Map(), unknown = recipes.filter(r => UNKNOWN.includes(r.detail)).length;
    for (const r of recipes) {
      if (UNKNOWN.includes(r.detail)) continue;
      for (const part of r.detail.replace(/ \([^)]*\)/g, "").split(", ")) {
        const m = part.match(/^([\d,]+) (?:× )?(.+)$/), name = m ? m[2] : part;
        totals.set(name, (totals.get(name) || 0) + (m ? +m[1].replace(/,/g, "") : 1));
      }
    }
    const order = MATERIAL_GROUPS.map(g => g[1]).concat("Currency", "Other", "Your choice"), groups = new Map(order.map(t => [t, []]));
    for (const [name, amount] of totals) groups.get(/^any /.test(name) ? "Your choice" : groupOf.get(name) || "Other").push({ name, amount });
    for (const g of groups.values()) g.sort((a, b) => a.name.localeCompare(b.name));
    return { groups: [...groups].filter(g => g[1].length), kinds: totals.size, unknown };
  };

  DC.questLists = [
    { id: "story", title: "Story quests", items: grouped("quest", DC.quests.story, true) },
    { id: "realm", title: "Realm quests", items: grouped("quest", DC.quests.realm, true) },
    { id: "friendship", title: "Friendship quests", items: grouped("quest", DC.quests.friendship, true).sort((x, y) => x.group.localeCompare(y.group)) }
  ];
  const quests = DC.questLists.flatMap(q => q.items);
  // Walkthrough text becomes `walk` on the quest it names.
  for (const block of DC.walkthroughs.trim().split(/^# /m).slice(1)) {
    const [head, ...steps] = block.trim().split("\n"), [name, who, needs, reward] = head.split("|");
    const q = quests.find(x => x.name === name);
    if (q) q.walk = { who, needs, reward, steps }; else console.warn("No quest named " + name);
  }
  for (const e of DC.events) {
    const add = ([name, steps, reward, who, needs]) => Object.assign(item("event", e.title + " " + name, "dv"), { name, walk: { who, needs, reward, steps } });
    e.items = (e.quests || []).map(add).concat((e.parts || []).map(add));
    const [y, m, d] = e.end.split("-").map(Number);
    e.closes = new Date(y, m - 1, d + 1);
    const [y2, m2, d2] = e.start.split("-").map(Number);
    e.opens = new Date(y2, m2 - 1, d2);
  }
  // ---- Where to get ----
  // One entry per name, with every way we know to get it. `sure` is false when we only know part of the answer.
  const KIND = { characters: "Character", critters: "Critter", companions: "Companion", fish: "Fish", gems: "Gem", foraging: "Material", ingredients: "Ingredient", meals: "Meal", crafting: "Crafted item", memories: "Memory", timebending: "Timebending find", snippets: "Snippet", mounts: "Mount", gear: "Mount gear", scramblecoin: "Scramblecoin figure", tales: "Lorekeeper tale", puzzles: "Puzzle", furniture: "Furniture", clothing: "Clothing", motifs: "Motif" };
  const ACTIONS = [[/, flowers$/, "Pick the flower"], [/, digging$/, "Dig"], [/, mining$/, "Mine rocks"], [/, fishing$/, "Fish"], [/, on the ground$/, "Pick it up from the ground"]];
  // Different things can share a name: Cinderella is a villager, a Scramblecoin figure and a Lorekeeper tale. Each way of
  // getting something belongs to one of these, so one is never offered for another. Everything else with the same name,
  // such as a recipe and the furniture it makes, is one object.
  const OWN = { characters: "character", scramblecoin: "scramblecoin", tales: "tales", puzzles: "puzzles", clothing: "clothing", motifs: "motifs" };
  // A furniture rock from a Star Path, not the material you dig up.
  const APART = { "furniture:volcanic-rock": "furniture" };
  DC.family = i => APART[i.id] || OWN[i.id.split(":")[0]] || "object";
  DC.buildFinds = function () {
    const finds = new Map();
    const entry = (name, kind, icon) => {
      const k = slug(name);
      if (!finds.has(k)) finds.set(k, { key: k, name, kinds: [], icon: icon || name, items: [], ways: [] });
      const f = finds.get(k);
      if (!f.kinds.includes(kind)) f.kinds.push(kind);
      return f;
    };
    const way = (f, how, text, more) => f.ways.push(Object.assign({ how, text, sure: true }, more));
    const place = (f, i, id) => {
      const d = i.detail, area = i.area, more = { area, item: i };
      if (/exact spot to be added/.test(d)) way(f, "Found in", d.split(",")[0] + ". We don't know the exact spot yet.", Object.assign(more, { sure: false }));
      else if (id === "characters") { if (DC.characterHow[i.name]) way(f, "Unlock", DC.characterHow[i.name], more); }
      else if (id === "critters") way(f, "Feed it to befriend it", "Lives in " + d, more);
      else if (id === "companions") { if (d === "Quest reward") {} else if (d) way(f, d, /event/i.test(d) ? "The wiki doesn't name the event." : "", Object.assign(more, { sure: !/event/i.test(d) && d !== "Limited-time companion" })); }
      else if (id === "fish") way(f, "Fish", d, more);
      else if (id === "gems") way(f, "Mine rocks", d, more);
      else if (id === "snippets") way(f, "Catch it", d, more);
      else if (id === "timebending") way(f, "Timebending", "Use the Royal Hourglass on Eternity Isle. " + d, more);
      else if (id === "scramblecoin") way(f, "Scramblecoin figure", d, more);
      else if (id === "tales") way(f, "Lorekeeper tale", i.quest ? "Opened by " + i.quest + "." : "", Object.assign(more, { materials: i.cost }));
      else if (id === "furniture" || id === "clothing" || id === "motifs") { if (d) way(f, "How to get it", d, { ...more, sure: !d.includes("We don't know") }); }
      else if (id === "puzzles") { const m = d.match(/^(Quest|Event): (.*)/); way(f, "Solve it", m ? (m[1] === "Quest" ? "During the quest " : "At ") + m[2] : "In the Keepsake Sea. We don't know which quest yet.", Object.assign(more, { sure: !!m })); }
      else if (id === "gear") { if (/^Quest: /.test(d)) way(f, "Quest reward", d.slice(7), more); else way(f, "Mount gear", d, more); }
      else if (id === "mounts") { if (/premium/i.test(d)) way(f, d, "", more); }
      else if (id === "meals" || id === "crafting") {
        const known = !UNKNOWN.includes(d);
        way(f, id === "meals" ? "Cook it" : "Craft it", known ? "" : id === "meals" ? "At a cooking station. We don't have the recipe yet." : "At a crafting station. We don't have the materials yet.", Object.assign(more, known ? { materials: d } : { sure: false }));
      }
      else if (id === "memories") {
        const paper = /^Old Ruler/.test(i.name);
        if (/^Quest: /.test(d)) way(f, "Found during a quest", d.slice(7), more);
        else if (paper) way(f, "Pick it up", "A scrap of paper on the ground. " + (d || "We don't have its spot yet."), Object.assign(more, { sure: !!d }));
        else if (d) way(f, "How", d, more);
        else way(f, "Collect it", "Memory pieces come from quests, glowing orbs and activities such as cooking, digging, fishing and mining. We don't know which one gives this memory yet.", Object.assign(more, { sure: false }));
      }
      else if (d === "Events only") way(f, "Event only", "We don't know which event yet.", Object.assign(more, { sure: false }));
      else if (/^Goofy's Stall|Seed Stall/.test(d)) way(f, "Buy or grow", d + ". It sells the seeds, and the crop itself once the stall is upgraded.", more);
      else { const a = id === "foraging" && ACTIONS.find(x => x[0].test(d)); if (a) way(f, a[1], d.replace(a[0], ""), more); else way(f, /Stall|pantry/.test(d) ? "Buy it" : "Find it", d, more); }
    };
    for (const c of DC.collections) for (const i of c.items) {
      const f = entry(i.name, KIND[c.id], i.icon);
      f.items.push(i);
      if (DC.extraWhere[i.name]) { const [how, text] = extra(i.name); way(f, how, text, { area: i.area, family: DC.family(i) }); } else place(f, i, c.id);
    }
    // Quest and event rewards. "2 Carrot Seed; Gray Jean Overalls" gives two things.
    const CURRENCY = /^(Friendship|Dreamlight|Star Coins|Mist|Storybook Magic|Moonstones)\b/;
    // Rewards that open a place, upgrade a tool or only name half of a pair.
    const NOT_ITEMS = /[:.]|\bquest|upgrade|^Opens |^Recipes |for sale|stall in|(human|merfolk) form$|building$|tickets$|festive version|^The snowman|with flowers|dream style|^Wendy's house|^Floating Islands|^(Outfit|Dress|Shield|Happy|Mischievous|Friendly Jack.*)$/i;
    for (const q of quests.concat(DC.events.flatMap(e => e.items))) {
      if (!q.walk || !q.walk.reward) continue;
      for (let part of q.walk.reward.split(/; |, |(?<=recipe)\. /)) {
        const recipe = / recipes?$|^recipes? /.test(part), both = / and its recipe$/.test(part);
        const tidy = s => s.trim().replace(/^(and|then|a|an|the option of) /, "").replace(/^\d+ quests?: /, "").replace(/^unlocks /i, "").replace(/^recipes? for /, "").replace(/^[\d,]+ (each of )?/, "").replace(/ as (a )?companions?$/, "").replace(/( and its)? recipes?$/, "");
        part = tidy(part);
const parts = part.split(/ and | or /).map(tidy), list = finds.has(slug(part)) || part === "Sink and Tiled Wall" ? [part] : parts;
        for (let n of list) {
          if (n === "Minnie") n = "Minnie Mouse";
          if (/s$/.test(n) && !finds.has(slug(n)) && finds.has(slug(n.slice(0, -1)))) n = n.slice(0, -1);
          if (CURRENCY.test(n) || !/^["\u201c]?[A-Z]/.test(n) || (!finds.has(slug(n)) && (n.length > 48 || NOT_ITEMS.test(n)))) continue;
          const f = finds.get(slug(n)) || entry(n, / Seed$/.test(n) ? "Seed" : "Quest or event reward");
          if (f.items.some(i => i.detail === "Quest: " + q.name)) continue;
          way(f, recipe ? "Recipe reward" : "Reward", (recipe || both ? "You also learn its recipe. " : "").replace(recipe ? "You also learn its recipe. " : "\u0000", ""), { quest: q, area: q.area });
        }
      }
    }
    // Things that recipes ask for but that no list has.
    for (const [title, list] of DC.materials(meals.concat(crafting)).groups.map(g => [g[0], g[1].map(x => x.name)])) if (title === "Other") list.forEach(n => {
      const f = entry(n, / Seed$/.test(n) ? "Seed" : "Material");
      if (DC.extraWhere[n] && !f.ways.length) { const [how, text] = extra(n); way(f, how, text); }
    });
    for (const f of finds.values()) {
      // A quest that gives something by this name gives the object if there is one, and otherwise the villager.
      const has = new Set(f.items.map(DC.family)), reward = ["object", "clothing", "motifs", "character", "tales", "puzzles", "scramblecoin"].find(x => has.has(x)) || "object";
      for (const w of f.ways) w.family = w.family || (w.item ? DC.family(w.item) : w.quest ? reward : "object");
      f.ways = f.ways.filter((w, n) => f.ways.findIndex(x => x.how === w.how && x.text === w.text && x.family === w.family && x.quest === w.quest && x.materials === w.materials) === n);
      if (!f.ways.length && f.items.some(i => i.detail === "Quest reward")) way(f, "Quest reward", "We don't know which quest yet.", { sure: false, family: reward });
      const crop = / Seed$/.test(f.name) && (finds.get(slug(f.name.replace(/ Seed$/, ""))) || finds.get(slug(f.name.replace(/ Seed$/, "s"))));
      const stall = crop && crop.ways.find(w => w.how === "Buy or grow");
      if (stall) f.ways.unshift({ how: "Buy the seeds", text: stall.item.detail, area: stall.area, sure: true, family: "object" });
      f.sure = f.ways.some(w => w.sure);
    }
    return finds;
  };
  DC.findQuest = name => quests.find(q => q.name === name);
  // "old id": "new id" for things whose name was corrected, so ticks saved under the old name still count.
  DC.renamed = { "critters:light-owl": "critters:white-owl", "ingredients:bonsai-starfruit": "ingredients:bonsai-star-fruit", "meals:wheat-porridge-with-fruits": "meals:wheat-porridge-with-fruit" };
  Object.assign(DC.renamed, shared);
  DC.timed = critters.concat(fish.filter(f => f.week));
})();
