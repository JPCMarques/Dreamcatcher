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
  for (let n = 1; n <= 101; n++) {
    const area = Object.keys(DC.memoryAreas).find(a => DC.memoryAreas[a].includes(n)) || "dv";
    memories.push(item("memories", "Memory " + n, area, DC.memoryNotes[n], { group: "Memories", icon: "Dreamlight Valley Memory " + n }));
  }
  for (let n = 1; n <= 62; n++) memories.push(item("memories", "Old Ruler's Lost Diaries " + n, n >= 50 && n <= 58 ? "ei" : "dv", "", { group: "Old Ruler's Lost Diaries" }));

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
    { id: "memories", title: "Memories", items: memories, note: "Numbered as on the wiki. Where we couldn't confirm an area, the memory is listed under Dreamlight Valley. Event memories and other journals are still to be added." },
    { id: "timebending", title: "Timebending finds", items: grouped("timebending", DC.timebending) },
    { id: "snippets", title: "Snippets", items: grouped("snippets", DC.snippets).map(i => Object.assign(i, { icon: i.name + " Snippet" })) },
    { id: "mounts", title: "Mounts", items: grouped("mounts", DC.mounts) }
  ];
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
    { id: "friendship", title: "Friendship quests", items: grouped("quest", DC.quests.friendship, true) }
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
  DC.findQuest = name => quests.find(q => q.name === name);
  DC.timed = critters.concat(fish.filter(f => f.week));
})();
