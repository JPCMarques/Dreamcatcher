// The Scramblecoin tab: setups from the figurines you've ticked, then everyone you can play, by level.
(function () {
  const DC = window.DC;
  const rows = text => text.trim().split("\n").map(l => l.split("|"));
  const figures = new Map(rows(DC.scGame.figurines).map(([name, turn, entry, move, ability]) => [name, { name, turn: +turn, entry, move, ability }]));
  const opponents = rows(DC.scGame.opponents).map(([name, level, team]) => ({ name, level: +level, team: team.split(", "), id: "sc:" + DC.slug(name) }));
  let onlyMet = false;

  // The first five you own: the setup's own picks, then the best of the rest.
  const pick = (list, mine) => [...new Set(list.split("; ").concat(DC.scGame.rank.split("; ")))].filter(n => mine.has(n)).slice(0, 5);

  function page(main, o) {
    const { esc, icon, state, isDone, redraw } = o;
    const figurines = DC.findList("scramblecoin").items, mine = new Set(figurines.filter(isDone).map(i => i.name));
    const chars = DC.findList("characters").items, villager = new Map(chars.map(c => [c.name, c]));
    const face = name => icon(name === "Fairy Godmother" ? "The Fairy Godmother" : name);
    const line = f => `${f.move}. ${f.turn > 1 ? `From turn ${f.turn}. ` : ""}${f.entry === "Anywhere" ? "Enters anywhere" : "Enters from the " + f.entry.toLowerCase()}. ${f.ability}`;
    const playedToday = p => state.tasks[p.id] >= DC.lastReset("midnight", new Date());
    const shown = opponents.filter(p => { const c = villager.get(p.name); return (!c || state.areas.includes(c.area)) && (!onlyMet || (c && isDone(c))); });
    const tally = () => `${shown.filter(playedToday).length} of ${shown.length} played today`;

    const setups = mine.size < 5
      ? `<p class="empty">Tick at least five figurines you own in <a href="#/collect/scramblecoin">the Scramblecoin collection</a> to get setups. You have ${mine.size} ticked.</p>`
      : `<p class="note">Built from the ${mine.size} figurines ticked in <a href="#/collect/scramblecoin">your collection</a>. This is our own advice from how each one moves, not an official best team.</p>
        <ul class="cards teams">${DC.scGame.setups.map(([title, why, list]) => `<li><h3>${esc(title)}</h3><p class="note">${esc(why)}</p><ol>${pick(list, mine).map(n => `<li>${face(n)}<span><b>${esc(n)}</b><small>${esc(line(figures.get(n)))}</small></span></li>`).join("")}</ol></li>`).join("")}</ul>`;

    const opponent = p => `<li><label><input type="checkbox" data-task="${p.id}"${playedToday(p) ? " checked" : ""}>${icon(p.name)}<span><b>${esc(p.name)}</b><small>${esc(p.team.every(n => n === p.team[0]) ? "Five " + p.team[0] : p.team.join(", "))}</small></span></label></li>`;

    main.innerHTML = `<h1>Scramblecoin</h1><p class="lead">Team setups for you, and everyone you can play.</p>
      ${state.areas.includes("ei") ? "" : `<p class="note">Scramblecoin needs Eternity Isle, which is unticked in <a href="#/settings">Settings</a>.</p>`}
      <h2>Recommended setups</h2>${setups}
      <h2>Opponents</h2>
      <p class="note">Tick a villager once you've played them. Only your first game against each one each day earns ranking points, so ticks clear at midnight.</p>
      <div class="tools"><label class="check"><input type="checkbox" id="onlymet"${onlyMet ? " checked" : ""}> Only villagers ticked in my Characters list</label><span class="count" id="played" role="status">${tally()}</span></div>
      ${[1, 2, 3].map(level => { const list = shown.filter(p => p.level === level); return list.length ? `<h3>Level ${level}</h3><ul class="rows">${list.map(opponent).join("")}</ul>` : ""; }).join("")}
      ${shown.length ? "" : `<p class="empty">No villagers are ticked in your <a href="#/collect/characters">Characters list</a> yet.</p>`}
      <details><summary><h2>How a game works</h2></summary><ul class="prose">
        <li>The board is 8 by 8, with lakes, rocks and fences. You bring five figurines, go first, and each side gets five turns.</li>
        <li>Each turn you place or swap a figurine, then move all of yours. Silver coins are worth 1 point. Gold coins, on turns 4 and 5, are worth 3.</li>
        <li>Your first game of the day against a villager gives 3 ranking points for a win, 2 for a draw and 1 for a loss. An eager villager's bonus game gives double.</li>
        <li>Backing out while picking figurines isn't a forfeit, so you can leave a bad board there. Quitting mid-game is a forfeit.</li></ul></details>
      <details><summary><h2>All figurines</h2></summary><ul class="totals">${[...figures.values()].map(f => `<li>${face(f.name)}<span><b>${esc(f.name)}</b>${mine.has(f.name) ? ` <em class="tag">Owned</em>` : ""}<small>${esc(line(f))}</small></span></li>`).join("")}</ul></details>
      <p>Line-ups and moves are from the <a href="https://dreamlightvalleywiki.com/Scramblecoin">wiki's Scramblecoin page</a>.</p>`;
    main.onchange = e => {
      if (e.target.id === "onlymet") { onlyMet = e.target.checked; redraw(); document.getElementById("onlymet").focus(); }
      else if (e.target.dataset.task) document.getElementById("played").textContent = tally();
    };
  }

  DC.scramble = { page, opponents, figures };
})();
