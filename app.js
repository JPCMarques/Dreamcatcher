(function () {
  const DC = window.DC, KEY = "dreamcatcher.v1", main = document.getElementById("main"), toast = document.getElementById("toast");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---- Saved progress ----
  const allAreas = Object.keys(DC.areas);
  const blank = () => ({ done: {}, tasks: {}, hangouts: {}, levels: {}, areas: allAreas.slice(), hideCollected: false, compact: false, premium: false, duties: false, hideMaxed: false, pick: "", pickList: "", chooseRoll: false, rollOff: {}, zonesOff: {}, filled: false, farm: DC.farm.cleanFarm() });
  const renamed = new Map(Object.entries(DC.renamed));
  // Hangout roles: [name, base chance, area that unlocks it].
  const ROLES = [["Gardening", 20, "dv"], ["Fishing", 25, "dv"], ["Foraging", 25, "dv"], ["Digging", 25, "dv"], ["Mining", 25, "dv"], ["Timebending", 25, "ei"], ["Snippet Catching", 25, "sv"]];
  // What the random pick can roll, when you choose it in Settings.
  const ROLLS = [["quests", "Quests"], ["starpath", "Star Path duties"], ["friendship", "Friendship levels"]];
  const rollKeys = () => ROLLS.map(r => r[0]).concat(DC.menu.map(c => "c:" + c.id));
  // The zones of each area that can still be locked, for the random pick. The Plaza is open from the start.
  const ZONES = {
    dv: ["Peaceful Meadow", "Dazzle Beach", "Forest of Valor", "Glade of Trust", "Sunlit Plateau", "Frosted Heights", "Forgotten Lands"],
    ei: ["Ancient's Landing", "Glittering Dunes", "Wild Tangle"],
    sv: ["The Bind", "Everafter", "Mythopia"],
    wm: ["Pixie Acres", "Wishing Alps", "Glamour Gulch"],
    ks: ["Candy Cove", "Kingdom of Oublié", "Shipwreck Shores"],
    hw: ["Drowsybloom Acre", "Gloommeadow", "Nectar Apiary", "Braveheart Grove"]
  };
  // Other names the sources use for a place inside a zone.
  const ZONE_ALIASES = Object.fromEntries(Object.entries({
    "Ancient's Landing": "The Docks, The Courtyard, The Ruins, The Overlook",
    "Glittering Dunes": "The Plains, The Borderlands, The Wastes, Oasis",
    "Wild Tangle": "The Grasslands, The Lagoon, The Grove, The Promenade",
    Mythopia: "Elysian Fields, Fiery Plains, Statue's Shadow, Mount Olympus",
    Everafter: "Beanstalk Marshes, Wild Woods, Teapot Falls, Fallen Fortress",
    "Wishing Alps": "Wishblossom Ranch, Ranch Highlands, Silver Summit, Wishing Way, Delver Dale",
    "Glamour Gulch": "Runway River, Paisley Park, Modish Marsh, Haute Plateau",
    "Pixie Acres": "Sundae Shores, Hundred-Acre Fields, Pixie Flats, Hunny Falls",
    "Kingdom of Oublié": "Oublié"
  }).flatMap(([zone, names]) => names.split(", ").flatMap(n => (n.startsWith("The ") ? [n, "t" + n.slice(1)] : [n]).map(x => [x, zone]))));
  const ZONE_NAMES = new RegExp(`(?<![\\w-])(${Object.values(ZONES).flat().concat(Object.keys(ZONE_ALIASES)).sort((a, b) => b.length - a.length).join("|")})(?![\\w-])(?! Glass)`, "g");
  const zonesIn = text => [...String(text).matchAll(ZONE_NAMES)].map(m => ZONE_ALIASES[m[1]] || m[1]);
  // Accepts only the shapes we write, so a damaged or foreign backup can't break the page.
  function clean(raw) {
    const s = blank();
    if (!raw || typeof raw !== "object") return s;
    for (const id of Object.keys(raw.done || {})) if (raw.done[id]) s.done[renamed.get(id) || id] = 1;
    for (const [id, t] of Object.entries(raw.tasks || {})) if (Number.isFinite(t)) s.tasks[id] = t;
    const level = (id, n, min) => { if (Number.isInteger(n) && n >= min && n <= 10) s.levels[renamed.get(id) || id] = n; };
    // Older saves kept the level beside the role, as [role, level].
    for (const [id, h] of Object.entries(raw.hangouts || {})) {
      const [role, n] = Array.isArray(h) ? h : [h];
      if (ROLES.some(r => r[0] === role)) { s.hangouts[renamed.get(id) || id] = role; level(id, n, 2); }
    }
    for (const [id, n] of Object.entries(raw.levels || {})) level(id, n, 1);
    if (Array.isArray(raw.areas)) s.areas = allAreas.filter(a => a === "dv" || raw.areas.includes(a));
    s.hideCollected = !!raw.hideCollected;
    s.compact = !!raw.compact;
    s.premium = !!raw.premium;
    s.duties = !!raw.duties;
    s.hideMaxed = !!raw.hideMaxed;
    s.chooseRoll = !!raw.chooseRoll;
    s.filled = !!raw.filled;
    // What's unticked is what gets saved, so a type added later starts out ticked.
    for (const key of rollKeys()) if (raw.rollOff && raw.rollOff[key]) s.rollOff[key] = 1;
    for (const zone of Object.values(ZONES).flat()) if (raw.zonesOff && raw.zonesOff[zone]) s.zonesOff[zone] = 1;
    if (typeof raw.pick === "string") { s.pick = renamed.get(raw.pick) || raw.pick; s.pickList = String(raw.pickList || ""); }
    s.farm = DC.farm.cleanFarm(raw.farm);
    return s;
  }
  let state = blank(), saveFailed = false;
  try { state = clean(JSON.parse(localStorage.getItem(KEY))); } catch (e) { /* start fresh */ }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { if (!saveFailed) { saveFailed = true; say("Your browser is blocking storage, so ticks will be lost when you close this page."); } }
  }
  window.addEventListener("storage", e => { if (e.key === KEY) { try { state = clean(JSON.parse(e.newValue)); render(); } catch (err) { /* ignore */ } } });

  const owned = i => state.areas.includes(i.area);
  const isDone = i => !!state.done[i.id];
  const count = items => { const mine = items.filter(owned); return { done: mine.filter(isDone).length, all: mine.length }; };

  let toastTimer;
  function say(text, undo) {
    clearTimeout(toastTimer);
    toast.textContent = text;
    if (undo) { const b = document.createElement("button"); b.textContent = "Undo"; b.onclick = () => { undo(); toast.textContent = ""; }; toast.append(b); }
    toastTimer = setTimeout(() => { toast.textContent = ""; }, 8000);
  }

  // ---- Shared pieces ----
  const bar = c => `<progress max="${c.all || 1}" value="${c.done}" aria-label="${c.done} of ${c.all}"></progress><span class="count">${c.done} of ${c.all}</span>`;
  const has = new Set([DC.icons].concat(DC.moreIcons).join(" ").split(/\s+/));
  const icon = name => { const f = DC.slug(name); return has.has(f) ? `<img class="icon" src="icons/${f}.webp" alt="" width="40" height="40" loading="lazy" decoding="async">` : ""; };
  const iconOf = i => icon(i.icon || i.name);
  const row = (i, meta, tag) => `<li><label><input type="checkbox" data-id="${esc(i.id)}"${isDone(i) ? " checked" : ""}>${iconOf(i)}<span><b>${esc(i.name)}</b>${tag ? ` <em class="tag">${tag}</em>` : ""}${meta ? `<small>${meta}</small>` : ""}</span></label></li>`;
  const wiki = page => "https://dreamlightvalleywiki.com/" + page;
  // A tickable row whose steps stay closed until opened, so nothing is spoiled.
  // Turns the name of another quest inside a step into a link to that quest's own page.
  const questUrl = q => "#/quest/" + encodeURIComponent(q.id);
  const places = new Set(["Teapot Falls", "Mount Olympus", "Meatballs"]); // also names of places or dishes, so linked only when a step says to finish them
  const linkable = DC.questLists.flatMap(l => l.items).concat(DC.events.flatMap(e => e.items.filter(i => i.walk.who))).sort((a, b) => b.name.length - a.name.length);
  function withLinks(text, self, isStep) {
    const held = [];
    let out = text;
    for (const q of linkable) {
      if (!out.includes(q.name) || q === self || (isStep && places.has(q.name) && !/^(Complete|Finish) /.test(text))) continue;
      out = out.split(q.name).join(`\u0001${held.length}\u0002`);
      held.push(`<a href="${questUrl(q)}">${esc(q.name)}</a>`);
    }
    return esc(out).replace(/\u0001(\d+)\u0002/g, (m, n) => held[n]);
  }
  const walkRow = (i, extra, open) => {
    const w = i.walk;
    if (!w) return row(i, extra);
    const facts = [w.who && "Given by: " + w.who, w.needs && "Needs: " + w.needs, w.reward && "Reward: " + w.reward].filter(Boolean);
    const body = `${facts.length ? `<ul class="facts">${facts.map(f => `<li>${withLinks(f, i)}</li>`).join("")}</ul>` : ""}${w.steps.length ? `<ol>${w.steps.map(t => `<li>${withLinks(t, i, true)}</li>`).join("")}</ol>` : ""}`;
    return row(i, extra).replace("<li>", `<li class="walk">`).replace(/<\/li>$/, `<details${open ? " open" : ""}><summary>${w.steps.length ? "Steps" : "Reward"}<span class="sr"> for ${esc(i.name)}</span></summary>${body}</details></li>`);
  };
  const foods = Object.fromEntries(DC.species.map(s => [s[0], s[3]]));
  const foodOf = i => DC.critterFoods[i.name] || foods[i.group];
  function meta(i) {
    const parts = [];
    if (i.stars) parts.push("★".repeat(i.stars) + " " + i.group);
    if (i.detail) parts.push(i.detail);
    if (i.week) parts.push(DC.describeSchedule(i.week));
    if (foodOf(i)) parts.push("Favorite: " + foodOf(i));
    if (i.note) parts.push(i.note);
    return parts.map(esc).join("<br>");
  }

  // ---- Checklist pages ----
  // Compact mode shows the same checklists as small tiles, several to a row. The choice is saved with the progress.
  const az = new Intl.Collator("en", { numeric: true }), sortName = i => i.name.replace(/^[^\p{L}\p{N}]+/u, "");
  const compactBox = () => `<label class="check"><input type="checkbox" id="compact"${state.compact ? " checked" : ""}> Compact</label>`;
  const showCompact = () => main.classList.toggle("tiles", state.compact);
  const filters = { text: "", missing: false, area: "" };
  const openGroups = new Set(); // which groups were left open, while the page stays loaded
  // The game keeps premium and limited-time items apart from its areas, so they only show and count when that section is chosen.
  const SPECIAL = "Premium & Limited Time";
  const areasOf = items => allAreas.filter(a => items.some(i => owned(i) && !i.special && i.area === a)).concat(items.some(i => owned(i) && i.special) ? "special" : []);
  const inArea = (i, area) => area === "special" ? !!i.special : !i.special && (!area || i.area === area);
  const areaSelect = (areas, picked) => areas.length > 1 ? `<label>Area <select id="area"><option value="">All areas</option>${areas.map(a => `<option value="${a}"${picked === a ? " selected" : ""}>${esc(DC.areas[a] || SPECIAL)}</option>`).join("")}</select></label>` : "";
  // Searches ignore case, accents and punctuation, and read "&" and "'n'" as "and".
  const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, " and ").replace(/(\s)['\u2018\u2019]?n['\u2019]?(?=\s+\S)/g, "$1and").replace(/[\u2018\u2019']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  function listPage(title, note, items, back, groups, scanId) {
    const byGroup = title.includes("quests"), nested = !!groups && groups.length > 1;
    // The areas this list has something from. The choice carries over to other lists that have the area.
    const areas = byGroup ? [] : areasOf(items);
    const picked = () => areas.includes(filters.area) ? filters.area : areas[0] === "special" ? "special" : "";
    const tallyOf = list => count(list.filter(i => inArea(i, picked())));
    main.innerHTML = `${back}<h1>${esc(title)}</h1><p class="total" id="total">${bar(tallyOf(items))}</p>${note ? `<p class="note">${esc(note)}</p>` : ""}
      <div class="tools"><label>Search <input type="search" id="q" value="${esc(filters.text)}" autocomplete="off"></label>
      <label class="check"><input type="checkbox" id="missing"${filters.missing ? " checked" : ""}> Only show missing</label>${byGroup ? "" : `${areaSelect(areas, picked())}${compactBox()}`}${nested ? `<button type="button" id="openall">Open all groups</button>` : ""}${scanId ? `<a class="button" href="#/scan/${scanId}">Scan from photo</a>` : ""}</div>${byGroup ? "" : `<p class="note tilenote">Turn off Compact to see each item's details.</p>`}<div id="list"></div><p id="elsewhere"></p>`;
    const list = document.getElementById("list");
    const tile = i => row(i, [i.area === "dv" || DC.areas[picked()] || meta(i).includes(esc(DC.areas[i.area])) ? "" : esc(DC.areas[i.area]), meta(i)].filter(Boolean).join("<br>"));
    const rowsOf = list => `<ul class="rows fit">${list.map(tile).join("")}</ul>`;
    const sets = (groups || []).map(g => new Set(g.items));
    const tally = g => { const n = tallyOf(g.items); return `${n.done} / ${n.all}`; };
    // The game's groups, closed until opened. A search opens every group that has a match.
    const drawNested = (shown, searching) => {
      list.innerHTML = groups.map((g, k) => [g, k, shown.filter(i => sets[k].has(i))]).filter(x => x[2].length).map(([g, k, mine]) =>
        `<details class="nest" data-g="${k}"${searching || openGroups.has(title + k) ? " open" : ""}><summary><h2>${esc(g.title)}</h2> <span class="count">${tally(g)}</span></summary>${rowsOf(mine)}</details>`).join("")
        || `<p class="empty">${items.some(owned) ? "Nothing matches. Clear the search, show collected items or choose another area." : `This belongs to an area you've hidden. <a href="#/settings">Change your areas</a>`}</p>`;
      label();
    };
    const label = () => { const b = document.getElementById("openall"), all = [...list.querySelectorAll(".nest")]; if (b) { b.textContent = all.length && all.every(d => d.open) ? "Close all groups" : "Open all groups"; b.disabled = !all.length; } };
    const draw = () => {
      const words = plain(filters.text).split(" ").filter(Boolean);
      const fits = i => !(filters.missing && isDone(i)) && words.every(w => (i.find || (i.find = plain(`${i.name} ${i.detail} ${i.group || ""}`))).includes(w));
      const shown = items.filter(i => owned(i) && inArea(i, picked()) && fits(i));
      // A search says when the other section has matches too, so an item never seems to be missing.
      const special = picked() === "special", more = words.length ? items.filter(i => owned(i) && !!i.special !== special && fits(i)).length : 0;
      document.getElementById("elsewhere").innerHTML = more ? `<button type="button">Show ${more} more in ${special ? "All areas" : esc(SPECIAL)}</button>` : "";
      if (!byGroup) shown.sort((a, b) => az.compare(sortName(a), sortName(b)));
      if (nested) return drawNested(shown, words.length);
      const groups = new Map();
      shown.forEach(i => groups.set(i.group, (groups.get(i.group) || []).concat(i)));
      // Quests by who gives them. Collectibles as one A to Z list, with the area named on items from paid areas.
      list.innerHTML = (!shown.length ? "" : !byGroup ? rowsOf(shown) : [...groups].map(([k, g]) => `<details open><summary>${icon(k)}<h2>${esc(k)}</h2> <span class="count">${g.length}</span></summary><ul class="rows">${g.map(i => walkRow(i, "")).join("")}</ul></details>`).join(""))
        || `<p class="empty">${items.some(owned) ? "Nothing matches. Clear the search, show collected items or choose another area." : `This belongs to an area you've hidden. <a href="#/settings">Change your areas</a>`}</p>`;
    };
    document.getElementById("q").oninput = e => { filters.text = e.target.value; draw(); };
    document.getElementById("missing").onchange = e => { filters.missing = e.target.checked; draw(); };
    const total = () => { document.getElementById("total").innerHTML = bar(tallyOf(items)); };
    const areaBox = document.getElementById("area");
    if (areaBox) areaBox.onchange = e => { filters.area = e.target.value; total(); draw(); };
    document.getElementById("elsewhere").onclick = e => { if (e.target.tagName === "BUTTON") { filters.area = areaBox.value = picked() === "special" ? "" : "special"; total(); draw(); areaBox.focus(); } };
    if (nested) {
      document.getElementById("openall").onclick = e => { const open = e.target.textContent.startsWith("Open"); list.querySelectorAll(".nest").forEach(d => { d.open = open; }); };
      list.addEventListener("toggle", e => { const k = e.target.dataset.g; if (k === undefined) return; if (!filters.text) openGroups[e.target.open ? "add" : "delete"](title + k); label(); }, true);
    }
    main.ondone = (id, on) => {
      total();
      if (nested) { const k = sets.findIndex(x => [...x].some(i => i.id === id)); list.querySelector(`[data-g="${k}"] summary .count`).textContent = tally(groups[k]); }
      if (!on || !filters.missing) return;
      // Take out just this row, so open steps, closed groups and the scroll position stay as they are.
      const boxes = [...list.querySelectorAll("[data-id]")], at = boxes.findIndex(b => b.dataset.id === id), li = boxes[at].closest(".rows > li"), group = li.closest("#list > details");
      li.remove();
      const left = group && group.querySelectorAll(".rows > li").length;
      if (!group) { if (!list.querySelector("[data-id]")) draw(); }
      else if (left) { if (!nested) group.querySelector("summary .count").textContent = left; } else group.remove();
      if (!list.children.length) draw();
      const next = [boxes[at + 1], boxes[at - 1]].find(b => b && b.checkVisibility());
      (next || document.getElementById("missing")).focus({ preventScroll: true });
      say(`${items.find(i => i.id === id).name} marked as done and hidden.`, () => { delete state.done[id]; save(); if (list.isConnected) { total(); draw(); } });
    };
    draw();
  }
  const cards = (list, path, area = "") => `<ul class="cards">${list.map(c => ({ ...c, items: c.items.filter(i => owned(i) && inArea(i, area)) })).filter(c => c.items.length).map(c => `<li><a href="#/${path}/${c.id}">${DC.sectionIcons[c.id] ? icon(DC.sectionIcons[c.id]) : ""}<b>${esc(c.title)}</b>${bar(count(c.items))}</a></li>`).join("")}</ul>`;

  // Totals for everything not ticked yet. Worked out from the saved ticks on every visit, so it is always current.
  let totalsOpen = false;
  const every = () => [...new Set(DC.menu.flatMap(c => c.items))];
  const specialCard = () => `<ul class="cards"><li><a href="#/collect/premium"><b>${esc(SPECIAL)}</b>${bar(count(every().filter(i => i.special)))}</a></li></ul>`;
  function collectPage() {
    const areas = areasOf(every()), area = areas.includes(filters.area) ? filters.area : "", special = area === "special";
    const recipes = DC.collections.filter(c => c.id === "meals" || c.id === "crafting").flatMap(c => c.items).filter(i => owned(i) && inArea(i, area) && !isDone(i));
    const m = DC.materials(recipes);
    main.innerHTML = `<h1>${special ? esc(SPECIAL) : "Collectibles"}</h1>
      <div class="tools">${areaSelect(areas, area)}</div>
      <p class="total">${bar(count(every().filter(i => inArea(i, area))))}</p>
      <details id="totals"${totalsOpen ? " open" : ""}><summary><h2>Materials you still need</h2> <span class="count">${m.kinds} kinds</span></summary>
      ${m.kinds ? `<p class="note">Enough to make every meal and crafting recipe${area ? " in this section" : ""} you haven't ticked, once each. Totals drop as you tick them off. Items you craft first are counted as they are, not broken down.${m.unknown ? ` ${m.unknown} recipe${m.unknown === 1 ? " isn't" : "s aren't"} counted because we don't have the materials yet.` : ""}</p>
      ${m.groups.map(([title, list]) => `<h3>${title}</h3><ul class="totals">${list.map(x => `<li>${icon(x.name)}<span>${esc(x.name[0].toUpperCase() + x.name.slice(1))}</span><b>${x.amount.toLocaleString("en-US")}</b></li>`).join("")}</ul>`).join("")}` : `<p class="empty">You've ticked every meal and crafting recipe${area ? " in this section" : ""} we have materials for.</p>`}</details>
      ${cards(DC.menu, "collect", area)}
      ${special ? `<p class="note">Items from the Premium Shop, Star Paths, events and special editions, kept apart like in the game. They don't count toward the other areas. An item whose source we don't know yet is still in the regular lists.</p>` : area ? "" : `<h2>Kept apart, like in the game</h2>${specialCard()}`}
      <p class="note">In the same order as the game's Collection menu.${DC.notYet.length ? ` Still to be added: ${DC.notYet.join(", ").replace(/, ([^,]*)$/, " and $1")}.` : ""} To tick many at once, open a category and choose Scan from photo. Wild critters also have <a href="#/collect/critters">a list of their own</a>.</p>`;
    const box = document.getElementById("totals");
    box.ontoggle = () => { totalsOpen = box.open; };
    const areaBox = document.getElementById("area");
    if (areaBox) areaBox.onchange = e => { filters.area = e.target.value; if (location.hash === "#/collect/premium") location.hash = "#/collect"; else { collectPage(); document.getElementById("area").focus(); } };
  }

  // ---- Available now ----
  const DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const clock = d => d.getHours() === 0 ? "midnight" : d.getHours() === 12 && !d.getMinutes() ? "noon" : d.toLocaleTimeString("en-US", { hour: "numeric", minute: d.getMinutes() ? "2-digit" : undefined });
  function when(d, now) {
    // Midnight belongs to the day that is ending, which is how people say it.
    const ref = d.getHours() === 0 ? new Date(d - 1) : d;
    return clock(d) + (ref.toDateString() === now.toDateString() ? "" : " on " + DAY[ref.getDay()]);
  }
  let materialsOpen = true;
  function materialsList(active) {
    const needed = new Map();
    for (const i of active) { const food = foodOf(i); if (food && !isDone(i)) needed.set(food, (needed.get(food) || 0) + 1); }
    if (!active.some(foodOf)) return "";
    return `<details id="materials"${materialsOpen ? " open" : ""}><summary><h2>Materials needed</h2> <span class="count">${needed.size}</span></summary>
      ${needed.size ? `<p class="note">Favorite foods of the uncollected critters out now, including those out at any time, enough to feed each one once. Befriending takes several days of feeding, and how many varies.</p>
      <ul class="mats">${[...needed].map(([food, n]) => `<li>${icon(food.split(" or ")[0])}${esc(food)} <b>× ${n}</b></li>`).join("")}</ul>` : `<p class="empty">You've collected every critter that's out now.</p>`}</details>`;
  }
  const weather = i => /\brain/.test(i.note || "");
  function nowPage() {
    const now = new Date(), wanted = i => owned(i) && !(state.hideCollected && isDone(i));
    const pool = DC.timed.filter(i => !weather(i) && !DC.isAlways(i.week) && wanted(i));
    const always = DC.timed.filter(i => !weather(i) && DC.isAlways(i.week) && wanted(i));
    const rain = DC.collections.flatMap(c => c.items).filter(i => weather(i) && !/event/.test(i.note) && wanted(i));
    const open = pool.filter(i => DC.isOpen(i.week, now)), next = DC.nextCycle(pool, now);
    const info = (i, extra) => {
      const rest = [i.detail, foodOf(i) && "Eats " + foodOf(i), i.note].filter(Boolean).map(esc).join(" · ");
      return (extra ? `<span class="key">${esc(extra)}</span>` : "") + (rest ? `<span class="more">${extra ? " · " : ""}${rest}</span>` : "");
    };
    const until = i => { const d = DC.closesAt(i, now); return d ? "Until " + when(d, now) : ""; };
    const soon = (a, b) => DC.closesAt(a, now) - DC.closesAt(b, now);
    const openIds = new Set(open.map(i => i.id));
    const nextRows = next ? next.items.slice().sort((a, b) => openIds.has(a.id) - openIds.has(b.id)) : [];
    const leaving = next ? open.filter(i => !next.items.includes(i)) : [];
    const none = pool.length ? "No limited-time collectibles are out right now." : "You've collected everything that keeps a schedule.";
    main.innerHTML = `<h1>Available now</h1><p class="lead">${DAY[now.getDay()]}, ${clock(now)} your time.${next ? ` Next change at ${when(next.at, now)}.` : ""}</p>
      ${materialsList(DC.timed.filter(i => !weather(i) && owned(i) && DC.isOpen(i.week, now)))}
      <div class="tools"><label class="check"><input type="checkbox" id="hide"${state.hideCollected ? " checked" : ""}> Hide ones I've collected</label>${compactBox()}</div>
      <section id="open"><h2>Out right now <span class="count">${open.length}</span></h2><p class="note">These keep a schedule. Critters also need to be fed, usually over several days.</p>
      ${open.length ? `<ul class="rows compact fit">${open.sort(soon).map(i => row(i, info(i, until(i)))).join("")}</ul>` : `<p class="empty">${none}</p>`}</section>
      ${next ? `<section id="next"><h2>Next cycle, ${when(next.at, now)} <span class="count">${nextRows.length}</span></h2>
      ${leaving.length ? `<p class="note">Leaving: ${leaving.map(i => esc(i.name)).join(", ")}</p>` : ""}
      ${nextRows.length ? `<ul class="rows compact fit">${nextRows.map(i => row(i, info(i, DC.describeSchedule(i.week)), openIds.has(i.id) ? "" : "New")).join("")}</ul>` : `<p class="empty">Nothing with a schedule will be out.</p>`}</section>` : ""}
      ${rain.length ? `<details id="rain"><summary><h2>Depends on the weather</h2> <span class="count">${rain.length}</span></summary><ul class="rows compact fit">${rain.map(i => row(i, info(i))).join("")}</ul></details>` : ""}
      ${always.length ? `<details id="always"><summary><h2>Out at any time</h2> <span class="count">${always.length}</span></summary><ul class="rows compact fit">${always.map(i => row(i, info(i))).join("")}</ul></details>` : ""}`;
    const mats = document.getElementById("materials");
    if (mats) mats.ontoggle = () => { materialsOpen = mats.open; };
    document.getElementById("hide").onchange = e => { state.hideCollected = e.target.checked; save(); nowPage(); document.getElementById("hide").focus(); };
    main.ondone = (id, on) => {
      const expanded = [...main.querySelectorAll("details[open]")].map(d => d.id);
      nowPage();
      expanded.forEach(d => { const el = document.getElementById(d); if (el) el.open = true; });
      const box = main.querySelector(`[data-id="${CSS.escape(id)}"]`);
      if (box) box.focus();
      else {
        document.getElementById("hide").focus({ preventScroll: true });
        const it = DC.timed.concat(rain).find(i => i.id === id);
        if (on) say(`${it.name} collected and hidden.`, () => { delete state.done[id]; save(); nowPage(); });
      }
    };
  }

  // ---- Daily and weekly ----
  const taskId = (kind, name) => kind + ":" + DC.slug(name);
  function taskList(kind, tasks, now) {
    const by = new Map();
    tasks.filter(t => state.areas.includes(t[1])).forEach(t => by.set(t[0], (by.get(t[0]) || []).concat([t])));
    return [...by].map(([reset, g]) => `<h3>${esc(DC.resets[reset])}</h3><ul class="rows">${g.map(([, , name, detail]) => {
      const id = taskId(kind, name), on = state.tasks[id] >= DC.lastReset(reset, now);
      return `<li><label><input type="checkbox" data-task="${id}"${on ? " checked" : ""}><span><b>${esc(name)}</b><small>${esc(detail)}</small></span></label></li>`;
    }).join("")}</ul>`).join("");
  }
  function tasksPage() {
    const now = new Date();
    const feed = DC.species.map(s => ["midnight", s[1], "Feed " + s[0].toLowerCase(), s[3] + ". " + s[2]]);
    main.innerHTML = `<h1>Daily and weekly</h1><p class="lead">Ticks clear by themselves at each reset.</p>
      <section id="daily"><h2>Every day</h2>${taskList("daily", DC.daily, now)}</section>
      <section id="feeding"><h2>Critter feeding</h2><p class="note">One feeding per species a day. <a href="#/now">See which are out now</a></p>${taskList("daily", feed, now)}</section>
      <section id="weekly"><h2>Every week</h2>${taskList("weekly", DC.weekly, now)}</section>`;
  }

  // ---- Events ----
  const day = (d, year) => d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: year ? "numeric" : undefined });
  const lastDay = e => new Date(e.closes - 1);
  const isOn = (e, now) => now >= e.opens && now < e.closes;
  const daysLeft = (e, now) => Math.round((new Date(e.closes) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5) - 1;
  function ends(e, now) {
    const n = daysLeft(e, now);
    return n === 0 ? "Ends today" : n === 1 ? "Ends tomorrow" : `Ends ${day(lastDay(e))}, ${n} days left`;
  }
  const eventsOn = now => DC.events.filter(e => isOn(e, now)).sort((a, b) => a.closes - b.closes);
  const ran = e => `Ran ${day(e.opens)} to ${day(lastDay(e), true)}`;
  function eventsPage() {
    const now = new Date(), on = eventsOn(now), past = DC.events.filter(e => now >= e.closes).sort((a, b) => a.opens - b.opens);
    const list = (events, text) => `<ul class="cards">${events.map(e => `<li><a href="#/events/${e.id}"><b>${esc(e.title)}</b><small>${esc(text(e))}</small>${bar(count(e.items))}</a></li>`).join("")}</ul>`;
    main.innerHTML = `<h1>Events</h1><h2>On now</h2>${on.length ? list(on, e => ends(e, now)) : `<p class="empty">No events in this guide are running today.</p>`}
      ${past.length ? `<h2>Earlier events</h2><p class="note">These dates have passed. Seasonal events may come back, but no return is confirmed. Use the guides to prepare.</p>${list(past, ran)}` : ""}`;
  }
  // ---- Star Path duties ----
  // The board holds 3 duties (6 with Premium) and refills in list order. Routine sets open weekly: Premium may work on
  // any open set, the free track only on the oldest unfinished one.
  function dutiesOf(e) {
    const duty = (line, id, routine) => { const [text, tokens] = line.split("|"); return { id: `duty:${e.id}:${id}`, text, tokens, routine }; };
    const regular = e.duties.split("; ").map((line, n) => duty(line, n + 1));
    const weeks = (e.routine || []).map(([from, lines], w) => ({ from, list: lines.map((line, n) => duty(line, `w${w + 1}-${n + 1}`, w + 1)) }));
    return { regular, weeks };
  }
  function boardOf(e, now, left = d => !isDone(d)) {
    if (!e.slots || !isOn(e, now)) return [];
    const { regular, weeks } = dutiesOf(e);
    const [y, m, d] = [now.getFullYear(), now.getMonth() + 1, now.getDate()], today = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    let sets = weeks.filter(w => w.from <= today).map(w => w.list.filter(left)).filter(l => l.length);
    if (!state.premium) sets = sets.slice(0, 1);
    return regular.filter(left).slice(0, e.slots[state.premium ? 1 : 0]).concat(...sets);
  }
  const dutyRow = (d, on) => row({ id: d.id, name: d.text }, `${d.routine ? `Week ${d.routine} routine. ` : ""}${d.tokens} tokens`, on ? "On your board" : "");
  function dutySection(e, now) {
    if (!e.slots) {
      const list = e.duties.split("; ").map(d => d.split("|"));
      return `<details><summary><h2>Duties</h2> <span class="count">${list.length}</span></summary><p class="note">${esc(e.dutyNote)}</p><ol class="prose">${list.map(([t, n]) => `<li>${esc(t)} <span class="count">${n} tokens</span></li>`).join("")}</ol></details>`;
    }
    const { regular, weeks } = dutiesOf(e), board = new Set(boardOf(e, now).map(d => d.id));
    const all = weeks.flatMap(w => w.list).concat(regular);
    return `<details id="duties"><summary><h2>Duties</h2> <span class="count">${all.filter(isDone).length} of ${all.length}</span></summary><p class="note">${esc(e.dutyNote)} Premium is set in <a href="#/settings">Settings</a>. The <a href="#/planner">planner</a> puts these in an efficient order.</p>
      <h3>Weekly routine</h3><ul class="rows compact">${weeks.flatMap(w => w.list).map(d => dutyRow(d, board.has(d.id))).join("")}</ul>
      <h3>Regular</h3><ul class="rows compact">${regular.map(d => dutyRow(d, board.has(d.id))).join("")}</ul></details>`;
  }
  function eventPage(e) {
    const now = new Date(), prose = a => `<ol class="prose">${a.map(t => `<li>${esc(t)}</li>`).join("")}</ol>`;
    main.innerHTML = `<a class="back" href="#/events">All events</a><h1>${esc(e.title)}</h1>
      <p class="lead">${isOn(e, now) ? ends(e, now) : now < e.opens ? "Starts " + day(e.opens) : ran(e) + ". A return isn't confirmed."}</p><p class="total" id="total">${bar(count(e.items))}</p>
      <p>${esc(e.intro)}</p>${e.how ? `<h2>How to take part</h2>${prose(e.how)}` : ""}
      ${[["Quests", i => i.walk.who], ["Checklist", i => !i.walk.who]].map(([title, test]) => [title, e.items.filter(test)]).filter(x => x[1].length).map(([title, list]) => `<h2>${title}</h2><ul class="rows">${list.map(i => walkRow(i, "")).join("")}</ul>`).join("")}
      ${e.duties ? dutySection(e, now) : ""}
      <p><a href="${wiki(e.link)}">More on the wiki</a></p>`;
    main.ondone = id => {
      document.getElementById("total").innerHTML = bar(count(e.items));
      if (!id.startsWith("duty:")) return;
      eventPage(e);
      document.getElementById("duties").open = true;
      main.querySelector(`[data-id="${CSS.escape(id)}"]`).focus({ preventScroll: true });
    };
  }

  // ---- Star Path planner ----
  function plannerPage() {
    const now = new Date();
    DC.planner.page(main, {
      esc, now, isDone, event: DC.events.find(e => e.slots && isOn(e, now)), premium: state.premium,
      duties: e => { const { regular, weeks } = dutiesOf(e); return weeks.flatMap(w => w.list).concat(regular); },
      board: boardOf,
      setPremium: on => { state.premium = on; save(); },
      met: name => friends().some(c => c.name.includes(name)),
      // The highest-level villager you've given this role on the Hangout page.
      bestFor: role => { const best = friends().filter(c => state.hangouts[c.id] === role).sort((a, b) => levelOf(b) - levelOf(a))[0]; return best && best.name; },
      claimed: (d, redraw) => { if (d && isDone(d)) say(`Claimed: ${d.text}.`, () => { delete state.done[d.id]; save(); if (location.hash === "#/planner") redraw(); }); }
    });
  }

  // ---- Scramblecoin ----
  function scramblePage() {
    DC.scramble.page(main, { esc, icon, state, isDone, redraw: scramblePage });
  }

  // ---- Where to get ----
  let findsCache;
  const finds = () => findsCache || (findsCache = DC.buildFinds());
  const whereUrl = f => "#/where/" + f.key;
  // Best matches first: the name starts with the text, then a word in it does, then the text is anywhere.
  function suggest(text) {
    const t = plain(text), words = t.split(" ");
    if (!t) return [];
    return [...finds().values()].map(f => {
      const n = f.plain || (f.plain = plain(f.name));
      return [n === t ? 0 : n.startsWith(t) ? 1 : (" " + n).includes(" " + t) ? 2 : words.every(w => n.includes(w)) ? 3 : 9, f];
    }).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0] || az.compare(sortName(a[1]), sortName(b[1]))).map(x => x[1]);
  }
  function materialLinks(text) {
    return `<ul class="mats">${text.replace(/ \((makes[^)]*)\)/g, ", ($1)").split(", ").map(part => {
      const m = part.match(/^([\d,]+) (?:× )?(.+)$/), name = m ? m[2] : part, f = finds().get(DC.slug(name));
      return `<li>${icon(name) || (f ? icon(f.icon) : "")}${m ? m[1] + " " : ""}${f ? `<a href="${whereUrl(f)}">${esc(name)}</a>` : esc(name)}</li>`;
    }).join("")}</ul>`;
  }
  function wayRow(w) {
    const i = w.item, lines = [];
    if (w.text) lines.push(withLinks(w.text, null));
    if (w.quest) { const e = DC.events.find(x => x.items.includes(w.quest)); lines.push(`${e && !w.quest.walk.who ? `<a href="#/events/${e.id}">${esc(e.title)}</a>: ${esc(w.quest.name)}` : `<a href="${questUrl(w.quest)}">${esc(w.quest.name)}</a>${e ? ", in " + esc(e.title) : ""}`}`); }
    if (i && i.week) lines.push(esc(DC.describeSchedule(i.week)) + (DC.isAlways(i.week) || weather(i) ? "" : DC.isOpen(i.week, new Date()) ? ` <em class="tag">Out now</em>` : ""));
    if (i && foodOf(i)) lines.push("Favorite food: " + materialLinks(foodOf(i).split(" or ").join(", ")));
    if (i && i.note) lines.push(esc(i.note));
    if (w.area && w.area !== "dv" && !lines.join().includes(esc(DC.areas[w.area]))) lines.push("Needs " + esc(DC.areas[w.area]));
    return `<li><h3>${esc(w.how)}</h3>${lines.map(l => `<div>${l}</div>`).join("")}${w.materials ? materialLinks(w.materials) : ""}</li>`;
  }
  // When one name covers different things, their ways are listed apart, each under what it is.
  const THING = { character: "The villager", scramblecoin: "The Scramblecoin figure", tales: "The Lorekeeper tale", puzzles: "The puzzle", clothing: "The clothing", motifs: "The motif", furniture: "The furniture" };
  function waysByThing(f) {
    const list = ways => `<ul class="ways">${ways.map(wayRow).join("")}</ul>`;
    const families = [...new Set(f.items.map(DC.family).concat(f.ways.map(w => w.family)))];
    if (families.length < 2) return list(f.ways);
    return families.map(family => {
      const ways = f.ways.filter(w => w.family === family), kinds = f.items.filter(i => DC.family(i) === family);
      const title = THING[family] || "The " + ([...new Set(ways.map(w => w.how))].some(h => h === "Cook it") ? "meal" : "item");
      return `<h3 class="thing">${esc(title)}${kinds.some(isDone) ? " · ticked" : ""}</h3>${ways.length ? list(ways) : `<p class="empty">We don't know where this one comes from yet.</p>`}`;
    }).join("");
  }
  function wherePage(key) {
    const f = finds().get(key), MOST = 10;
    main.innerHTML = `<h1>Where to get</h1><p class="lead">Search for any item, ingredient, critter or character to see where it comes from.</p>
      <div class="find"><label for="find">Item</label><input id="find" type="text" role="combobox" aria-expanded="false" aria-controls="found" aria-autocomplete="list" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" value="${f ? esc(f.name) : ""}">
      <ul id="found" role="listbox" aria-label="Matching items" hidden></ul></div><p class="note" id="matches" role="status"></p>
      ${f ? `<section class="answer"><div class="what">${icon(f.icon)}<div><h2>${esc(f.name)}</h2><p class="note">${esc(f.kinds.join(", "))}${f.items.some(isDone) ? " · Ticked in your checklist" : ""}</p></div></div>
      ${f.ways.length ? waysByThing(f) : `<p class="empty">We don't know where this comes from yet. The wiki may have it.</p>`}
      <p><a href="${wiki(encodeURIComponent(f.icon.replace(/ /g, "_")))}">More on the wiki</a></p></section>` : key ? `<p class="empty">There's no item at this address. Search for it above.</p>` : ""}`;
    const box = document.getElementById("find"), list = document.getElementById("found"), status = document.getElementById("matches");
    let shown = [], at = -1;
    const close = () => { list.hidden = true; at = -1; box.setAttribute("aria-expanded", "false"); box.removeAttribute("aria-activedescendant"); };
    const mark = n => {
      at = n;
      [...list.children].forEach((o, k) => o.setAttribute("aria-selected", k === at));
      if (at < 0) return box.removeAttribute("aria-activedescendant");
      box.setAttribute("aria-activedescendant", "found-" + at); list.children[at].scrollIntoView({ block: "nearest" });
    };
    const open = () => {
      const all = suggest(box.value);
      shown = all.slice(0, MOST);
      list.innerHTML = shown.map((o, k) => `<li role="option" id="found-${k}" aria-selected="false" data-n="${k}">${icon(o.icon)}<span><b>${esc(o.name)}</b><small>${esc(o.kinds.join(", "))}</small></span></li>`).join("");
      close(); list.hidden = !shown.length; box.setAttribute("aria-expanded", String(!!shown.length));
      status.textContent = !plain(box.value) ? "" : all.length > MOST ? `${all.length} matches. Keep typing to narrow them down.` : all.length ? `${all.length} match${all.length === 1 ? "" : "es"}` : "Nothing here has that name. Check the spelling, or try one word of it.";
    };
    const pick = o => { close(); status.textContent = ""; if (location.hash === whereUrl(o)) { box.value = o.name; render(); } else location.hash = whereUrl(o); };
    box.oninput = open;
    box.onfocus = () => box.select();
    box.onblur = close;
    box.onkeydown = e => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (list.hidden) open();
        if (shown.length) mark(e.key === "ArrowDown" ? (at + 1) % shown.length : (at <= 0 ? shown.length : at) - 1);
      } else if (e.key === "Enter") { if (list.hidden) open(); if (shown.length) pick(shown[Math.max(at, 0)]); }
      else if (e.key === "Escape") { if (list.hidden) { box.value = ""; status.textContent = ""; } else close(); }
    };
    list.onmousedown = e => e.preventDefault(); // keeps the box focused until the click lands
    list.onclick = e => { const o = e.target.closest("[data-n]"); if (o) pick(shown[+o.dataset.n]); };
  }

  // One quest on its own page, for links from other quests' steps.
  function questPage(q) {
    const e = DC.events.find(x => x.items.includes(q)), l = DC.questLists.find(x => x.items.includes(q));
    main.innerHTML = `<a class="back" href="#/${e ? "events/" + e.id : "quests/" + l.id}">${esc(e ? e.title : l.title)}</a><h1>${esc(q.name)}</h1>
      ${owned(q) ? "" : `<p class="note">Needs ${esc(DC.areas[q.area])}.</p>`}
      <ul class="rows">${walkRow(q, e ? "" : esc(q.group), true)}</ul>
      ${q.walk ? "" : `<p class="note">We haven't written the steps for this quest yet. The wiki has them.</p>`}
      <p><a href="${wiki(encodeURIComponent(q.name.replace(/ /g, "_")))}">More on the wiki</a></p>`;
  }

  // ---- Guides ----
  function guidePage(g) {
    const names = g.collect.map(DC.findList);
    main.innerHTML = `<a class="back" href="#/guides">All guides</a><h1>${esc(g.title)}</h1>
      ${g.area !== "dv" ? `<p class="note">Needs ${esc(DC.areas[g.area])}.</p>` : ""}
      <h2>How it works</h2><ul class="prose">${g.how.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      <h2>Tips</h2><ul class="prose">${g.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      <h2>Quests</h2><ul class="rows">${g.quests.filter(q => owned(DC.findQuest(q[0]))).map(([name, who, why]) => { const q = DC.findQuest(name); return walkRow(q, esc(who) + "<br>" + esc(why)); }).join("")}</ul>
      ${g.upgrades ? `<p class="note">${esc(g.upgrades)}</p>` : ""}
      ${names.length ? `<h2>Checklists</h2>${cards(names, "collect")}` : ""}
      <p><a href="${wiki(g.link)}">More on the wiki</a></p>`;
  }

  let rollOpen = false, zonesOpen = false;
  function rollSettings() {
    const box = (key, name, small) => `<li><label><input type="checkbox" data-roll="${esc(key)}"${state.rollOff[key] ? "" : " checked"}><span><b>${esc(name)}</b>${small ? `<small>${small}</small>` : ""}</span></label></li>`;
    const on = DC.menu.filter(c => !state.rollOff["c:" + c.id]).length;
    const small = { quests: "Story, realm, friendship and event quests you can start now", starpath: "Duties on your board, while a Star Path is on", friendship: "Characters and companions you've ticked that aren't maxed" };
    return `<h2>Random pick</h2><ul class="rows opts"><li><label><input type="checkbox" id="chooseroll"${state.chooseRoll ? " checked" : ""}><span><b>Choose what gets rolled</b><small>For "Something to go after" on the home page</small></span></label></li></ul>
      ${state.chooseRoll ? `<p class="note">Each ticked type is equally likely, as long as it has something left for you.</p>
      <ul class="rows opts">${ROLLS.map(([key, name]) => box(key, name, small[key])).join("")}<li><label><input type="checkbox" id="rollall"${on ? " checked" : ""}><span><b>Collections</b><small>${on} of ${DC.menu.length} ticked</small></span></label></li></ul>
      <details id="rollmenu"${rollOpen ? " open" : ""}><summary>Choose which collections</summary><ul class="rows opts">${DC.menu.map(c => box("c:" + c.id, c.title)).join("")}</ul></details>` : ""}`;
  }
  function zoneSettings() {
    const mine = allAreas.filter(a => state.areas.includes(a) && ZONES[a]), zones = mine.flatMap(a => ZONES[a]);
    const on = zones.filter(z => !state.zonesOff[z]).length;
    return `<details id="zones"${zonesOpen ? " open" : ""}><summary>Zones you've unlocked: ${on} of ${zones.length}</summary>
      <p class="note">Untick the zones you can't reach yet. The random pick then skips anything that can only be had there, and quests whose steps go there. Where it can't tell the zone, it still suggests the thing and says "Zone unknown".</p>
      ${mine.map(a => `<h3>${esc(DC.areas[a])}</h3><ul class="rows opts">${ZONES[a].map(z => `<li><label><input type="checkbox" data-zone="${esc(z)}"${state.zonesOff[z] ? "" : " checked"}><span><b>${esc(z)}</b></span></label></li>`).join("")}</ul>`).join("")}</details>`;
  }
  // Draws Settings again without losing your place or what you had open.
  function redrawSettings(at) {
    const y = window.scrollY, menu = document.getElementById("rollmenu"), zones = document.getElementById("zones");
    rollOpen = !!menu && menu.open; zonesOpen = !!zones && zones.open;
    settingsPage(); window.scrollTo(0, y); main.querySelector(at).focus({ preventScroll: true });
  }
  function setZone(box) {
    if (box.checked) delete state.zonesOff[box.dataset.zone]; else state.zonesOff[box.dataset.zone] = 1;
    if (state.pick && !pickInReach()) state.pick = state.pickList = "";
    save(); redrawSettings(`[data-zone="${CSS.escape(box.dataset.zone)}"]`);
  }
  // Saves a change to those ticks, drops a pick whose type was just turned off, and keeps your place on the page.
  function setRoll(box) {
    if (box.id === "chooseroll") state.chooseRoll = box.checked;
    else for (const key of box.id === "rollall" ? DC.menu.map(c => "c:" + c.id) : [box.dataset.roll]) { if (box.checked) delete state.rollOff[key]; else state.rollOff[key] = 1; }
    if (state.chooseRoll && state.pick && state.rollOff[kindOfPick()]) state.pick = state.pickList = "";
    save();
    redrawSettings(box.id ? "#" + box.id : `[data-roll="${CSS.escape(box.dataset.roll)}"]`);
  }
  function kindOfPick() {
    const id = state.pick;
    if (/^level:/.test(id)) return "friendship";
    if (/^duty:/.test(id)) return "starpath";
    if (linkable.some(q => q.id === id)) return "quests";
    const list = DC.menu.find(c => c.title === state.pickList && c.items.some(i => i.id === id));
    return list ? "c:" + list.id : "";
  }

  function settingsPage() {
    main.innerHTML = `<h1>Settings</h1>
      <h2>Areas you own</h2><p class="note">Hidden areas disappear from every list and total. Your ticks are kept.</p>
      <ul class="rows opts">${allAreas.map(a => `<li><label><input type="checkbox" data-area="${a}"${state.areas.includes(a) ? " checked" : ""}${a === "dv" ? " disabled" : ""}><span><b>${esc(DC.areas[a])}</b>${a === "dv" ? "<small>Base game</small>" : ""}</span></label></li>`).join("")}</ul>
      <h2>Star Path</h2><ul class="rows opts"><li><label><input type="checkbox" id="premium"${state.premium ? " checked" : ""}><span><b>I have the Premium Star Path</b><small>6 duties on the board instead of 3, and any open routine set</small></span></label></li></ul>
      ${rollSettings()}
      ${zoneSettings()}
      <h2>Move your progress</h2><p>Progress is saved in this browser only. Export a file here, then import it on your other device. Importing adds to the ticks already there.</p>
      <p class="buttons"><button id="export">Export progress</button> <label class="button">Import progress<input type="file" id="import" accept="application/json,.json"></label></p>`;
    const all = document.getElementById("rollall"), ticked = DC.menu.filter(c => !state.rollOff["c:" + c.id]).length;
    if (all) all.indeterminate = ticked > 0 && ticked < DC.menu.length;
    main.querySelectorAll("[data-area]").forEach(b => b.onchange = () => { state.areas = allAreas.filter(a => a === "dv" || main.querySelector(`[data-area="${a}"]`).checked); save(); redrawSettings(`[data-area="${b.dataset.area}"]`); });
    document.getElementById("export").onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(Object.assign({ app: KEY }, state))], { type: "application/json" }));
      a.download = "dreamcatcher-progress.json"; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
    document.getElementById("import").onchange = async e => {
      try {
        const raw = JSON.parse(await e.target.files[0].text());
        if (raw.app !== KEY) throw new Error("not ours");
        const add = clean(raw);
        Object.assign(state.done, add.done);
        for (const [id, t] of Object.entries(add.tasks)) state.tasks[id] = Math.max(t, state.tasks[id] || 0);
        Object.assign(state.hangouts, add.hangouts); Object.assign(state.levels, add.levels); Object.assign(state.farm.plans, add.farm.plans);
        state.areas = add.areas; state.hideCollected = add.hideCollected; state.premium = state.premium || add.premium;
        state.chooseRoll = add.chooseRoll; state.rollOff = add.rollOff; state.zonesOff = add.zonesOff;
        const filled = fillGaps(Object.keys(add.done));
        save(); settingsPage(); say(`Imported ${Object.keys(add.done).length} ticks.`);
        sayFilled(filled, `Imported ${Object.keys(add.done).length} ticks, and also ticked`);
      } catch (err) { say("That file isn't a Dreamcatcher export. Nothing was changed."); e.target.value = ""; }
    };
  }

  // ---- Friendship and hangouts ----
  const inList = id => DC.findList(id).items.filter(i => owned(i) && isDone(i));
  const byName = (a, b) => a.name.localeCompare(b.name);
  const friends = () => inList("characters").sort(byName);
  const pals = () => [...new Map(inList("adventure").concat(inList("companions")).map(i => [i.id, i])).values()].sort(byName);
  const maxLevel = i => /^characters:/.test(i.id) ? 10 : 5;
  const levelOf = i => Math.min(state.levels[i.id] || 1, maxLevel(i));
  const options = (values, picked, label) => values.map(v => `<option value="${esc(v)}"${v === picked ? " selected" : ""}>${esc(label ? label(v) : v)}</option>`).join("");
  const stepButton = (i, by, off) => `<button type="button" data-step="${by}" aria-label="${by > 0 ? "Raise" : "Lower"} friendship level of ${esc(i.name)}"${off ? " disabled" : ""}>${by > 0 ? "+" : "−"}</button>`;
  const levelSelect = i => `<span class="stepper">${stepButton(i, -1, levelOf(i) <= 1)}<select data-level="${esc(i.id)}" aria-label="Friendship level of ${esc(i.name)}">${options(Array.from({ length: maxLevel(i) }, (x, n) => n + 1), levelOf(i), v => "Level " + v + (v === maxLevel(i) ? " (max)" : ""))}</select>${stepButton(i, 1, levelOf(i) >= maxLevel(i))}</span>`;
  // The chance of extra items per skill: base, plus 3.5% a level for the one hanging out and 1% a level for every other
  // with the same role. Who to take: one whose friendship can still grow comes before a maxed one, then the lowest level.
  const unmaxedFirst = (a, b) => (levelOf(a) === maxLevel(a)) - (levelOf(b) === maxLevel(b)) || levelOf(a) - levelOf(b);
  // Bonus items from one pickup. Each full 100% guarantees the next square (1, 4, 9...) and the rest is a chance at the
  // one after. The wiki doesn't give the odds between the steps, so above 100% they're taken to be in proportion.
  // A Timebending bonus can come as Mist instead: the wiki gives about 150 for one item's worth, 600 for four, 1,350 for nine.
  function bonusItems(chance, role) {
    const k = Math.floor(chance / 100), sure = k * k, next = (k + 1) * (k + 1), rest = chance % 100 / 100;
    const about = +(sure + rest * (next - sure)).toFixed(2), s = n => n === 1 ? "item" : "items";
    const mist = role === "Timebending" ? `<em class="items">or about ${Math.round(about * 150).toLocaleString("en-US")} Mist</em>` : "";
    return `<em class="items">${k && rest ? "≈ " : ""}${about} bonus ${s(about)}</em>${mist}${!rest ? "" : k ? `${sure} sure, a chance of ${next}. ` : ""}`;
  }
  // What each role's bonus gives, and the friendship the villager with you earns, from the wiki's Roles and Bonuses pages.
  const ROLE_HELP = {
    Gardening: ["Extra crops when you harvest what you grew. This skill starts at a 20% chance, the others at 25%.", "30 friendship for each harvest instead of 15."],
    Fishing: ["Extra fish when you catch one.", "300 friendship for each catch instead of 150."],
    Foraging: ["Extra items when you harvest wild fruit and plants.", "60 friendship for each harvest instead of 30."],
    Digging: ["Extra items when you dig. Green reward chests only ever give one extra.", "40 friendship for each hole instead of 20."],
    Mining: ["Extra gems, ore and other finds from rock spots. Clearing small rocks gives no extra.", "300 friendship for each rock spot instead of 150."],
    Timebending: ["Extra treasures from the Royal Hourglass, or Mist.", "100 friendship for each treasure instead of 50."],
    "Snippet Catching": ["Extra snippets when you catch them with the Royal Net."]
  };
  const helpOpen = new Set();
  const helpBox = role => {
    const [gives, xp] = ROLE_HELP[role];
    return `<details class="help" data-role-help="${esc(role)}"${helpOpen.has(role) ? " open" : ""}><summary aria-label="What the ${esc(role)} bonus gives" title="What this bonus gives">?</summary><p>${esc(gives)} It works while you hang out with a villager who has this role.${xp ? " The one with you earns " + esc(xp) : ""}</p></details>`;
  };
  // The chance with this villager along and the others with the same role counted.
  const chanceWith = (mine, base, c) => base + mine.reduce((n, x) => n + levelOf(x), 0) + 2.5 * levelOf(c);
  const expected = chance => { const k = Math.floor(chance / 100); return +(k * k + chance % 100 / 100 * (2 * k + 1)).toFixed(2); };
  function gardener() {
    const mine = friends().filter(c => state.hangouts[c.id] === "Gardening");
    const best = mine.slice().sort((a, b) => levelOf(b) - levelOf(a))[0];
    if (!best) return { name: "", chance: 0, bonus: 0 };
    const chance = chanceWith(mine, ROLES[0][1], best);
    return { name: best.name, chance, bonus: expected(chance) };
  }
  function farmPage() {
    DC.farm.page(main, { farm: state.farm, save, esc, icon, areas: state.areas, gardener: gardener(), say });
  }
  function skillCards() {
    const list = friends();
    return ROLES.filter(r => state.areas.includes(r[2])).map(([role, base]) => {
      const mine = list.filter(c => state.hangouts[c.id] === role).sort(unmaxedFirst), best = mine[0];
      const chance = c => chanceWith(mine, base, c);
      const top = mine.slice().sort((a, b) => levelOf(b) - levelOf(a))[0];
      return `<li><b>${esc(role)}</b>${helpBox(role)}<strong>${best ? chance(best) + "%" : "–"}</strong><small>${best ? `${bonusItems(chance(best), role)}${mine.length} assigned. Best to take: ${esc(best.name)}, level ${levelOf(best)}${levelOf(best) < maxLevel(best) ? "" : " (max)"}${chance(top) > chance(best) ? `. ${esc(top.name)} gives ${chance(top)}%` : ""}` : "No one yet"}</small></li>`;
    }).join("");
  }
  // Companions have no role, but their friendship grows with whatever you do, so name some that can still grow.
  function palTip() {
    const grow = pals().filter(c => levelOf(c) < maxLevel(c)).sort(unmaxedFirst);
    return grow.length ? `Also take a companion that isn't maxed: ${grow.slice(0, 3).map(c => `${esc(c.name)}, level ${levelOf(c)}`).join("; ")}${grow.length > 3 ? `, or ${grow.length - 3} more below` : ""}.` : "";
  }
  function hangoutPage() {
    const list = friends(), others = pals(), roles = ROLES.filter(r => state.areas.includes(r[2])).map(r => r[0]);
    const who = (i, controls) => `<li>${iconOf(i)}<b>${esc(i.name)}</b>${controls}</li>`;
    const shown = all => state.hideMaxed ? all.filter(c => levelOf(c) < maxLevel(c)) : all;
    const rows = (all, controls) => {
      const some = shown(all), hidden = all.length - some.length;
      return (hidden ? `<p class="note">${hidden} maxed hidden.</p>` : "") + `<ul class="rows hang">${some.map(c => who(c, controls(c))).join("")}</ul>`;
    };
    main.innerHTML = `<h1>Hangout</h1>
      <h2>Bonus by skill</h2><ul class="skills" id="skills">${skillCards()}</ul>
      <p class="note" id="paltip">${palTip()}</p>
      <p class="note">The chance of an extra item while you hang out with the villager named. Ones whose friendship can still grow come first, lowest level first. Under the percentage is the number of bonus items to expect each time: 100% is one every time, 200% four, 300% nine. Between those steps above 100%, the figure is an estimate. The others with the same role count even when they aren't with you.</p>
      <p><label class="check"><input type="checkbox" id="hidemaxed"${state.hideMaxed ? " checked" : ""}> Hide maxed friendships</label></p>
      <h2>Your villagers</h2>${list.length ? `<p class="note">The characters you've ticked in <a href="#/collect/characters">Characters</a>. Set each friendship level as it is in your game. To change a role there, craft that role's Training Manual and give it to the villager.</p>
      ${rows(list, c => `<select data-role="${esc(c.id)}" aria-label="Role of ${esc(c.name)}"><option value="">No role</option>${options(roles, state.hangouts[c.id])}</select> ${levelSelect(c)}`)}`
      : `<p class="empty">Tick the characters you've unlocked in <a href="#/collect/characters">Characters</a> and they'll appear here.</p>`}
      <h2>Your companions</h2>${others.length ? `<p class="note">The companions you've ticked in <a href="#/collect/companions">Companions</a> and <a href="#/collect/adventure">Adventure Companions</a>. They max out at level 5.</p>
      ${rows(others, levelSelect)}`
      : `<p class="empty">Tick the companions you have in <a href="#/collect/companions">Companions</a> and they'll appear here.</p>`}`;
  }
  function setFriendship(select) {
    const { role, level } = select.dataset, id = role || level;
    if (role) { if (select.value) state.hangouts[id] = select.value; else delete state.hangouts[id]; }
    else state.levels[id] = +select.value;
    // Only villagers at level 2 or more can hang out, so one with a role is at least that.
    if (state.hangouts[id] && !(state.levels[id] >= 2)) {
      state.levels[id] = 2;
      const box = main.querySelector(`[data-level="${CSS.escape(id)}"]`); if (box) box.value = "2";
    }
    save();
    const who = friends().concat(pals()).find(c => c.id === id), box = main.querySelector(`[data-level="${CSS.escape(id)}"]`);
    if (who && box) {
      box.previousElementSibling.disabled = levelOf(who) <= 1;
      box.nextElementSibling.disabled = levelOf(who) >= maxLevel(who);
      if (state.hideMaxed && levelOf(who) >= maxLevel(who) && !select.closest(".goafter") && document.getElementById("hidemaxed")) {
        const y = window.scrollY;
        hangoutPage(); window.scrollTo(0, y); document.getElementById("hidemaxed").focus({ preventScroll: true });
        say(`${who.name} is maxed and now hidden.`);
        return;
      }
    }
    const skills = document.getElementById("skills");
    if (skills) { skills.innerHTML = skillCards(); document.getElementById("paltip").innerHTML = palTip(); }
    if (select.closest(".goafter")) { home(); (main.querySelector(".goafter [data-level]") || document.getElementById("go-after")).focus({ preventScroll: true }); }
  }

  function sourcesPage() {
    const quests = DC.questLists.flatMap(q => q.items);
    main.innerHTML = `<h1>Sources and known gaps</h1>
      <p>Most data comes from the <a href="https://dreamlightvalleywiki.com/">Dreamlight Valley Wiki</a>, shared under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>. We reformatted and shortened it, and the data on this site is shared under the same license.</p>
      <p>Item icons are the ones used on the wiki, resized. The artwork is from the game and belongs to Disney and Gameloft, so the license above does not cover it.</p>
      <h2>Also used</h2><ul class="prose">
      <li>Critter hours: <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=3231918177">Steam critter guide</a>, <a href="https://www.destructoid.com/disney-dreamlight-valley-critter-schedule/">Destructoid</a> and <a href="https://www.phoenixuprising.net/ddlv-critters-companions-guide/">Phoenix Uprising</a></li>
      <li>Recipes: <a href="https://www.videogameschronicle.com/guide/disney-dreamlight-valley-guide-recipe-list/">VGC</a> and Destructoid's lists for <a href="https://www.destructoid.com/all-disney-dreamlight-valley-wishblossom-ranch-recipes/">Wishblossom</a>, <a href="https://www.destructoid.com/all-disney-dreamlight-valley-honeyglow-woods-recipes/">Honeyglow Woods</a> and <a href="https://www.destructoid.com/all-disney-dreamlight-valley-the-keepsake-sea-recipes/">Keepsake Sea</a></li>
      <li>Crafting: <a href="https://www.mydreamlightvalley.com/en/crafting/furniture">My Dreamlight Valley</a>, <a href="https://segmentnext.com/disney-dreamlight-valley-crafting">SegmentNext</a>, <a href="https://gamerant.com/disney-dreamlight-valley-ddv-all-storybook-vale-crafting-recipes-materials/">Game Rant</a> and <a href="https://www.destructoid.com/all-the-keepsake-sea-crafting-recipes-in-disney-dreamlight-valley/">Destructoid</a>. Where they differ from the wiki, we use the wiki's amounts</li>
      <li>Farm planner: crops from the wiki's <a href="https://dreamlightvalleywiki.com/Gardening">Gardening</a> page, meal energy from <a href="https://www.mydreamlightvalley.com/en/meal/">My Dreamlight Valley</a>, well size from the wiki's <a href="https://dreamlightvalleywiki.com/Wishing_Well">Wishing Well</a> page. Assumed, not confirmed: one crop takes one grid square.</li>
      <li>Hangout bonus: the wiki's <a href="https://dreamlightvalleywiki.com/Roles">Roles</a> and <a href="https://dreamlightvalleywiki.com/Bonuses">Bonuses</a> pages</li>
      <li>Steps for some quests: <a href="https://www.destructoid.com/">Destructoid</a>, <a href="https://www.fdaytalk.com/">FdayTalk</a>, <a href="https://games.gg/disney-dreamlight-valley/guides/">GAMES.GG</a>, <a href="https://cozycornergaming.com/">Cozy Corner Gaming</a>, <a href="https://www.thegamer.com/">TheGamer</a>, <a href="https://gamepur.com/">Gamepur</a>, <a href="https://www.gameclubz.com/">GameClubz</a>, <a href="https://www.dexerto.com/wikis/disney-dreamlight-valley/">Dexerto</a>, <a href="https://www.theclick.gg/">The Click</a>, <a href="https://www.gameskinny.com/">GameSkinny</a>, <a href="https://progameguides.com/">Pro Game Guides</a>, <a href="https://itemlevel.net/">Item Level</a>, <a href="https://gamerant.com/">Game Rant</a>, <a href="https://dotesports.com/">Dot Esports</a>, <a href="https://twinfinite.net/">Twinfinite</a>, <a href="https://www.videogameschronicle.com/">VGC</a>, <a href="https://prodigygamers.com/">Prodigy Gamers</a>, <a href="https://guided.news/">Guided</a> and <a href="https://www.gameclubz.com/">Game Clubz</a></li>
      <li>Places of Jafar's Journal pages and Honey Bunny: <a href="https://nintendosmash.com/">Nintendo Smash</a></li>
      <li>Places of pages 2 to 4 of Cruella's Journals: <a href="https://www.destructoid.com/">Destructoid</a></li>
      <li>Two Keepsake Sea puzzles, Candy Bridge and A Picture for Wendy: <a href="https://outputlag.com/">Output Lag</a></li>
      <li>Furniture from friendship, the Founder's Pack and Daisy's boutique: <a href="https://www.mydreamlightvalley.com/en/furniture/">My Dreamlight Valley</a></li>
      <li>Memories and journals: <a href="https://gamerant.com/">Game Rant</a> (Gaston's Journal and Rapunzel's Lyrics) and <a href="https://www.thegamer.com/">TheGamer</a> (film memories)</li>
      <li>Resets and daily tasks: <a href="https://www.thegamer.com/disney-dreamlight-valley-daily-reset-respawn-times-schedule-guide/">TheGamer</a> and <a href="https://gamerant.com/disney-dreamlight-valley-what-do-each-every-day/">Game Rant</a></li>
      <li>Flowers: <a href="https://www.destructoid.com/all-flowers-and-where-to-find-them-in-disney-dreamlight-valley/">Destructoid</a>. Villager unlocks: <a href="https://gamesradar.com/disney-dreamlight-valley-characters-how-to-get">GamesRadar</a>. Salvaging: <a href="https://www.theclick.gg/?p=117851">The Click</a></li></ul>
      <p>Photo scans use <a href="https://github.com/naptha/tesseract.js">Tesseract.js</a>, under the Apache License 2.0. It runs on your device.</p>
      <h2>Still to be added</h2><ul class="prose">
      ${DC.notYet.map(t => `<li>${t}</li>`).join("")}
      <li>Materials for a few crafting recipes, and possibly some event recipes</li>
      <li>${(n => `Where ${n[0]} things come from. For ${n[1]} more we only know part of it, such as the area or that it was an event reward`)([...finds().values()].reduce((n, f) => { if (!f.sure) n[f.ways.length ? 1 : 0]++; return n; }, [0, 0]))}</li>
      <li>Steps for most quests. ${quests.filter(q => q.walk).length} of ${quests.length} have them, and more are added in batches</li>
      <li>Holiday Vacay routine duties for weeks 4 to 7, and the quests of Dreamlight Parks Fest</li></ul>
      <h2>Where sources disagree</h2><p>A few critter schedules differ between guides, mostly in Storybook Vale and Wishblossom Mountains. Those critters carry a note. For the rarest base-game colors we use the six-hour windows given by two guides, although the wiki lists the whole day.</p>`;
  }

  // "What should I go after?": one collectible you're missing, in an area you own, that we can say how to get.
  // Premium, event and special-edition items are left out, since most can't be had on demand.
    const findOf = i => finds().get(DC.slug(i.name));
  // The suggestion only offers what can be fetched right now. Things that are only around for a while are fine,
  // and the card says so. Shop stock and weather can't be known from here, so those are left out.
  const GONE = /christmas|halloween|seasonal|not available|valentines|\bevent\b|star path|premium|login|limited|while it rains/i;
  const SHOP = /^(probably )?(scrooge's store|daisy's boutique|the boutique)/i;
  let openCache, running;
  function limitOf(w, now) {
    const text = w.how + " " + w.text, i = w.item;
    if (i && i.week) {
      if (weather(i)) return null;
      if (/^critters:/.test(i.id) || !DC.isAlways(i.week)) {
        if (!DC.isOpen(i.week, now)) return null;
        const until = DC.isAlways(i.week) ? "" : "Out now, but only " + DC.describeSchedule(i.week) + ". ";
        return until + (/^critters:/.test(i.id) ? "You can feed it once a day." : "");
      }
    }
    const e = running.find(e => (w.quest && e.items.includes(w.quest)) || text.includes(e.title.replace(/ Star Path$/, "")));
    if (e) return e.title + " only, which ends " + day(lastDay(e)) + ".";
    if ((w.quest && /^event:/.test(w.quest.id)) || GONE.test(text) || SHOP.test(w.text)) return null;
    return /\bdaily\b|motif bag/i.test(text) ? "Only so many a day." : "";
  }
  // ---- Are a quest's requirements met? ----
  // Judged from the ticks and friendship levels: the characters it names, their levels, the quests it names and, for a
  // friendship quest, the giver's quest before it. Opened areas aren't tracked, so they can't be checked.
  const SHORT = { Jack: "Jack Skellington", Eric: "Prince Eric", Beast: "The Beast", Scrooge: "Scrooge McDuck", Mickey: "Mickey Mouse", Minnie: "Minnie Mouse",
    Donald: "Donald Duck", Mike: "Mike Wazowski", Buzz: "Buzz Lightyear", Pooh: "Winnie the Pooh", "Jack Sparrow": "Captain Jack Sparrow", "WALL·E": "WALL-E", "Cruella De Vil": "Cruella", "Flynn Rider": "Flynn" };
  const literal = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let known;
  function lookups() {
    if (known) return known;
    const chars = new Map(DC.findList("characters").items.map(c => [c.name, c]));
    for (const [short, full] of Object.entries(SHORT)) if (chars.has(full)) chars.set(short, chars.get(full));
    const anyName = [...chars.keys()].sort((a, b) => b.length - a.length).map(literal).join("|");
    const quests = DC.questLists.flatMap(l => l.items), before = new Map();
    DC.questLists.find(l => l.id === "friendship").items.forEach((q, n, all) => { if (n && all[n - 1].group === q.group) before.set(q.id, all[n - 1]); });
    // Longest first, so a name inside a longer one isn't counted twice. Three quest names double as places or dishes.
    const named = quests.filter(q => !places.has(q.name)).sort((a, b) => b.name.length - a.name.length);
    return known = { chars, before, named, friendship: new Set(DC.questLists.find(l => l.id === "friendship").items.map(q => q.id)),
      name: new RegExp(`(?<![\\w-])(${anyName})(?![\\w-])`, "g"),
      level: new RegExp(`(${anyName})(?: and (${anyName}))?,? (?:at )?(?:friendship )?level (\\d+)`, "g"),
      levelWith: new RegExp(`(?:[Ff]riendship level|[Rr]each level|level) (\\d+) with (${anyName})`, "g"),
      rewardOf: new RegExp(`[Ff]riendship reward(?::| from)? (${anyName})(?:,? level (\\d+))?`, "g") };
  }
  const levelled = (name, n) => { const c = lookups().chars.get(name); return isDone(c) && levelOf(c) >= +(n || 1); };
  // Takes the quest names out of a text and says which quests they were.
  function questsIn(text) {
    const found = [];
    for (const q of lookups().named) if (text.includes(q.name)) { found.push(q); text = text.split(q.name).join(" "); }
    return { found, rest: text };
  }
  const levelsMet = text => {
    const k = lookups();
    return [...text.matchAll(k.level)].every(m => levelled(m[1], m[3]) && (!m[2] || levelled(m[2], m[3])))
      && [...text.matchAll(k.levelWith)].every(m => levelled(m[2], m[1]))
      && [...text.matchAll(k.rewardOf)].every(m => levelled(m[1], m[2]));
  };
  // Names that belong to places and shops don't call for the character themselves.
  const PLACE_NAMES = /Chez Remy|Tiana's Palace|Goofy's Stall|Scrooge's Store|Alice in Wonderland|Beauty and the Beast|Lady and the Tramp|The Forgotten Lands/g;
  const peopleHere = (text, giver) => [...text.replace(PLACE_NAMES, " ").matchAll(lookups().name)]
    .every(m => isDone(lookups().chars.get(m[1])) || (m[1] === "Jack" && giver === "Captain Jack Sparrow"));
  // The quests that must already be finished for this one to be: the ones its "needs" names, the friendship quest before
  // it, and theirs in turn. A quest it only says to be in the middle of isn't finished, but what that one needs is.
  function neededBy(q, seen = new Set()) {
    const needs = (q.walk && q.walk.needs) || "", previous = lookups().before.get(q.id), found = [];
    const add = (other, underWay) => {
      if (other === q || seen.has(other.id)) return;
      seen.add(other.id);
      if (!underWay) found.push(other);
      found.push(...neededBy(other, seen));
    };
    if (previous) add(previous);
    if (/^Any one of /.test(needs)) return found; // can't tell which one was done
    for (const clause of needs.split(/\. /)) {
      let rest = clause;
      for (const other of linkable) {
        const at = rest.indexOf(other.name);
        // A few quests share their name with a place or a dish, so those only count when they stand alone.
        if (at < 0 || (places.has(other.name) && !clause.split(/, | and /).includes(other.name))) continue;
        add(other, /\b(during|part of|near the end of)\b/i.test(rest.slice(0, at)) || rest.slice(at + other.name.length).startsWith(" started"));
        rest = rest.split(other.name).join("\u0001");
      }
    }
    return found;
  }
  // Draws the page again without losing your place or what you had open.
  function redraw(focus) {
    const name = d => { const s = d.querySelector("summary").cloneNode(true); s.querySelectorAll(".count, progress").forEach(x => x.remove()); return s.textContent.trim(); };
    const was = new Map([...main.querySelectorAll("details")].map(d => [name(d), d.open])), y = window.scrollY;
    render();
    main.querySelectorAll("details").forEach(d => { if (was.has(name(d))) d.open = was.get(name(d)); });
    window.scrollTo(0, y);
    const box = main.querySelector(`[data-id="${CSS.escape(focus)}"]`);
    if (box) box.focus({ preventScroll: true });
  }
  // Ticking a quest ticks everything it needed too, with one Undo for the lot.
  function tickNeeded(id) {
    const q = linkable.find(x => x.id === id), added = q ? neededBy(q).filter(x => !isDone(x)) : [];
    added.forEach(x => { state.done[x.id] = 1; });
    return added;
  }
  // Ticks whatever these ticked quests needed and returns what was added.
  function fillGaps(ids) {
    const added = [];
    for (const id of ids) added.push(...tickNeeded(id));
    return added;
  }
  function sayFilled(added, text) {
    if (added.length) say(text + ` ${added.length} earlier quest${added.length === 1 ? "" : "s"} that ticked ones needed.`, () => { added.forEach(x => { delete state.done[x.id]; }); save(); render(); });
  }
  // Quests ticked before ticking filled in the earlier ones get that done once, so later unticking sticks.
  function fillOnce() {
    if (state.filled) return;
    const added = fillGaps(Object.keys(state.done));
    state.filled = true;
    if (Object.keys(state.done).length) save();
    sayFilled(added, "Ticked");
  }
  // Who a quest can't be done without. Story and realm quests introduce new villagers along the way, so for those only
  // the giver counts, unless the quest is how you get them. Friendship and event quests need everyone their steps name.
  function castHere(q) {
    const walk = q.walk || {};
    if (/^event:/.test(q.id) || lookups().friendship.has(q.id)) return peopleHere([walk.who, ...(walk.steps || [])].join(". "), walk.who);
    return !walk.who || (walk.reward || "").includes(walk.who) || /realm/i.test(q.id + q.group + walk.needs) || peopleHere(walk.who, walk.who);
  }
  // Somewhere named is enough to rule a thing out only when every zone it names is still locked.
  const inReach = text => { const zones = zonesIn(text); return !zones.length || zones.some(z => !state.zonesOff[z]); };
  // A quest's steps all have to be done, so any locked zone they name rules it out.
  const questText = q => { const walk = q.walk || {}; return [walk.needs, walk.who, ...(walk.steps || [])].join(". "); };
  const questInReach = q => zonesIn(questText(q)).every(z => !state.zonesOff[z]);
  function questReady(q) {
    if (isDone(q)) return true;
    const k = lookups(), previous = k.before.get(q.id), giver = /^quest:/.test(q.id) && k.chars.get(q.group);
    if ((previous && !isDone(previous)) || (giver && !isDone(giver))) return false;
    const needs = (q.walk && q.walk.needs) || "";
    const { found, rest } = questsIn(needs);
    const exact = DC.findQuest(needs);
    if (exact && !found.includes(exact)) found.push(exact);
    const people = rest.replace(/Chez Remy|Alice in Wonderland|Beauty and the Beast|Lady and the Tramp/g, " ");
    return found.every(x => x === q || isDone(x)) && levelsMet(people) && peopleHere(people, q.group) && castHere(q) && questInReach(q);
  }
  // The same for one way of getting a thing: a quest reward, something found during a quest or a friendship reward.
  function wayReady(w) {
    if (w.quest) return questReady(w.quest);
    const text = w.how + " " + w.text;
    if (!levelsMet(text)) return false;
    const aboutQuests = /quest|finish|opened by|during|to start/i.test(text) || lookups().named.some(q => q.name === w.how);
    return !aboutQuests || questsIn(text).found.every(questReady);
  }
  // The ways that work right now, each with what limits it ("" for nothing).
  function openWays(f, family, now) {
    const key = f.key + "/" + family, ways = f.ways.filter(w => w.family === family);
    if (openCache.has(key)) return openCache.get(key);
    openCache.set(key, ways.map(w => ({ w, limit: "" }))); // stops a recipe that leads back to itself
    const check = w => {
      const where = w.how + " " + w.text;
      let limit = wayReady(w) && inReach(where) ? limitOf(w, now) : null;
      // Whether any zone is known for this way, here or through what it's made from.
      let placed = zonesIn(where + " " + (w.quest ? questText(w.quest) : "")).length > 0;
      for (const part of (w.materials || "").split(", ")) {
        const m = limit !== null && finds().get(DC.slug(part.replace(/ \([^)]*\)/g, "").replace(/^[\d,]+ (× )?/, "")));
        if (!m || !m.ways.some(x => x.sure && x.family === "object")) continue;
        const ok = openWays(m, "object", now).filter(x => x.w.sure);
        if (ok.length && ok.every(x => x.placed)) placed = true;
        if (!ok.length) limit = null;
        else if (ok.every(x => x.limit)) limit = (limit ? limit + " " : "") + m.name + ": " + ok[0].limit;
      }
      return { w, limit, placed };
    };
    const all = ways.map(check), blocked = all.some(x => x.w.materials && x.limit === null);
    // "Crafting station" on a furniture entry is the same recipe as the crafting way beside it.
    const open = all.filter(x => x.limit !== null && !(blocked && /^crafting station$/i.test(x.w.text)));
    openCache.set(key, open);
    return open;
  }
  function canGoAfter(i, now) {
    const f = i && owned(i) && !isDone(i) && findOf(i);
    if (!f) return false;
    const open = openWays(f, DC.family(i), now).filter(x => x.w.sure);
    // Premium & Limited Time items only count while the event that gives them is running.
    return i.special ? open.some(x => running.some(e => x.limit.startsWith(e.title))) : open.length > 0;
  }
  const anyLocked = () => Object.keys(state.zonesOff).length > 0;
  const unplaced = `<p><em class="tag">Zone unknown</em> We can't tell where this takes you, so check you can get there.</p>`;
  const dutyNow = (path, now) => { const sets = path && dutiesOf(path); return sets && sets.regular.concat(...sets.weeks.map(w => w.list)).find(d => d.id === state.pick); };
  // Whether the current pick can still be had with the zones that are ticked.
  function pickInReach() {
    const now = new Date(); freshen(now);
    const quest = linkable.find(q => q.id === state.pick), duty = dutyNow(starPath(now), now), i = every().find(x => x.id === state.pick);
    return quest ? questInReach(quest) : duty ? inReach(duty.text) : i ? canGoAfter(i, now) : true;
  }
  const freshen = now => { openCache = new Map(); running = eventsOn(now); };
  const starPath = now => DC.events.find(e => e.slots && isOn(e, now));
  // Quests that can be started now: story, realm and friendship quests, and those of events that are on.
  const openQuests = () => [...new Set(DC.questLists.flatMap(l => l.items).concat(running.flatMap(e => e.items.filter(i => i.walk.who))))]
    .filter(q => q.id !== state.pick && !isDone(q) && owned(q) && (!/^event:/.test(q.id) || running.some(e => e.items.includes(q))) && questReady(q));
  const oneOf = list => list[Math.random() * list.length | 0];
  function pickOne() {
    const now = new Date(); freshen(now);
    const choose = state.chooseRoll, wanted = key => !choose || !state.rollOff[key];
    const path = (choose ? wanted("starpath") : state.duties) && starPath(now), board = path ? boardOf(path, now).filter(d => d.id !== state.pick && peopleHere(d.text) && inReach(d.text)) : [];
    const take = (id, title) => { state.pick = id; state.pickList = title; };
    const duty = () => take(oneOf(board).id, path.title);
    // With duties switched on, and no choosing in Settings, half of all picks are one from the board.
    if (!choose && board.length && Math.random() < .5) return duty();
    const all = every().filter(i => i.id !== state.pick && canGoAfter(i, now));
    // A list first, then an item, so the thousands of furniture pieces don't crowd out everything else.
    const collections = DC.menu.filter(c => wanted("c:" + c.id)).map(c => ({ title: c.title, items: c.items.filter(i => all.includes(i)) })).filter(c => c.items.length);
    const levels = !wanted("friendship") ? [] : [["Character friendship", friends()], ["Companion friendship", pals()]]
      .map(([title, who]) => ({ title, items: who.filter(i => levelOf(i) < maxLevel(i)).map(i => ({ id: "level:" + i.id })).filter(i => i.id !== state.pick) })).filter(c => c.items.length);
    const fromList = lists => () => { const list = oneOf(lists); take(oneOf(list.items).id, list.title); };
    if (!choose) {
      const lists = collections.concat(levels);
      return lists.length ? fromList(lists)() : board.length ? duty() : undefined;
    }
    // Chosen in Settings: a type first, each as likely as the others.
    const quests = wanted("quests") ? openQuests() : [];
    const types = [collections.length && fromList(collections), levels.length && fromList(levels), board.length && duty,
      quests.length && (() => { const q = oneOf(quests); take(q.id, /^event:/.test(q.id) ? "Event quest" : "Quest"); })].filter(Boolean);
    if (types.length) oneOf(types)();
  }
  function questCard(q, about, button) {
    const walk = q.walk || {}, e = /^event:/.test(q.id) && DC.events.find(e => e.items.includes(q));
    return `<section class="answer goafter" aria-live="polite"><h2>Something to go after</h2><div class="what"><div><h3>${esc(q.name)}</h3><p class="note">${esc(state.pickList)}${walk.who ? " · " + esc(walk.who) : ""}</p></div></div>
      ${e ? `<p><em class="tag">Limited</em> ${esc(e.title)} only, which ends ${day(lastDay(e))}.</p>` : ""}${anyLocked() && !zonesIn(questText(q)).length ? unplaced : ""}${walk.needs ? `<p>Needs: ${esc(walk.needs)}</p>` : ""}
      <p><label><input type="checkbox" data-id="${esc(q.id)}"${isDone(q) ? " checked" : ""}> Done</label> · <a href="#/quest/${encodeURIComponent(q.id)}">Steps</a></p><p>${button}</p>${about}</section>`;
  }
  function levelCard(i, about, button) {
    const character = /^characters:/.test(i.id), left = maxLevel(i) - levelOf(i);
    return `<section class="answer goafter" aria-live="polite"><h2>Something to go after</h2><div class="what">${iconOf(i)}<div><h3>Raise friendship with ${esc(i.name)}</h3><p class="note">${esc(state.pickList)}</p></div></div>
      <p>${left ? `Level ${levelOf(i)} of ${maxLevel(i)}, ${left} to go.` : "Maxed out."}</p>
      <p>${character ? "Talk to them for the daily discussion, give gifts (their favorite things of the day count most), hang out together while you gather, and do their quests." : "Take them with you while you mine, fish, dig, forage or garden. Petting them and taking a selfie help too, a limited number of times."}</p>
      <p><label>Now at ${levelSelect(i)}</label></p><p>${button}</p></section>`;
  }
  function dutyCard(e, d, now, about, button) {
    const on = boardOf(e, now).some(x => x.id === d.id);
    return `<section class="answer goafter" aria-live="polite"><h2>Something to go after</h2><div class="what"><div><h3>${esc(d.text)}</h3><p class="note">${esc(e.title)} ${d.routine ? `routine duty, week ${d.routine}` : "duty"}</p></div></div>
      <p><em class="tag">Limited</em> ${esc(d.tokens)} tokens. The Star Path ends ${day(lastDay(e))}.</p>${anyLocked() && !zonesIn(d.text).length ? unplaced : ""}
      <p><label><input type="checkbox" data-id="${esc(d.id)}"${isDone(d) ? " checked" : ""}> Done${on || isDone(d) ? "" : " (not on your board)"}</label> · <a href="#/events/${e.id}">All duties</a></p>${about}<p>${button}</p></section>`;
  }
  // The pick stays through reloads. Once it's done, wherever it was ticked, the next one is rolled.
  function replaceFinishedPick() {
    const id = state.pick;
    if (!id) return;
    const friend = id.startsWith("level:") && every().find(x => "level:" + x.id === id);
    if (state.done[id] || (friend && levelOf(friend) >= maxLevel(friend))) { state.pick = state.pickList = ""; pickOne(); save(); }
  }
  function goAfterCard() {
    replaceFinishedPick();
    const now = new Date(), path = starPath(now);
    const duty = dutyNow(path, now);
    const friend = state.pick.startsWith("level:") && friends().concat(pals()).find(x => "level:" + x.id === state.pick);
    const i = state.pick && every().find(x => x.id === state.pick), f = i && findOf(i);
    freshen(new Date());
    const open = f ? openWays(f, DC.family(i), new Date()) : [];
    // Only called limited when every way that works now has a limit.
    const limits = open.length && open.every(x => x.limit) ? [...new Set(open.map(x => x.limit))] : [];
    const button = `<button type="button" id="go-after">${i || friend || duty || linkable.some(q => q.id === state.pick) ? "Give me another" : "Pick something for me to get"}</button>`;
    const about = `<p class="note">Only things you can get right now. If one is only around for a while, it says so. Quests, quest rewards and duties only come up once the villagers they need are ticked, and quests and rewards also wait for their earlier quests and friendship levels. Zones you've unticked in Settings are skipped; opened realms aren't tracked. Shop stock and weather are left out, because the site can't know them. <a href="#/settings">Choose what gets rolled</a></p>`;
    const quest = linkable.find(q => q.id === state.pick);
    const toggle = path && !state.chooseRoll ? `<label class="check"><input type="checkbox" id="duties-too"${state.duties ? " checked" : ""}> Make half of picks ${esc(path.title)} duties</label>` : "";
    if (duty) return dutyCard(path, duty, now, toggle, button);
    if (friend) return levelCard(friend, toggle + about, button);
    if (quest) return questCard(quest, toggle + about, button);
    if (!i) return `<section class="answer goafter"><h2>Something to go after</h2>${toggle}${about}<p>${button}</p></section>`;
    return `<section class="answer goafter" aria-live="polite"><h2>Something to go after</h2><div class="what">${iconOf(i)}<div><h3>${esc(i.name)}</h3><p class="note">${esc(state.pickList)}</p></div></div>
      ${limits.length ? `<p><em class="tag">Limited</em> ${esc(limits.join(" "))}</p>` : ""}${anyLocked() && open.length && open.every(x => !x.placed) ? unplaced : ""}${open.length ? `<ul class="ways">${open.map(x => wayRow(x.w)).join("")}</ul>` : `<p class="empty">Not obtainable right now. Keep it for later or ask for another.</p>`}
      <p><label><input type="checkbox" data-id="${esc(i.id)}"${isDone(i) ? " checked" : ""}> Got it</label> · <a href="${whereUrl(f)}">Open in Where to get</a></p><p>${button}</p>${toggle}</section>`;
  }

  function home() {
    filters.area = "";
    const regular = every().filter(i => !i.special).concat(DC.questLists.flatMap(c => c.items));
    const now = new Date(), on = eventsOn(now), open = DC.timed.filter(i => owned(i) && !isDone(i) && !weather(i) && !DC.isAlways(i.week) && DC.isOpen(i.week, now));
    main.innerHTML = `<h1>Your Dreamlight Valley checklist</h1><p class="total">${bar(count(regular))}</p>
      <p class="lead"><a href="#/now">${open.length} limited-time collectible${open.length === 1 ? "" : "s"} you're missing ${open.length === 1 ? "is" : "are"} out now</a></p>
      ${on.length ? `<p class="lead"><a href="#/events">${on.length} event${on.length === 1 ? " is" : "s are"} on now. Next to end: ${on.filter(e => +e.closes === +on[0].closes).map(e => esc(e.title)).join(" and ")}, ${["today", "tomorrow"][daysLeft(on[0], now)] || day(lastDay(on[0]))}</a></p>` : ""}
      ${goAfterCard()}
      <h2>Collectibles</h2>${cards(DC.menu, "collect")}${specialCard()}<h2>Quests</h2>${cards(DC.questLists, "quests")}
      <p class="note">Don't own every expansion? <a href="#/settings">Hide the areas you don't have</a></p>`;
    main.ondone = (id, on) => {
      const finished = on && id === state.pick, list = state.pickList;
      home();
      (main.querySelector(`[data-id="${CSS.escape(id)}"]`) || document.getElementById("go-after")).focus({ preventScroll: true });
      if (finished) say("Done. Here's your next one.", () => { delete state.done[id]; state.pick = id; state.pickList = list; save(); if (location.hash.length < 3) home(); });
    };
    document.getElementById("go-after").onclick = () => {
      pickOne();
      save();
      if (!state.pick) say(state.chooseRoll ? "Nothing left to suggest for what you ticked in Settings." : "Nothing left to suggest in the areas you own.");
      home(); document.getElementById("go-after").focus({ preventScroll: true });
    };
  }

  // Ticks several items at once and offers to take back just those.
  function tickAll(items, undone) {
    const added = items.filter(i => !isDone(i));
    added.forEach(i => { state.done[i.id] = 1; });
    save();
    say(`Ticked ${added.length} item${added.length === 1 ? "" : "s"}.`, () => { added.forEach(i => { delete state.done[i.id]; }); save(); undone(); });
  }

  // ---- Routing ----
  function render() {
    const [page = "", id] = location.hash.replace(/^#\/?/, "").split("/");
    main.ondone = main.onchange = main.onclick = null;
    showCompact();
    const col = DC.findList(id), quest = DC.questLists.find(c => c.id === id), guide = DC.guides.find(g => g.id === id), event = DC.events.find(e => e.id === id);
    if (page === "now") nowPage();
    else if (page === "tasks") tasksPage();
    else if (page === "planner") plannerPage();
    else if (page === "collect" && col) listPage(col.title, col.note, col.items, `<a class="back" href="#/collect">All collectibles</a>`, col.groups, col.groups && DC.scan.has(col) ? id : "");
    else if (page === "scan" && DC.menu.includes(col) && DC.scan.has(col)) DC.scan.page(main, col, { esc, isDone, tick: tickAll });
    else if (page === "collect") { if (id === "premium") filters.area = "special"; collectPage(); }
    else if (page === "where") wherePage(id);
    else if (page === "quests" && quest) listPage(quest.title, "", quest.items, `<a class="back" href="#/quests">All quests</a>`);
    else if (page === "quests") main.innerHTML = `<h1>Quests</h1>${cards(DC.questLists, "quests")}`;
    else if (page === "quest" && linkable.some(q => q.id === decodeURIComponent(id || ""))) questPage(linkable.find(q => q.id === decodeURIComponent(id)));
    else if (page === "events" && event) eventPage(event);
    else if (page === "events") eventsPage();
    else if (page === "guides" && guide) guidePage(guide);
    else if (page === "guides") main.innerHTML = `<h1>Guides</h1><p class="lead">How each activity works, and the quests that unlock or upgrade it.</p><ul class="cards">${DC.guides.filter(owned).map(g => `<li><a href="#/guides/${g.id}"><b>${esc(g.title)}</b><small>${g.quests.filter(q => owned(DC.findQuest(q[0]))).length} quests</small></a></li>`).join("")}</ul>`;
    else if (page === "hangout") hangoutPage();
    else if (page === "farm") farmPage();
    else if (page === "scramblecoin") scramblePage();
    else if (page === "settings") { rollOpen = zonesOpen = false; settingsPage(); }
    else if (page === "sources") sourcesPage();
    else home();
    document.querySelectorAll("nav a").forEach(a => a.getAttribute("href") === "#/" + (page === "quest" ? "quests" : page === "scan" ? "collect" : page) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    const h = main.querySelector("h1");
    const found = page === "where" && main.querySelector(".answer h2");
    document.title = (found ? found.textContent + ": " : "") + (page ? h.textContent + " | " : "") + "Dreamcatcher";
  }
  main.addEventListener("change", e => {
    const { id, task } = e.target.dataset, on = e.target.checked;
    if (e.target.dataset.role || e.target.dataset.level) setFriendship(e.target);
    if (e.target.id === "compact") { state.compact = on; save(); showCompact(); }
    if (e.target.id === "duties-too") { state.duties = on; save(); }
    if (e.target.id === "premium") { state.premium = on; save(); }
    if (e.target.dataset.zone) setZone(e.target);
    if (e.target.dataset.roll || e.target.id === "chooseroll" || e.target.id === "rollall") setRoll(e.target);
    if (e.target.id === "hidemaxed") { state.hideMaxed = on; save(); hangoutPage(); document.getElementById("hidemaxed").focus(); }
    if (id) {
      const pick = state.pick, list = state.pickList, added = on ? tickNeeded(id) : [];
      if (on) state.done[id] = 1; else delete state.done[id];
      save();
      // The home page draws itself again; elsewhere other rows and totals need it after a cascade.
      if (added.length && location.hash.length > 2) redraw(id);
      else if (main.ondone) main.ondone(id, on);
      if (added.length) say(`Also ticked ${added.length} quest${added.length === 1 ? "" : "s"} it needed.`, () => {
        [id, ...added.map(x => x.id)].forEach(x => { delete state.done[x]; });
        state.pick = pick; state.pickList = list; save(); redraw(id);
      });
    }
    if (task) { if (on) state.tasks[task] = Date.now(); else delete state.tasks[task]; save(); }
  });
  // Remember which explanations are open, so changing a level doesn't close them.
  main.addEventListener("toggle", e => { const role = e.target.dataset.roleHelp; if (role) helpOpen[e.target.open ? "add" : "delete"](role); }, true);
  main.addEventListener("click", e => {
    const button = e.target.closest("button[data-step]");
    if (!button) return;
    const select = button.parentElement.querySelector("select");
    select.value = String(+select.value + +button.dataset.step);
    select.dispatchEvent(new Event("change", { bubbles: true }));
    // A button that has just reached the end is disabled, so hand the keyboard to the list beside it.
    if (button.isConnected && button.disabled) select.focus();
  });
  document.querySelector(".skip").onclick = e => { e.preventDefault(); main.focus(); };
  window.addEventListener("hashchange", () => { filters.text = ""; render(); window.scrollTo(0, 0); main.focus({ preventScroll: true }); });

  // Schedules and resets all change on the hour, so refresh those pages when the hour turns.
  let hourSeen = new Date().toDateString() + new Date().getHours();
  function tick() {
    const h = new Date().toDateString() + new Date().getHours();
    if (h !== hourSeen) { hourSeen = h; if (/^#\/(now|tasks|scramblecoin$|events$)/.test(location.hash) || location.hash.length < 3) render(); }
  }
  setInterval(tick, 20000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) tick(); });
  fillOnce();
  render();
})();
