// Floating island farm planner. The island is 130 × 130 grid squares and the teleport well takes 12 × 12 of them.
window.DC = window.DC || {};
(function () {
  const ISLAND = 130, WELL = 12, PATCHES = [[3, 2], [4, 2]];
  const lines = t => t.trim().split("\n").map(l => l.split("|"));
  const CROPS = lines(DC.crops).map(([name, area, min, water, yld, seed, sell, colour]) =>
    ({ name, area, min: +min, water: +water, yld: +yld, seed: +seed, sell: +sell, colour }));
  const BY = new Map(CROPS.map(c => [c.name, c]));
  const ENERGY = new Map(lines(DC.energy).map(([n, e]) => [n, +e]));
  const VISITS = [[5, "every 5 minutes"], [15, "every 15 minutes"], [30, "every half hour"], [60, "every hour"], [180, "every 3 hours"], [1440, "once a day"]];
  const GOALS = { money: "Money", looks: "Looks", both: "Money and looks" };
  const PATTERNS = { blocks: "Blocks", stripes: "Stripes", checker: "Checkerboard", rings: "Rings around the well", mirror: "Mirrored quarters" };
  const SPARE = { around: "A border around the farm", middle: "In the middle", bottom: "At the bottom" };
  // Colours that sit well side by side, used when looks matter more than money.
  const PRETTY = ["Tomato", "Carrot", "Corn", "Lettuce", "Eggplant", "Cotton", "Scarlet Kale", "Sugarcane", "Pumpkin", "Radish", "Cosmic Figs", "Wheat"];

  const blank = () => ({ goal: "both", mode: "auto", kinds: 4, picks: [], total: 0, visit: 60, once: false, pattern: "blocks", path: 0, every: 8,
    square: 1, blockW: 0, blockH: 0, single: false, spare: "around", wellX: 0, wellY: 0, garden: false, dish: "", energy: 0 });
  const int = (v, lo, hi, d) => Number.isFinite(+v) && v !== "" && v !== null ? Math.min(hi, Math.max(lo, Math.round(+v))) : d;
  // Accepts only the shapes we write, so a damaged or foreign backup can't break the page.
  function cleanPlan(raw) {
    const p = blank();
    if (!raw || typeof raw !== "object") return p;
    if (Object.hasOwn(GOALS, raw.goal)) p.goal = raw.goal;
    if (Object.hasOwn(PATTERNS, raw.pattern)) p.pattern = raw.pattern;
    if (["mine", "all"].includes(raw.mode)) p.mode = raw.mode;
    if (Array.isArray(raw.picks)) p.picks = raw.picks.filter(x => x && BY.has(x.crop)).slice(0, CROPS.length).map(x => ({ crop: x.crop, n: int(x.n, 0, ISLAND * ISLAND, 0) }));
    p.kinds = int(raw.kinds, 1, 12, p.kinds);
    p.total = int(raw.total, 0, ISLAND * ISLAND, 0);
    if (VISITS.some(v => v[0] === raw.visit)) p.visit = raw.visit;
    p.path = int(raw.path, 0, 4, 0);
    p.every = int(raw.every, 2, 40, p.every);
    p.square = raw.square === 2 ? 2 : 1;
    p.blockW = int(raw.blockW, 0, ISLAND, 0);
    p.blockH = int(raw.blockH, 0, ISLAND, 0);
    p.wellX = int(raw.wellX, 0, ISLAND, 0);
    p.wellY = int(raw.wellY, 0, ISLAND, 0);
    p.once = !!raw.once; p.garden = !!raw.garden; p.single = !!raw.single;
    if (Object.hasOwn(SPARE, raw.spare)) p.spare = raw.spare;
    if (ENERGY.has(raw.dish)) p.dish = raw.dish;
    p.energy = int(raw.energy, 0, 100000, 0);
    return p;
  }
  function cleanFarm(raw) {
    const saved = Object.entries((raw && raw.plans) || {}).slice(0, 50).map(([n, p]) => [n.slice(0, 60), cleanPlan(p)]);
    return { now: cleanPlan(raw && raw.now), plans: Object.fromEntries(saved) };
  }

  // ---- Choosing crops ----
  // Coins one square earns per visit: a crop that isn't ready by the next visit has to wait for the one after.
  const perHarvest = (c, bonus) => (c.yld + bonus) * c.sell - c.seed;
  const perHour = (c, visit, bonus) => perHarvest(c, bonus) * 60 / (Math.ceil(c.min / visit) * visit);
  function choose(plan, areas, bonus) {
    if (plan.mode === "mine") return plan.picks.map(x => ({ crop: BY.get(x.crop), n: x.n }));
    const have = CROPS.filter(c => areas.includes(c.area));
    if (plan.mode === "all") return have.map(crop => ({ crop, n: 0 }));
    const open = have.filter(c => !plan.once || c.water === 1);
    let found;
    if (plan.goal === "looks") found = PRETTY.map(n => BY.get(n)).filter(c => open.includes(c));
    else {
      const ready = open.filter(c => c.min <= plan.visit && perHarvest(c, bonus) > 0);
      found = ready.sort((a, b) => perHarvest(b, bonus) - perHarvest(a, bonus));
      // With looks in mind too, skip a crop whose colour is close to one already taken.
      if (plan.goal === "both") {
        const rgb = c => [1, 3, 5].map(i => parseInt(c.colour.slice(i, i + 2), 16));
        const apart = [];
        for (const c of found) if (apart.every(o => Math.hypot(...rgb(o).map((v, i) => v - rgb(c)[i])) > 90)) apart.push(c);
        found = apart;
      }
    }
    return found.slice(0, plan.kinds).map(crop => ({ crop, n: 0 }));
  }

  // ---- Laying out the island ----
  const LIMITED = ["blocks", "checker"]; // the patterns made of blocks, so a largest size means something
  const limited = plan => plan.single || LIMITED.includes(plan.pattern) && (plan.blockW > 0 || plan.blockH > 0);
  // Fills the island block by block, no block bigger than asked for. Neighbouring blocks take different crops, and where
  // that isn't possible a square is left empty between them, so two never join into a bigger one.
  function fillBlocks(plan, size, cells, grid, quota) {
    const w = plan.blockW || size, h = plan.blockH || size, remain = quota.slice(), tiles = new Map();
    for (const c of cells) {
      const key = Math.floor(c[1] / h) * size + Math.floor(c[0] / w);
      if (!tiles.has(key)) tiles.set(key, []);
      tiles.get(key).push(c);
    }
    // The crops touching this square from the block to its left or above.
    const beside = ([x, y, i]) => [x % w === 0 && x ? grid[i - 1] : -1, y % h === 0 && y ? grid[i - size] : -1].filter(v => v >= 0);
    for (const key of [...tiles.keys()].sort((a, b) => a - b)) {
      const tile = tiles.get(key), taken = new Set(tile.flatMap(beside));
      const behind = () => {
        let best = -1, clash = -1;
        remain.forEach((n, k) => {
          if (n <= 0) return;
          const b = taken.has(k) ? clash : best, better = b < 0 || n / quota[k] > remain[b] / quota[b];
          if (better) { if (taken.has(k)) clash = k; else best = k; }
        });
        return best < 0 ? clash : best;
      };
      let k = behind();
      for (const c of tile) {
        if (k >= 0 && remain[k] <= 0) k = behind();
        if (k < 0) break;
        if (beside(c).includes(k)) continue;
        grid[c[2]] = k; remain[k]--;
      }
    }
  }
  // Where a colour sits on the rainbow. Whites, greys and browns go after the bright ones.
  function rainbow(hex) {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255), max = Math.max(r, g, b), d = max - Math.min(r, g, b);
    const hue = !d ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    const dull = !d || d / max < 0.35 || max < 0.3;
    return (dull ? 10 : 0) + (hue + 0.5) % 6;
  }
  // Positions along one side of the island for slots `len` long, with a path of `p` after every `g` slots, running both
  // ways from `from`.
  function run(size, from, len, p, g) {
    const out = [];
    for (let j = 0, at; (at = from + j * len + Math.floor(j / g) * p) + len <= size; j++) if (at >= 0) out.push(at);
    for (let j = 1, at; (at = from - j * len - Math.ceil(j / g) * p) >= 0; j++) if (at + len <= size) out.unshift(at);
    return out;
  }
  // The places a w × h block can go, depending on where the spare ground should end up.
  function slots(plan, size, well, wx, wy, w, h) {
    const p = plan.path, g = Math.max(1, Math.floor(plan.every / h)), notch = w * h > 4 * well * well;
    let xs, ys;
    if (plan.spare === "middle") {
      // Flush with the edges and working inwards from both sides.
      const half = (len, path, group) => { const a = []; for (let j = 0, at; (at = j * len + Math.floor(j / group) * path) + len <= size / 2; j++) a.push(at); return a.concat(a.map(at => size - len - at).reverse()); };
      xs = half(w, 0, 1); ys = half(h, p, g);
    } else if (plan.spare === "bottom") {
      xs = run(size, Math.floor(size % w / 2), w, 0, 1); ys = run(size, 0, h, p, g);
    } else {
      // Lined up on the well, so blocks close around it; big blocks meet at its middle and give up a corner to it.
      const from = (at, len) => notch ? at + Math.floor(well / 2) : at - Math.floor((Math.ceil(well / len) * len - well) / 2);
      xs = run(size, from(wx, w), w, 0, 1); ys = run(size, from(wy, h), h, p, g);
    }
    const clear = (x, y) => notch && plan.spare === "around" || x + w <= wx || x >= wx + well || y + h <= wy || y >= wy + well;
    return ys.flatMap((y, j) => xs.map((x, i) => ({ x, y, ring: Math.min(i, j, xs.length - 1 - i, ys.length - 1 - j), dx: x + w / 2 - wx - well / 2, dy: y + h / 2 - wy - well / 2 })).filter(s => clear(s.x, s.y)));
  }
  // One solid block for each crop and no more. The blocks are all the same size and sit side by side, coloured in
  // rainbow order, and whatever ground is left over goes where the plan says.
  function oneEach(plan, size, well, wx, wy, grid, chosen, quota) {
    const wanted = chosen.map((c, k) => k).filter(k => quota[k]);
    if (!wanted.length) return;
    const maxW = Math.min(size, plan.blockW || size), maxH = Math.min(size, plan.blockH || size);
    const most = Math.min(maxW * maxH, Math.max(...wanted.map(k => quota[k])));
    // The smallest neat shape that holds the biggest block, then smaller until every crop has a place.
    let w = plan.blockW ? maxW : Math.min(maxW, Math.ceil(Math.sqrt(most))), h = Math.min(maxH, plan.blockH ? maxH : Math.ceil(most / w));
    if (!plan.blockW) w = Math.min(maxW, Math.ceil(most / h));
    let places = slots(plan, size, well, wx, wy, w, h);
    while (places.length < wanted.length && w * h > 1) {
      if (w > 1 && (w >= h || h === 1)) w--; else h--;
      places = slots(plan, size, well, wx, wy, w, h);
    }
    const far = s => Math.max(Math.abs(s.dx), Math.abs(s.dy));
    // Ties are taken in mirrored sets, so the outline stays even.
    const inward = (a, b) => far(a) - far(b) || Math.abs(a.dy) - Math.abs(b.dy) || Math.abs(a.dx) - Math.abs(b.dx) || a.dy - b.dy || a.dx - b.dx;
    if (plan.spare === "around") places.sort(inward);
    // An even frame: whole rings of blocks from the outside in, corners first.
    else if (plan.spare === "middle") places.sort((a, b) => a.ring - b.ring || inward(b, a));
    else places.sort((a, b) => a.y - b.y || Math.abs(a.dx) - Math.abs(b.dx) || a.dx - b.dx);
    places = places.slice(0, wanted.length).sort((a, b) => a.y - b.y || a.x - b.x);
    // Snake along the rows, so each block sits next to the colour before it.
    const rows = [...new Set(places.map(s => s.y))];
    places = rows.flatMap((y, n) => { const row = places.filter(s => s.y === y); return n % 2 ? row.reverse() : row; });
    wanted.sort((a, b) => rainbow(chosen[a].crop.colour) - rainbow(chosen[b].crop.colour)).forEach((k, n) => {
      const s = places[n];
      if (!s) return;
      let left = quota[k];
      for (let y = s.y; y < s.y + h && left; y++) for (let x = s.x; x < s.x + w && left; x++) if (grid[y * size + x] !== -2) { grid[y * size + x] = k; left--; }
    });
    // Paths run between rows of blocks, wherever there is a block beside them.
    if (plan.path && places.length) {
      const x0 = Math.min(...places.map(s => s.x)), x1 = Math.max(...places.map(s => s.x)) + w;
      for (let n = 1; n < rows.length; n++) for (let y = rows[n - 1] + h; y < rows[n] && y - rows[n - 1] - h < plan.path; y++)
        for (let x = x0; x < x1; x++) if (grid[y * size + x] === -1 && (grid[(rows[n - 1] + h - 1) * size + x] >= 0 || grid[rows[n] * size + x] >= 0)) grid[y * size + x] = -3;
    }
  }

  function layout(plan, chosen) {
    const size = Math.floor(ISLAND / plan.square), well = Math.ceil(WELL / plan.square), mid = Math.floor((size - well) / 2);
    const wx = plan.wellX ? Math.min(size - well, plan.wellX - 1) : mid, wy = plan.wellY ? Math.min(size - well, plan.wellY - 1) : mid;
    const grid = new Int16Array(size * size).fill(-1); // -1 empty, -2 well, -3 path, else index into chosen
    const cells = [], span = plan.every + plan.path;
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const i = y * size + x;
      if (x >= wx && x < wx + well && y >= wy && y < wy + well) grid[i] = -2;
      else if (!plan.single && plan.path && (y % span >= plan.every || x === Math.floor(size / 2))) grid[i] = -3;
      else cells.push([x, y, i]);
    }
    // Each square gets a unit (a stripe, a tile, a ring...). Squares are filled unit by unit.
    const fold = v => Math.min(v, size - 1 - v), ring = (x, y) => Math.max(Math.abs(x - wx - (well - 1) / 2), Math.abs(y - wy - (well - 1) / 2));
    const unit = {
      blocks: (x, y) => [Math.floor(y / 12), x, y],
      stripes: (x, y) => [Math.floor(x / 4), y, x],
      checker: (x, y) => [Math.floor(y / 4) * 1000 + Math.floor(x / 6), y, x],
      rings: (x, y) => [Math.floor((ring(x, y) - well / 2) / 3), y, x],
      mirror: (x, y) => [Math.floor(fold(y) / 12), fold(x), fold(y)]
    }[plan.pattern];
    // With fewer plants than room, keep the squares that leave the spare ground where it was asked for.
    const spread = c => Math.max(Math.abs(c[0] - wx - (well - 1) / 2), Math.abs(c[1] - wy - (well - 1) / 2));
    const edge = c => Math.min(c[0], c[1], size - 1 - c[0], size - 1 - c[1]);
    let use = cells;
    if (plan.total && plan.total < cells.length && plan.spare !== "bottom")
      use = cells.slice().sort((a, b) => plan.spare === "around" ? spread(a) - spread(b) : edge(a) - edge(b)).slice(0, plan.total).sort((a, b) => a[2] - b[2]);
    const order = use.map(c => [unit(c[0], c[1]), c[2]]).sort((a, b) => a[0][0] - b[0][0] || a[0][1] - b[0][1] || a[0][2] - b[0][2]);

    // How many of each: amounts asked for first, and the rest shared equally among those left blank.
    const room = Math.min(cells.length, plan.total || cells.length);
    let left = room;
    const quota = chosen.map(c => { const n = Math.min(c.n, left); left -= n; return n; });
    const blanks = chosen.map((c, k) => k).filter(k => !chosen[k].n);
    blanks.forEach((k, j) => { quota[k] = Math.floor(left / blanks.length) + (j < left % blanks.length ? 1 : 0); });
    const done = () => {
      const counts = chosen.map(() => 0);
      for (const v of grid) if (v >= 0) counts[v]++;
      return { size, well, wx, wy, grid, counts, room: cells.length };
    };
    if (plan.single) { oneEach(plan, size, well, wx, wy, grid, chosen, quota); return done(); }
    if (limited(plan)) { fillBlocks(plan, size, use, grid, quota); return done(); }
    const remain = quota.slice(), repeat = ["stripes", "checker", "rings"].includes(plan.pattern);
    const next = after => {
      for (let j = 1; j <= remain.length; j++) { const k = (after + j) % remain.length; if (remain[k] > 0) return k; }
      return -1;
    };
    // The repeating patterns give each unit to the crop that has had the smallest part of its share.
    const behind = () => remain.reduce((best, n, k) => n > 0 && (best < 0 || n / quota[k] > remain[best] / quota[best]) ? k : best, -1);
    let k = -1, last = null;
    for (const [u, i] of order) {
      if (repeat && u[0] !== last) { k = behind(); last = u[0]; }
      if (k < 0 || remain[k] <= 0) k = repeat ? behind() : next(k);
      if (k < 0) break;
      grid[i] = k; remain[k]--;
    }
    return done();
  }

  // Waterings needed to reach every square that wants one, with a w × h patch turned whichever way reaches more.
  function cover(size, wants, w, h) {
    const done = new Uint8Array(size * size);
    const reach = (x, y, a, b) => { let n = 0; for (let dy = 0; dy < b && y + dy < size; dy++) for (let dx = 0; dx < a && x + dx < size; dx++) { const i = (y + dy) * size + x + dx; if (wants[i] && !done[i]) n++; } return n; };
    let total = 0;
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      if (!wants[y * size + x] || done[y * size + x]) continue;
      const [a, b] = reach(x, y, w, h) >= reach(x, y, h, w) ? [w, h] : [h, w];
      for (let dy = 0; dy < b && y + dy < size; dy++) for (let dx = 0; dx < a && x + dx < size; dx++) done[(y + dy) * size + x + dx] = 1;
      total++;
    }
    return total;
  }
  function waterings(map, chosen, w, h) {
    let total = 0;
    for (let round = 1; round <= 4; round++) {
      const wants = Uint8Array.from(map.grid, v => v >= 0 && chosen[v].crop.water >= round ? 1 : 0);
      if (wants.some(x => x)) total += cover(map.size, wants, w, h);
    }
    return total;
  }

  function work(plan, areas, bonus) {
    const chosen = choose(plan, areas, bonus), map = layout(plan, chosen);
    const rows = chosen.map((c, k) => {
      const crop = c.crop, plants = map.counts[k], seeds = plants * crop.seed, sales = Math.round(plants * (crop.yld + bonus) * crop.sell);
      return { crop, asked: c.n, plants, seeds, sales, profit: sales - seeds, hour: Math.round(plants * perHour(crop, plan.visit, bonus)) };
    });
    const plants = rows.reduce((n, r) => n + r.plants, 0);
    const dig = plan.garden ? 40 : 50, sow = plan.garden ? 20 : 25;
    // Holes stay dug after a harvest, so digging is only for a new farm or one left so long that they filled in.
    const replant = plants * sow, digging = plants * dig;
    const patches = PATCHES.map(([w, h]) => { const times = waterings(map, chosen, w, h); return { name: w + " × " + h, times, water: times * 25 }; });
    return { chosen, map, rows, plants, replant, digging, patches };
  }
  DC.farm = { CROPS, cleanFarm, cleanPlan, work };

  // ---- The page ----
  const HOURS = m => m < 60 ? m + " min" : Math.floor(m / 60) + " h" + (m % 60 ? " " + m % 60 + " min" : "");
  const num = n => Math.round(n).toLocaleString("en-US");

  // env: { farm (the saved object), save, esc, icon, areas, gardener: {name, chance, bonus}, say }
  DC.farm.page = (main, env) => {
    const { farm, save, esc, icon, areas, gardener } = env;
    const plan = farm.now;
    const opts = (list, picked) => list.map(([v, l]) => `<option value="${esc(v)}"${String(v) === String(picked) ? " selected" : ""}>${esc(l)}</option>`).join("");
    const pick = (key, label, list) => `<label>${label} <select data-plan="${key}">${opts(list, plan[key])}</select></label>`;
    const numberBox = (key, label, min, max, hint) => `<label>${label} <input type="number" inputmode="numeric" data-plan="${key}" min="${min}" max="${max}" value="${plan[key] || ""}" placeholder="${hint}"></label>`;
    const tickBox = (key, label) => `<label class="check"><input type="checkbox" data-plan="${key}"${plan[key] ? " checked" : ""}> ${label}</label>`;

    function settings() {
      const mine = plan.mode === "mine", auto = plan.mode === "auto";
      const free = CROPS.filter(c => !plan.picks.some(p => p.crop === c.name));
      return `<div class="tools">
          ${auto ? pick("goal", "Purpose", Object.entries(GOALS)) : ""}
          ${pick("mode", "Crops", [["auto", "Suggest them for me"], ["mine", "I choose them"], ["all", "All the crops I have"]])}
          ${auto ? numberBox("kinds", "Kinds of crop", 1, 12, "4") : ""}
          ${numberBox("total", "Plants in total", 1, ISLAND * ISLAND, "fill the island")}
          ${pick("visit", "I harvest", VISITS)}
          ${auto ? tickBox("once", "Only crops watered once") : ""}
        </div>
        ${plan.mode === "all" ? `<p class="note">Every crop from the areas you own, in equal shares. Change your areas in <a href="#/settings">Settings</a>.</p>` : ""}
        ${mine ? `<ul class="picks">${plan.picks.map((p, k) => `<li>${icon(p.crop)}<b>${esc(p.crop)}</b>
            <label>Plants <input type="number" inputmode="numeric" min="1" data-pick="${k}" value="${p.n || ""}" placeholder="equal share"></label>
            <button type="button" data-drop="${k}" aria-label="Remove ${esc(p.crop)}">Remove</button></li>`).join("")}</ul>
          <p><label>Add a crop <select id="addcrop">${opts([["", "Choose…"]].concat(free.map(c => [c.name, c.name + (areas.includes(c.area) ? "" : " (area you don't own)")])), "")}</select></label></p>` : ""}
        <div class="tools">
          ${tickBox("single", "One block per crop, no repeats")}
          ${plan.single ? "" : pick("pattern", "Pattern", Object.entries(PATTERNS))}
          ${plan.single || LIMITED.includes(plan.pattern) ? numberBox("blockW", "Largest block: wide", 1, ISLAND, "no limit") + numberBox("blockH", "Largest block: deep", 1, ISLAND, "no limit") : ""}
          ${pick("path", "Paths", [[0, "None"], [1, "1 wide"], [2, "2 wide"], [3, "3 wide"], [4, "4 wide"]])}
          ${pick("spare", "Spare ground", Object.entries(SPARE))}
          ${plan.path ? numberBox("every", "A path every … rows", 2, 40, "8") : ""}
        </div>
        <details id="island"><summary>Well position, energy and grid</summary><div class="tools">
          ${numberBox("wellX", "Well: squares from the left, plus 1", 1, ISLAND, "centre")}
          ${numberBox("wellY", "Well: squares from the top, plus 1", 1, ISLAND, "centre")}
          ${pick("square", "One crop takes", [[1, "1 × 1 grid square"], [2, "2 × 2 grid squares"]])}
          ${tickBox("garden", "WALL-E's Garden fully upgraded (cheaper digging and planting)")}
        </div></details>`;
    }

    function results() {
      const bonus = gardener.bonus, r = work(plan, areas, bonus), { rows, map } = r;
      const sum = key => rows.reduce((n, x) => n + x[key], 0);
      const who = gardener.name ? `With <b>${esc(gardener.name)}</b> along, Gardening bonus ${gardener.chance}%: about ${bonus} extra crops per plant, counted in the sales below.`
        : `No villager has the Gardening role yet, so no bonus crops are counted. <a href="#/hangout">Set one on Hangout</a>.`;
      if (!rows.length) return `<p class="note">${who}</p><p class="empty">${plan.mode === "mine" ? "Add a crop to see your island." : "No crop fits these choices. Try harvesting less often, or untick “Only crops watered once”."}</p>`;
      const slow = rows.filter(x => x.crop.min > plan.visit);
      const short = plan.mode === "mine" && rows.some(x => x.asked > x.plants);
      const wanted = Math.min(map.room, plan.total || map.room), gaps = limited(plan) && (plan.mode !== "mine" || !rows.some(x => x.asked)) ? wanted - r.plants : 0;
      const energy = plan.energy || ENERGY.get(plan.dish) || 0;
      const dishes = e => energy ? `<b>${num(Math.ceil(e / energy))}</b> ${Math.ceil(e / energy) === 1 ? "dish" : "dishes"}` : "";
      const jobs = [["Harvest", () => 0], ["Replant", () => r.replant], ["Water", p => p.water], ["All of the above", p => r.replant + p.water], ["Dig the holes (new farm only)", () => r.digging], ["First-time setup: dig, plant, water", p => r.digging + r.replant + p.water]];
      return `<p class="note">${who}</p>
        ${slow.length ? `<p class="note">Not ready by your next visit: ${slow.map(x => esc(x.crop.name)).join(", ")}.</p>` : ""}
        ${short ? `<p class="note">Not all the plants you asked for fit, so some crops got fewer than you asked for.</p>` : ""}
        ${gaps > 0 ? `<p class="note">${gaps === 1 ? "1 square is" : num(gaps) + " squares are"} spare ground, shown as grass${plan.single ? ". More kinds of crop or bigger blocks fill more of the island" : ", to keep blocks apart"}.</p>` : ""}
        <figure class="island"><canvas id="map" role="img" aria-label="Top-down map of the island. The list below gives the number of each crop."></canvas>
          <figcaption class="note" id="under">${num(r.plants)} plants on ${map.size} × ${map.size} squares. The grey block is the teleport well. Tap the map to see what is where.</figcaption></figure>
        <ul class="key">${rows.map(x => `<li><i style="background:${x.crop.colour}"></i>${esc(x.crop.name)} ${num(x.plants)}</li>`).join("")}</ul>
        <h2>Seeds and earnings, one harvest</h2>
        <div class="scroll"><table><thead><tr><th>Crop</th><th>Plants</th><th>Grows in</th><th>Waterings</th><th>Seeds cost</th><th>Sells for</th><th>Profit</th><th>Per hour</th></tr></thead>
          <tbody>${rows.map(x => `<tr><th>${esc(x.crop.name)}</th><td>${num(x.plants)}</td><td>${HOURS(x.crop.min)}</td><td>${x.crop.water}</td><td>${num(x.seeds)}</td><td>${num(x.sales)}</td><td>${num(x.profit)}</td><td>${num(x.hour)}</td></tr>`).join("")}</tbody>
          <tfoot><tr><th>Total</th><td>${num(r.plants)}</td><td></td><td></td><td>${num(sum("seeds"))}</td><td>${num(sum("sales"))}</td><td>${num(sum("profit"))}</td><td>${num(sum("hour"))}</td></tr></tfoot></table></div>
        <p class="note">Star Coins. “Per hour” assumes you harvest and replant ${VISITS.find(v => v[0] === plan.visit)[1]}.</p>
        <h2>Energy for one round</h2>
        <div class="tools"><label>Dish you eat <input id="dish" list="dishes" value="${esc(plan.dish)}" placeholder="Start typing"></label>
          <datalist id="dishes">${[...ENERGY].map(([n, e]) => `<option value="${esc(n)}">${num(e)} energy</option>`).join("")}</datalist>
          ${numberBox("energy", "or energy per dish", 1, 100000, plan.dish ? String(ENERGY.get(plan.dish)) : "number")}</div>
        <div class="scroll"><table><thead><tr><th>Job</th>${r.patches.map(p => `<th>Watering ${p.name}</th>`).join("")}</tr></thead>
          <tbody>${jobs.map(([name, f]) => `<tr><th>${name}</th>${r.patches.map(p => `<td>${num(f(p))} energy<small>${dishes(f(p))}</small></td>`).join("")}</tr>`).join("")}</tbody></table></div>
        <p class="note">${r.patches.map(p => `${num(p.times)} waterings at ${p.name}`).join(", ")}. Harvesting costs no energy. Holes stay dug after a harvest, so “All of the above” leaves digging out. Dig again only if you leave the farm so long that the holes fill in. Dish counts are rounded up.</p>`;
    }

    function draw() {
      const canvas = main.querySelector("#map");
      if (!canvas) return;
      const { chosen, map } = work(plan, areas, gardener.bonus), s = 6, ctx = canvas.getContext("2d");
      canvas.width = canvas.height = map.size * s;
      const fill = { "-1": "#b7cfa0", "-2": "#8d8d99", "-3": "#e6dac0" }, n = map.size;
      map.grid.forEach((v, i) => {
        const x = i % n * s, y = Math.floor(i / n) * s;
        ctx.fillStyle = v < 0 ? fill[v] : chosen[v].crop.colour;
        ctx.fillRect(x, y, s, s);
        if (v < 0) return;
        // A faint line between plants and a darker one where a block ends.
        ctx.fillStyle = "rgba(0,0,0,.08)"; ctx.fillRect(x + s - 1, y, 1, s); ctx.fillRect(x, y + s - 1, s, 1);
        ctx.fillStyle = "rgba(0,0,0,.55)";
        if (i % n === 0 || map.grid[i - 1] !== v) ctx.fillRect(x, y, 1, s);
        if (i % n === n - 1 || map.grid[i + 1] !== v) ctx.fillRect(x + s - 1, y, 1, s);
        if (map.grid[i - n] !== v) ctx.fillRect(x, y, s, 1);
        if (map.grid[i + n] !== v) ctx.fillRect(x, y + s - 1, s, 1);
      });
      canvas.onclick = e => {
        const box = canvas.getBoundingClientRect();
        const x = Math.min(map.size - 1, Math.floor((e.clientX - box.left) / box.width * map.size)), y = Math.min(map.size - 1, Math.floor((e.clientY - box.top) / box.height * map.size));
        const v = map.grid[y * map.size + x];
        main.querySelector("#under").textContent = `Column ${x + 1}, row ${y + 1}: ${v >= 0 ? chosen[v].crop.name : v === -2 ? "teleport well" : v === -3 ? "path" : "grass"}.`;
      };
    }

    const saved = () => {
      const names = Object.keys(farm.plans);
      return `<h2>Saved plans</h2><div class="tools"><label>Name <input id="planname" maxlength="60" placeholder="My farm"></label><button type="button" id="saveplan">Save this plan</button></div>
        ${names.length ? `<ul class="picks">${names.map(n => `<li><b>${esc(n)}</b><button type="button" data-load="${esc(n)}">Open</button> <button type="button" data-delete="${esc(n)}">Delete</button></li>`).join("")}</ul>` : `<p class="note">Nothing saved yet.</p>`}`;
    };

    function show() {
      const open = main.querySelector("#island")?.open;
      const focused = document.activeElement, key = focused && (focused.dataset.plan || focused.id);
      const y = window.scrollY;
      main.innerHTML = `<div id="farm"><h1>Farm planner</h1><p class="lead">Plan a farm on a floating island.</p>${settings()}${results()}${saved()}</div>`;
      if (open) main.querySelector("#island").open = true;
      draw();
      window.scrollTo(0, y);
      if (key) main.querySelector(`[data-plan="${key}"], #${key}`)?.focus({ preventScroll: true });
    }
    const redraw = () => { save(); show(); };

    // One listener for the page, replaced on every visit so they don't pile up.
    main.onchange = e => {
      const t = e.target, key = t.dataset.plan;
      if (key) {
        const value = t.type === "checkbox" ? t.checked : ["visit", "path", "square"].includes(key) ? +t.value : t.value;
        Object.assign(plan, cleanPlan(Object.assign({}, plan, { [key]: value })));
      } else if (t.dataset.pick) plan.picks[+t.dataset.pick].n = int(t.value, 0, ISLAND * ISLAND, 0);
      else if (t.id === "addcrop" && BY.has(t.value)) plan.picks.push({ crop: t.value, n: 0 });
      else if (t.id === "dish") {
        const found = [...ENERGY.keys()].find(n => n.toLowerCase() === t.value.trim().toLowerCase());
        if (!found && t.value.trim()) env.say("No dish by that name. Pick one from the list, or type its energy.");
        plan.dish = found || ""; plan.energy = 0;
      } else return;
      redraw();
    };
    main.onclick = e => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.drop) { plan.picks.splice(+b.dataset.drop, 1); redraw(); }
      else if (b.id === "saveplan") {
        const name = main.querySelector("#planname").value.trim() || "Plan " + (Object.keys(farm.plans).length + 1);
        farm.plans[name] = cleanPlan(plan); redraw(); env.say(`Saved “${name}”.`);
      } else if (b.dataset.load) { Object.assign(plan, cleanPlan(farm.plans[b.dataset.load])); redraw(); window.scrollTo(0, 0); }
      else if (b.dataset.delete) {
        const name = b.dataset.delete, old = farm.plans[name];
        delete farm.plans[name]; redraw();
        env.say(`Deleted “${name}”.`, () => { farm.plans[name] = old; redraw(); });
      }
    };
    show();
  };
})();
