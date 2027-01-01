// The Star Path planner: puts the duties still to claim into an order with few trips, so one action counts for several.
(function () {
  const DC = window.DC;
  // Places to be. Garden, kitchen and the like come first so that ties favor them over a trip.
  const STOPS = {
    garden: "Your garden", kitchen: "A cooking stove", bench: "A crafting station", restaurant: "Chez Remy or Tiana's Palace", boutique: "Daisy's boutique",
    plaza: "Plaza", meadow: "Peaceful Meadow", beach: "Dazzle Beach", valor: "Forest of Valor", glade: "Glade of Trust", plateau: "Sunlit Plateau", heights: "Frosted Heights", lands: "Forgotten Lands"
  };
  const BIOMES = ["plaza", "meadow", "beach", "valor", "glade", "plateau", "heights", "lands"], WATER = BIOMES.slice(1), STALLS = BIOMES.slice(1);
  const CROPS = [[/carrot/i, "Carrot", "Peaceful Meadow"], [/onion/i, "Onion", "Forest of Valor"], [/sugarcane/i, "Sugarcane", "Dazzle Beach"], [/coffee/i, "Coffee Bean", ""], [/cotton/i, "Cotton", ""], [/spinach/i, "Spinach", "Glade of Trust"]];
  const VILLAGERS = ["Merlin", "Mickey", "Donald", "Scrooge", "Lilo", "Daisy"];

  // What a duty takes: where it can be done (an empty list means anywhere), a hint, and the role that helps.
  function read(text) {
    const t = text.toLowerCase(), out = (stops, hint, role) => ({ stops, hint: hint || "", role });
    const villager = VILLAGERS.find(v => text.includes(v));
    if (/^(hang out|spend time)/.test(t)) return Object.assign(out([], "Keep them with you while you do the rest of this stop and the next ones."), { with: villager || "any villager" });
    if (/^cook/.test(t)) return out(["kitchen"]);
    if (/^craft/.test(t)) return out(["bench"]);
    if (/serve .*meal/.test(t)) return out(["restaurant"]);
    if (/boutique/.test(t)) return out(["boutique"]);
    if (/scrooge's (store|shop)/.test(t)) return out(["plaza"]);
    if (/goofy's stall|seeds in the/.test(t)) return out([/sunlit/.test(t) ? "plateau" : "lands"], "Goofy's Stall");
    if (/^sell/.test(t)) return out(STALLS, /gem/.test(t) ? "Sell at any Goofy's Stall. Keep the gems you mine for this." : /flower/.test(t) ? "Sell at any Goofy's Stall. Save the flowers you pick for this." : "Sell at any Goofy's Stall, ideally straight from the harvest.");
    if (/sunbirds/.test(t)) return out(["plateau"], "Feed them a flower in their colors. Feeding limits may spread this over days.");
    if (/raccoon/.test(t)) return out(["valor"], "Raccoons love Blueberry. Walk up only while they're on all fours.");
    if (/ravens/.test(t)) return out(["lands"], "Ravens love five-star meals. Cook them first.");
    if (/squid/.test(t)) return out(["glade", "lands"], "Blue ripples.", "Fishing");
    if (/shellfish/.test(t)) return out(["beach"], "Pick them up off the sand.", "Foraging");
    if (/seafood/.test(t)) return out(["beach"], "Fish the ripples for shrimp and other seafood.", "Fishing");
    if (/fish/.test(t) && /^catch/.test(t)) return out(/dazzle/.test(t) ? ["beach"] : /sunlit/.test(t) ? ["plateau"] : WATER, "", "Fishing");
    if (/red gems/.test(t)) return out(["meadow", "plaza"], "Garnet here. Ruby in the Vitalys Mine counts too.", "Mining");
    if (/blue gems/.test(t)) return out(["beach", "valor"], "Aquamarine here. Sapphire in the Vitalys Mine counts too.", "Mining");
    if (/oval gems/.test(t)) return out(["meadow", "beach", "valor", "glade", "plateau", "heights", "plaza"], "Garnet, Peridot, Aquamarine, Citrine and Tourmaline are oval.", "Mining");
    if (/^mine/.test(t)) return out(BIOMES, /shiny/.test(t) ? "Miracle Pickaxe Polish gives a gem on every swing." : "Any rock spot.", "Mining");
    if (/mushroom/.test(t)) return out(["glade"], "", "Foraging");
    if (/red flowers/.test(t)) return out(["meadow", "valor", "lands", "plateau", "heights", "plaza"], "Red flowers only.", "Foraging");
    if (/blue flowers/.test(t)) return out(["beach", "valor", "glade", "heights", "plaza"], "Blue flowers only.", "Foraging");
    if (/different fruits/.test(t)) return out(BIOMES, "Pick them from trees and bushes; each kind grows in its own area.", "Foraging");
    if (/^harvest/.test(t)) return out(["garden"], "Plant ahead and leave the crop in the ground until this duty shows up.", "Gardening");
    if (/^water/.test(t)) return out(["garden"], "Water what you've just planted.", "Gardening");
    if (/^dig/.test(t)) return out(["garden"], "Digging holes to plant in counts.", "Digging");
    if (/night thorns/.test(t)) return out([], "Clear them as you pass through each area.");
    if (/dreamsnap/.test(t)) return out([], "Tied to the weekly DreamSnaps challenge.");
    if (/memor/.test(t)) return out([], "Don't open saved memory pieces until this duty shows up.");
    if (/earn |gather .*dreamlight/.test(t)) return out([], "Builds up by itself as you do the rest.");
    return out([]);
  }

  // ---- What to cook ----
  const NUMBERS = { one: 1, two: 2, three: 3, four: 4, five: 5 };
  function cookTest(text) {
    const t = text.toLowerCase(), star = t.match(/(one|two|three|four|five)-star( or higher)?/);
    return m => (!star || (star[2] ? m.stars >= NUMBERS[star[1]] : m.stars === NUMBERS[star[1]]))
      && (!/dessert/.test(t) || m.group === "Dessert") && (!/appetizer/.test(t) || m.group === "Appetizer")
      && (!/pizza/.test(t) || /pizza/i.test(m.name)) && (!/seafood platter/.test(t) || m.name === "Seafood Platter")
      && (!/pumpkin or corn/.test(t) || /(^|, )(\d+ × )?(Pumpkin|Corn)(,|$)/.test(m.detail));
  }
  // As few recipes as possible that between them satisfy every cooking duty in hand, simplest first.
  function cookPlan(duties) {
    const meals = DC.findList("meals").items.filter(m => m.area === "dv" && !m.special && m.stars && m.detail !== "Recipe to be added");
    let left = duties.map(d => ({ d, fits: cookTest(d.text), times: +(d.text.match(/\d+/) || [1])[0] }));
    const out = [], size = m => m.detail.split(", ").length;
    while (left.length) {
      const score = m => left.filter(x => x.fits(m)).length;
      const best = meals.slice().sort((a, b) => score(b) - score(a) || size(a) - size(b) || a.stars - b.stars)[0];
      if (!best || !score(best)) break;
      const covered = left.filter(x => x.fits(best));
      out.push({ meal: best, times: Math.max(...covered.map(x => x.times)), count: covered.length });
      left = left.filter(x => !covered.includes(x));
    }
    return out;
  }

  // ---- The plan ----
  // Plays the Star Path forward: pick the place that serves the most duties on the board, claim them, take in the new ones,
  // and stay while any of those can be done there too. Only one villager can hang out at a time.
  function plan(boardAfter) {
    const claimed = new Set(), steps = [];
    let at = "";
    for (let guard = 0; guard < 400; guard++) {
      let board = boardAfter(claimed).map(d => Object.assign({}, d, read(d.text)));
      if (!board.length) break;
      const serves = s => board.filter(d => d.stops.includes(s));
      const single = s => serves(s).filter(d => d.stops.length === 1).length;
      const stop = Object.keys(STOPS).filter(s => serves(s).length).sort((a, b) => serves(b).length - serves(a).length || single(b) - single(a) || (b === at) - (a === at))[0] || "";
      const step = { stop, rounds: [], with: "" };
      for (let n = 0; n < 200; n++) {
        const round = board.filter(d => {
          if (d.stops.length && !d.stops.includes(stop)) return false;
          if (!d.with || d.with === "any villager") return true;
          if (!step.with) step.with = d.with;
          return step.with === d.with;
        });
        if (!round.length) break;
        round.forEach(d => claimed.add(d.id));
        step.rounds.push(round);
        board = boardAfter(claimed).map(d => Object.assign({}, d, read(d.text)));
        if (stop && !serves(stop).length) break;
        if (!stop && board.some(d => d.stops.length)) break;
      }
      if (!step.rounds.length) break;
      at = stop;
      // Two anywhere-only stretches in a row are one.
      const last = steps[steps.length - 1];
      if (last && !stop && !last.stop && last.with === step.with) last.rounds.push(...step.rounds); else steps.push(step);
    }
    return steps;
  }

  // Things worth doing before the duty shows up, from everything still unclaimed.
  function ahead(left) {
    const tips = [], crops = new Map();
    for (const d of left) {
      const crop = /^(harvest|sell)/i.test(d.text) && CROPS.find(c => c[0].test(d.text));
      if (!crop) continue;
      const n = +(d.text.match(/\d+/) || [0])[0], c = crops.get(crop[1]) || { n: 0, home: crop[2] };
      c.n += n; crops.set(crop[1], c);
    }
    if (crops.size) tips.push("Grow these and leave them in the ground until their duty shows up: " + [...crops].map(([name, c]) => `${c.n} ${name}${c.home ? ` (fastest in ${c.home})` : ""}`).join(", ") + ".");
    const has = re => left.some(d => re.test(d.text));
    if (has(/memor/i)) tips.push("Collect memory pieces, but don't open them until a memory duty is on your board.");
    if (has(/^cook/i)) tips.push("Stock up on ingredients. Cooking only counts while the duty is on your board, so hold them until then.");
    if (has(/^sell .*(gem|flower|fruit)/i)) tips.push("Keep spare gems, flowers and fruit for the selling duties.");
    if (has(/^craft/i)) tips.push("Bank wood, stone and Dreamlight for the crafting duties.");
    return tips;
  }

  // ---- The page ----
  const open = new Set();
  function page(main, api) {
    const { esc, event: e, now } = api;
    if (!e) { main.innerHTML = `<h1>Star Path planner</h1><p class="empty">No Star Path in this guide is running today. <a href="#/events">See events</a></p>`; return; }
    const all = api.duties(e), left = all.filter(d => !api.isDone(d));
    const steps = plan(claimed => api.board(e, now, d => !api.isDone(d) && !claimed.has(d.id)));
    const villager = name => name === "any villager" ? "" : name;
    const dutyRow = d => `<li><label><input type="checkbox" data-id="${esc(d.id)}"><span><b>${esc(d.text)}</b><small>${[d.routine ? `Week ${d.routine} routine` : "", `${esc(d.tokens)} tokens`, esc(d.hint)].filter(Boolean).join(" · ")}</small></span></label></li>`;
    const title = s => s.stop ? STOPS[s.stop] : "Anywhere";
    const company = s => {
      if (s.with) return "Take " + s.with;
      const role = s.rounds.flat().map(d => d.role).find(Boolean), who = role && api.bestFor(role);
      return who ? `Take ${who} (${role})` : "";
    };
    const body = s => {
      const cooking = s.rounds.flat().filter(d => /^cook/i.test(d.text)), recipes = cooking.length ? cookPlan(cooking) : [];
      return `${recipes.length ? `<p class="note"><b>Cook:</b> ${recipes.map(r => `${r.times} × ${esc(r.meal.name)} (${esc(r.meal.detail)})${r.count > 1 ? `, which counts for ${r.count} duties` : ""}`).join("; ")}.</p>` : ""}
        ${s.rounds.map((r, n) => `${n ? `<p class="note">Claim those, and these join your board. Do them before you leave:</p>` : ""}<ul class="rows compact">${r.map(dutyRow).join("")}</ul>`).join("")}`;
    };
    const head = (s, n) => {
      const many = s.rounds.flat().length, who = company(s);
      return `<h2>${n + 1}. ${esc(title(s))}</h2> <span class="count">${many} dut${many === 1 ? "y" : "ies"}${who ? " · " + esc(who) : ""}</span>`;
    };
    const tips = ahead(left);
    const missing = [...new Set(left.map(d => villager(read(d.text).with || "")).filter(Boolean))].filter(n => !api.met(n));
    main.innerHTML = `<h1>Star Path planner</h1><p class="lead">${esc(e.title)}: ${all.length - left.length} of ${all.length} duties claimed.</p>
      <p class="note">Follow the stops in order and tick each duty once you've claimed it; the plan updates itself. It assumes duties join your board in the list's order, and counts effort as trips and actions, not time spent waiting for crops. Routine duties not yet released aren't included. To untick one, use the <a href="#/events/${e.id}">full duty list</a>.</p>
      <p><label class="check"><input type="checkbox" id="planpremium"${api.premium ? " checked" : ""}> I have the Premium Star Path</label></p>
      ${missing.length ? `<p class="note">Some duties need ${esc(new Intl.ListFormat("en").format(missing))}, who you haven't ticked in <a href="#/collect/characters">Characters</a>.</p>` : ""}
      ${tips.length ? `<details id="ahead"${open.has("ahead") ? " open" : ""}><summary><h2>Get ready ahead</h2></summary><ul class="prose">${tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></details>` : ""}
      ${steps.map((s, n) => n ? `<details class="nest" id="step${n}"${open.has("step" + n) ? " open" : ""}><summary>${head(s, n)}</summary>${body(s)}</details>` : `<section>${head(s, n)}${body(s)}</section>`).join("") || `<p class="empty">Nothing left on this Star Path.</p>`}`;
    main.querySelectorAll("details").forEach(d => { d.ontoggle = () => open[d.open ? "add" : "delete"](d.id); });
    document.getElementById("planpremium").onchange = ev => { api.setPremium(ev.target.checked); page(main, Object.assign(api, { premium: ev.target.checked })); document.getElementById("planpremium").focus(); };
    main.ondone = id => {
      const y = window.scrollY;
      page(main, api); window.scrollTo(0, y);
      document.getElementById("planpremium").focus({ preventScroll: true });
      api.claimed(all.find(d => d.id === id), () => page(main, api));
    };
  }

  DC.planner = { page, plan, read, cookPlan };
})();
