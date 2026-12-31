// Reads photos of the game's Collection menu on the visitor's own device. Nothing is uploaded.
// Slots are light boxes on a dark blue page. A collected slot has a caption brighter than its picture's background; a missing one is the other way round.
(function () {
  const DC = window.DC, VENDOR = "vendor/tesseract/";
  const canvas = (w, h) => Object.assign(document.createElement("canvas"), { width: Math.max(1, Math.round(w)), height: Math.max(1, Math.round(h)) });
  const pen = c => c.getContext("2d", { willReadFrequently: true });
  const median = list => { const s = list.slice().sort((a, b) => a - b); return s.length ? s[s.length >> 1] : 0; };
  const SIZE = 1400; // the longest side of the copy used to look for slots

  // ---- Finding the slots ----
  // Green compared with blue is high on slots and low on the page, however bright the photo is.
  function boxes(px, W, H, cut) {
    const on = new Uint8Array(W * H);
    for (let i = 0, p = 0; i < on.length; i++, p += 4) on[i] = px[p + 2] > 45 && px[p + 1] > cut * px[p + 2] ? 1 : 0;
    const seen = new Uint8Array(W * H), stack = new Int32Array(W * H), found = [];
    for (let start = 0; start < on.length; start++) {
      if (!on[start] || seen[start]) continue;
      let top = 0, n = 0;
      stack[top++] = start; seen[start] = 1;
      const cols = new Map(), rows = new Map();
      while (top) {
        const i = stack[--top], x = i % W, y = (i / W) | 0;
        n++; cols.set(x, (cols.get(x) || 0) + 1); rows.set(y, (rows.get(y) || 0) + 1);
        if (x && on[i - 1] && !seen[i - 1]) { seen[i - 1] = 1; stack[top++] = i - 1; }
        if (x < W - 1 && on[i + 1] && !seen[i + 1]) { seen[i + 1] = 1; stack[top++] = i + 1; }
        if (y && on[i - W] && !seen[i - W]) { seen[i - W] = 1; stack[top++] = i - W; }
        if (y < H - 1 && on[i + W] && !seen[i + W]) { seen[i + W] = 1; stack[top++] = i + W; }
      }
      if (n < 600) continue;
      // Ignore thin bits sticking out, such as the marker under a slot or the friendship star.
      const span = (m, need) => { const k = [...m.keys()].filter(v => m.get(v) >= need); return k.length ? [Math.min(...k), Math.max(...k) + 1] : [0, 0]; };
      const [x0, x1] = span(cols, rows.size * 0.3), [y0, y1] = span(rows, cols.size * 0.3);
      if (n > 0.45 * (x1 - x0) * (y1 - y0)) found.push({ x: x0, y: y0, w: x1 - x0, h: y1 - y0 });
    }
    return found;
  }
  // Keeps the boxes shaped and sized like slots. Slots are taller than wide, or wider than tall in a sideways photo.
  function pickSlots(found) {
    let best = { slots: [], side: false };
    for (const side of [false, true]) {
      const like = found.map(b => ({ ...b, a: side ? b.h : b.w, b: side ? b.w : b.h })).filter(b => b.b / b.a > 1.15 && b.b / b.a < 1.6);
      for (const s of like) {
        const slots = like.filter(b => Math.abs(b.a / s.a - 1) < 0.16 && Math.abs(b.b / s.b - 1) < 0.16);
        if (slots.length > best.slots.length) best = { slots, side };
      }
    }
    return best;
  }
  // How far the photo leans, from slots next to each other.
  function lean(slots, side) {
    const angles = [];
    for (const s of slots) for (const t of slots) {
      const dx = side ? t.y - s.y + (t.h - s.h) / 2 : t.x - s.x + (t.w - s.w) / 2, dy = side ? s.x - t.x + (s.w - t.w) / 2 : t.y - s.y + (t.h - s.h) / 2;
      if (dx > 0.8 * s.a && dx < 1.5 * s.a && Math.abs(dy) < 0.35 * s.a) angles.push(Math.atan2(dy, dx));
    }
    return angles.length ? median(angles) : 0;
  }
  function findSlots(image) {
    const k = SIZE / Math.max(image.width, image.height), c = canvas(image.width * k, image.height * k), g = pen(c);
    g.drawImage(image, 0, 0, c.width, c.height);
    const px = g.getImageData(0, 0, c.width, c.height).data;
    let best = { slots: [], side: false };
    for (const cut of [0.42, 0.47, 0.52, 0.37]) {
      const got = pickSlots(boxes(px, c.width, c.height, cut));
      if (got.slots.length > best.slots.length) best = got;
    }
    return { ...best, scale: k, tilt: lean(best.slots, best.side) };
  }
  // One slot cut out of the full photo and turned upright. `turn` is in quarter turns.
  function cutOut(image, slot, scale, turn, tilt, width) {
    const w = slot.a / scale, h = slot.b / scale, k = width / w, c = canvas(width, h * k), g = pen(c);
    g.imageSmoothingQuality = "high";
    g.translate(c.width / 2, c.height / 2); g.scale(k, k); g.rotate(turn * Math.PI / 2 - tilt);
    g.translate(-(slot.x + slot.w / 2) / scale, -(slot.y + slot.h / 2) / scale);
    g.drawImage(image, 0, 0);
    return c;
  }

  // ---- Reading one slot ----
  function levels(c, x, y, w, h) {
    const d = pen(c).getImageData(Math.round(c.width * x), Math.round(c.height * y), Math.max(1, Math.round(c.width * w)), Math.max(1, Math.round(c.height * h))).data, out = [];
    for (let p = 0; p < d.length; p += 4) out.push((d[p] + d[p + 1] + d[p + 2]) / 3);
    return out.sort((a, b) => a - b);
  }
  const at = (sorted, q) => sorted[Math.floor((sorted.length - 1) * q)];
  // Above 1 is collected, below 1 is missing.
  const shade = c => at(levels(c, 0.06, 0.78, 0.88, 0.17), 0.7) / at(levels(c, 0.05, 0.6, 0.05, 0.1).concat(levels(c, 0.9, 0.6, 0.05, 0.1), levels(c, 0.05, 0.25, 0.05, 0.3), levels(c, 0.9, 0.25, 0.05, 0.3)).sort((a, b) => a - b), 0.6);
  // The caption in grey with its contrast stretched and a plain margin, which the reader copes with best.
  function caption(c) {
    const y = Math.round(c.height * 0.765), h = Math.round(c.height * 0.2), x = Math.round(c.width * 0.03), w = c.width - 2 * x, m = 24;
    const src = pen(c).getImageData(x, y, w, h), d = src.data, grey = [];
    for (let p = 0; p < d.length; p += 4) grey.push(0.3 * d[p] + 0.6 * d[p + 1] + 0.1 * d[p + 2]);
    const s = grey.slice().sort((a, b) => a - b), lo = at(s, 0.01), hi = Math.max(lo + 1, at(s, 0.75));
    grey.forEach((v, i) => { d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = Math.max(0, Math.min(255, (v - lo) / (hi - lo) * 255)); });
    const out = canvas(w + 2 * m, h + 2 * m), g = pen(out);
    g.fillStyle = "#fff"; g.fillRect(0, 0, out.width, out.height); g.putImageData(src, m, m);
    return out;
  }
  const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
  function distance(a, b) {
    let prev = Array.from({ length: b.length + 1 }, (x, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const row = [i];
      for (let j = 1; j <= b.length; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = row;
    }
    return prev[b.length];
  }
  // The closest names on the list, best first. 0 is an exact match and 1 has nothing in common.
  function match(text, items) {
    const t = plain(text);
    return items.map(item => {
      const names = [item.name].concat(/ Snippet$/.test(item.icon || "") ? item.icon : []).map(plain);
      return { item, off: Math.min(...names.map(n => distance(t, n) / Math.max(t.length, n.length, 1))) };
    }).sort((a, b) => a.off - b.off).slice(0, 6);
  }
  // Sure only when the name is close and nothing else on the list is nearly as close.
  const isSure = m => m.length > 0 && m[0].off <= 0.22 && (m.length < 2 || m[1].off - m[0].off >= (m[0].off === 0 ? 0.01 : 0.12));

  let reader;
  function getReader() {
    if (!reader) {
      reader = (async () => {
        if (!window.Tesseract) await new Promise((ok, no) => { const s = document.createElement("script"); s.src = VENDOR + "tesseract.min.js"; s.onload = ok; s.onerror = () => { s.remove(); no(new Error("reader")); }; document.head.append(s); });
        const base = new URL(VENDOR, document.baseURI).href.replace(/\/$/, "");
        const w = await window.Tesseract.createWorker("eng", 1, { workerPath: base + "/worker.min.js", corePath: base, langPath: base, workerBlobURL: false });
        await w.setParameters({ tessedit_pageseg_mode: "6" });
        return w;
      })();
      reader.catch(() => { reader = null; });
    }
    return reader;
  }

  // Returns every whole slot in the photo: { collected, text, matches, sure, crop }.
  async function readPhoto(image, items, onSlot) {
    const found = findSlots(image);
    if (!found.slots.length) return [];
    const w = await getReader(), read = async c => (await w.recognize(caption(c))).data.text.trim().replace(/\s+/g, " ");
    // The photo can be either way up, so read a few captions both ways and keep the way that gives real names.
    const turns = found.side ? [1, 3] : [0, 2];
    const card = (s, t) => cutOut(image, s, found.scale, t === 3 ? -1 : t, found.tilt, 420);
    let turn = turns[0], best = Infinity;
    for (const t of turns) {
      const trial = found.slots.map(s => card(s, t)).filter((c, i) => i % Math.ceil(found.slots.length / 6) === 0);
      let off = 0;
      for (const c of trial) { const m = match(await read(c), items); off += m.length ? m[0].off : 1; }
      if (off < best) { best = off; turn = t; }
    }
    // Left to right, top to bottom, as seen on the screen.
    const upright = s => { const x = s.x + s.w / 2, y = s.y + s.h / 2, a = turn * Math.PI / 2 - found.tilt; return { x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a) }; };
    const placed = found.slots.map(s => ({ s, ...upright(s) })).sort((p, q) => p.y - q.y);
    let line = 0, last = placed[0].y;
    for (const p of placed) { if (p.y - last > p.s.b * 0.5) line++; last = p.y; p.line = line; }
    placed.sort((p, q) => p.line - q.line || p.x - q.x);
    const out = [];
    for (const { s } of placed) {
      const crop = card(s, turn), ratio = shade(crop), slot = { collected: ratio > 1, ratio, crop, text: "", matches: [], sure: false };
      if (slot.collected) { slot.text = await read(crop); slot.matches = match(slot.text, items); slot.sure = isSure(slot.matches) && ratio > 1.04; }
      out.push(slot);
      if (onSlot) onSlot(out.length, placed.length);
    }
    return out;
  }

  // ---- The page ----
  DC.scan = { has: list => list.id !== "tales" }; // Lorekeeper Tales are laid out as pictures without slots
  // `app` is what app.js lends: esc, isDone(item), tick(items) and the saved-progress messages.
  DC.scan.page = function (main, list, app) {
    const { esc } = app, items = [...new Map(list.items.map(i => [i.id, i])).values()], byId = new Map(items.map(i => [i.id, i]));
    let slots = [], problems = [], missing = 0, busy = false;
    main.innerHTML = `<a class="back" href="#/collect/${list.id}">${esc(list.title)}</a><h1>Scan ${esc(list.title)} from a photo</h1>
      <p class="lead">Take a picture of this category in the game's Collection menu, and the slots you've collected get ticked here.</p>
      <ul class="prose"><li>Open ${esc(list.title)} in the game${list.groups.length > 1 ? " and open a group, so you see its slots" : ""}.</li><li>Hold still and get the whole screen in view. The names under the slots must be sharp.</li><li>Scroll and take another picture for the rest. Slots cut off at the edge are skipped.</li></ul>
      <p class="buttons"><label class="button shoot">Take a photo<input type="file" id="shoot" accept="image/*" capture="environment"></label> <label class="button">Choose photos<input type="file" id="pick" accept="image/*" multiple></label></p>
      <p class="note">Photos are read on this device and never uploaded. The first scan downloads about 6 MB.</p>
      <p id="scanning" role="status"></p><div id="slots"></div>`;
    const status = main.querySelector("#scanning"), out = main.querySelector("#slots"), here = () => status.isConnected;

    // One line per item. A sharp reading beats a doubtful one, and a doubtful guess never repeats a name that is already taken.
    function tidy(all) {
      const taken = new Set(), sure = [], unsure = [];
      for (const s of all) if (s.sure) { const id = s.matches[0].item.id; if (!taken.has(id)) { taken.add(id); sure.push({ ...s, id, on: s.on !== false }); } }
      for (const s of all) if (!s.sure) {
        // The same doubtful slot seen again in an overlapping photo.
        if (s.id === undefined && s.matches[0].off < 0.5 && unsure.some(u => u.photo !== s.photo && u.matches[0].item === s.matches[0].item)) continue;
        if (s.id && !taken.has(s.id)) { if (s.on) taken.add(s.id); unsure.push(s); continue; }
        const free = s.matches.filter(m => !taken.has(m.item.id) && m.off < 0.75);
        unsure.push({ ...s, id: free.length ? free[0].item.id : "", on: false });
      }
      return sure.concat(unsure);
    }
    const picked = () => [...new Set(slots.filter(s => s.on && s.id && !app.isDone(byId.get(s.id))).map(s => s.id))].map(id => byId.get(id));
    const label = () => { const b = main.querySelector("#tick"), n = picked().length; if (b) { b.textContent = n ? `Tick ${n} item${n === 1 ? "" : "s"}` : "Nothing to tick"; b.disabled = !n || busy; } };
    const names = items.map(i => i.name).sort((a, b) => a.localeCompare(b));
    function draw() {
      const fresh = slots.map((s, k) => [s, k]).filter(([s]) => !(s.sure && app.isDone(byId.get(s.id)))), known = slots.length - fresh.length;
      const sure = fresh.filter(([s]) => s.sure), unsure = fresh.filter(([s]) => !s.sure);
      const facts = [known && `${known} already ticked`, missing && `${missing} faded slot${missing === 1 ? "" : "s"} left as ${missing === 1 ? "it is" : "they are"}`].filter(Boolean);
      out.innerHTML = `${problems.map(p => `<p class="empty">${esc(p)}</p>`).join("")}${slots.length || missing ? `<h2>Check what we found</h2>${facts.length ? `<p class="note">${facts.join(". ")}.</p>` : ""}` : ""}
        ${sure.length ? `<ul class="rows slots">${sure.map(([s, k]) => `<li><label><input type="checkbox" data-k="${k}"${s.on ? " checked" : ""}><img src="${s.url}" alt=""><span><b>${esc(byId.get(s.id).name)}</b></span></label></li>`).join("")}</ul>` : ""}
        ${unsure.length ? `<h3>Not sure about ${unsure.length === 1 ? "this one" : "these " + unsure.length}</h3><p class="note">Compare the picture with our guess. Tick it if it's right, or type the right name.</p>
        <ul class="rows slots">${unsure.map(([s, k]) => `<li class="unsure"><input type="checkbox" data-k="${k}" aria-label="Tick this one"${s.on ? " checked" : ""}${s.id ? "" : " disabled"}><img src="${s.url}" alt="Slot from your photo"><input type="text" list="allnames" data-name="${k}" aria-label="Name of this item" placeholder="Type its name" value="${s.id ? esc(byId.get(s.id).name) : ""}" autocomplete="off"></li>`).join("")}</ul><datalist id="allnames">${names.map(n => `<option value="${esc(n)}">`).join("")}</datalist>` : ""}
        ${fresh.length ? `<p class="buttons savebar"><button type="button" id="tick"></button></p>` : slots.length ? `<p>Everything collected in ${problems.length ? "the readable photos" : "your photos"} is already ticked.</p>` : ""}`;
      label();
      const b = main.querySelector("#tick");
      if (b) b.onclick = () => { const list = picked(); slots = slots.filter(s => !s.on); app.tick(list, () => { if (here()) draw(); }); draw(); };
    }
    out.onchange = e => {
      e.stopPropagation();
      const { k, name } = e.target.dataset;
      if (k !== undefined) { slots[k].on = e.target.checked; label(); }
      if (name !== undefined) {
        const s = slots[name], hit = items.find(i => plain(i.name) === plain(e.target.value)), box = out.querySelector(`[data-k="${name}"]`);
        s.id = hit ? hit.id : ""; s.on = !!hit;
        box.checked = s.on; box.disabled = !hit;
        e.target.setCustomValidity(hit || !e.target.value ? "" : "Not on this list");
        label();
      }
    };

    async function scan(files) {
      if (busy || !files.length) return;
      busy = true; problems = []; missing = 0; label();
      main.querySelectorAll(".button input").forEach(i => { i.disabled = true; });
      for (const [n, file] of files.entries()) {
        const which = files.length > 1 ? `photo ${n + 1} of ${files.length}` : "your photo";
        status.textContent = `Reading ${which}. The first one takes longer.`;
        let image;
        try { image = await createImageBitmap(file); } catch (e) { problems.push(`We couldn't open ${file.name}. Try a JPG or PNG.`); continue; }
        try {
          const all = await readPhoto(image, items, (i, of) => { if (here()) status.textContent = `Reading ${which}: slot ${i} of ${of}`; });
          const got = all.filter(s => s.collected), legible = got.some(s => s.matches.length && s.matches[0].off < 0.45);
          if (!all.length || (got.length && !legible)) problems.push(`We couldn't read any ${list.title} slots in ${files.length > 1 ? "photo " + (n + 1) : "that photo"}. Check that the slots and their names are in view and sharp, and that the game shows ${list.title}.`);
          else {
            missing += all.length - got.length;
            // Keep a small picture of each slot instead of the big one.
            slots = tidy(slots.concat(got.map(s => { const c = canvas(120, 120 * s.crop.height / s.crop.width); pen(c).drawImage(s.crop, 0, 0, c.width, c.height); return { photo: file, sure: s.sure, matches: s.matches, url: c.toDataURL("image/jpeg", 0.8) }; })));
          }
        } catch (e) { problems.push("The text reader didn't load. Check your connection and try again."); image.close(); break; }
        image.close();
        if (!here()) return;
      }
      busy = false;
      if (!here()) return;
      status.textContent = "";
      main.querySelectorAll(".button input").forEach(i => { i.disabled = false; i.value = ""; });
      draw();
      out.scrollIntoView({ block: "start" });
    }
    main.querySelectorAll("#shoot,#pick").forEach(i => { i.onchange = e => { e.stopPropagation(); scan([...e.target.files]); }; });
  };
  Object.assign(DC.scan, { findSlots, readPhoto });
})();
