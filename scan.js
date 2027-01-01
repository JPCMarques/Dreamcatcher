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
  function pickSlots(found, shape) {
    let best = { slots: [], side: false };
    for (const side of [false, true]) {
      const like = found.map(b => ({ ...b, a: side ? b.h : b.w, b: side ? b.w : b.h })).filter(b => b.b / b.a > shape[0] && b.b / b.a < shape[1]);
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
  // Slots that touch a neighbour or the page's frame are missed above. Look for them one step along the grid from those found.
  function fillGrid(slots, side, tilt, px, W, H, cut) {
    if (slots.length < 2) return slots;
    const mid = s => ({ x: s.x + s.w / 2, y: s.y + s.h / 2 }), w = median(slots.map(s => s.w)), h = median(slots.map(s => s.h)), a = side ? h : w, b = side ? w : h;
    // Along a row and down a column, in photo directions.
    const u = side ? { x: -Math.sin(tilt), y: Math.cos(tilt) } : { x: Math.cos(tilt), y: Math.sin(tilt) }, v = side ? { x: -Math.cos(tilt), y: -Math.sin(tilt) } : { x: -Math.sin(tilt), y: Math.cos(tilt) };
    const steps = { u: [], v: [] };
    for (const s of slots) for (const t of slots) {
      const dx = mid(t).x - mid(s).x, dy = mid(t).y - mid(s).y, du = dx * u.x + dy * u.y, dv = Math.abs(dx * v.x + dy * v.y);
      for (const n of [1, 2, 3]) {
        if (du / n > 1.03 * a && du / n < 1.3 * a && dv < 0.2 * b) steps.u.push(du / n);
        if (dv / n > 1.03 * b && dv / n < 1.3 * b && Math.abs(du) < 0.2 * a) steps.v.push(dv / n);
      }
    }
    // The gap between rows is about 1.2 times the gap between columns in the game.
    const pu = steps.u.length ? median(steps.u) : 1.13 * a, pv = steps.v.length ? median(steps.v) : b + 1.35 * (pu - a);
    const lit = (x, y) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return -1; const p = (y * W + x) * 4; return px[p + 2] > 45 && px[p + 1] > cut * px[p + 2] ? 1 : 0; };
    // How well a slot fits at a spot: its rim is light, and just outside its left and right sides is dark.
    const fit = (cx, cy, sa, sb) => {
      let inside = 0, outside = 0, n = 0;
      for (let k = -9; k <= 9; k++) {
        const t = k / 20, spot = (i, j) => lit(cx + u.x * i * sa + v.x * j * sb, cy + u.y * i * sa + v.y * j * sb), g = (pu - a) / 2 / sa;
        for (const [i, j] of [[-0.46, t], [0.46, t], [t, -0.46], [t, 0.46]]) { const l = spot(i, j); if (l < 0) return -1; inside += l; n++; }
        for (const i of [-0.5 - g, 0.5 + g]) outside += spot(i, t) === 1 ? 1 : 0;
        for (const j of [-0.5 - (pv - b) / 2 / sb, 0.5 + (pv - b) / 2 / sb]) outside += spot(t, j) === 1 ? 1 : 0;
      }
      return inside / n - outside / n;
    };
    const all = slots.slice(), near = (x, y) => all.some(s => Math.hypot(mid(s).x - x, mid(s).y - y) < 0.5 * a);
    for (let q = 0; q < all.length && all.length < 80; q++) {
      const s = all[q], c = mid(s);
      for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const x = c.x + u.x * i * pu + v.x * j * pv, y = c.y + u.y * i * pu + v.y * j * pv;
        if (near(x, y)) continue;
        let best = { f: 0 };
        const r = Math.ceil(0.09 * a);
        for (let dx = -r; dx <= r; dx += 2) for (let dy = -r; dy <= r; dy += 2) { const f = fit(x + dx, y + dy, s.a, s.b) - 0.002 * Math.hypot(dx, dy); if (f > best.f) best = { f, x: x + dx, y: y + dy }; }
        if (best.f > 0.62 && !near(best.x, best.y)) all.push({ x: best.x - s.w / 2, y: best.y - s.h / 2, w: s.w, h: s.h, a: s.a, b: s.b });
      }
    }
    return all;
  }
  function findSlots(image, shape = [1.15, 1.6]) {
    const k = SIZE / Math.max(image.width, image.height), c = canvas(image.width * k, image.height * k), g = pen(c);
    g.imageSmoothingQuality = "high";
    g.drawImage(image, 0, 0, c.width, c.height);
    const px = g.getImageData(0, 0, c.width, c.height).data;
    let best = { slots: [], side: false, cut: 0.42 };
    for (const cut of [0.42, 0.47, 0.52, 0.57, 0.37]) {
      const got = pickSlots(boxes(px, c.width, c.height, cut), shape);
      if (got.slots.length > best.slots.length) best = { ...got, cut };
    }
    const tilt = lean(best.slots, best.side);
    return { side: best.side, cut: best.cut, seeds: best.slots.length, slots: fillGrid(best.slots, best.side, tilt, px, c.width, c.height, best.cut), scale: k, tilt };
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
  const tone = (c, x, y, w, h) => { const d = pen(c).getImageData(Math.round(c.width * x), Math.round(c.height * y), Math.round(c.width * w), Math.round(c.height * h)).data, sum = [0, 0, 0]; for (let p = 0; p < d.length; p++) if (p % 4 < 3) sum[p % 4] += d[p]; return { r: sum[0], b: sum[2], light: sum[0] + sum[1] + sum[2], n: d.length / 4 }; };
  // Compares the caption with the picture's background. About 1.15 and up is collected, about 0.8 is missing.
  // The background is taken from the darker spots around the picture's rim, since some pictures show a white figure. Null means too little of the slot is in view.
  function shade(c, rowCovered) {
    const text = at(levels(c, 0.06, 0.78, 0.88, 0.17), 0.7);
    const rim = [[0.05, 0.05], [0.9, 0.05], [0.05, 0.28], [0.9, 0.28], [0.05, 0.52], [0.9, 0.52]].map(([x, y]) => at(levels(c, x, y, 0.05, 0.12), 0.5));
    // The game's top bar, dark or gold, over both upper sides. The highlighted slot is yellow all over, so its caption is too.
    const cap = tone(c, 0.05, 0.8, 0.9, 0.12), yellow = cap.b < 0.95 * cap.r;
    const covered = rowCovered || [0.05, 0.9].every(x => { const t = tone(c, x, 0.2, 0.05, 0.07); return t.light / 3 < 0.5 * text * t.n || (!yellow && t.b < 0.6 * t.r); });
    // A slot half under that bar is judged by the strip of picture just above its caption, if that is in view.
    const ratio = text / (covered ? Math.min(...[0.05, 0.9].map(x => at(levels(c, x, 0.6, 0.05, 0.08), 0.5))) : rim.sort((a, b) => a - b)[1]);
    return ratio < 0.6 || (covered && ratio > 1.7) ? null : { ratio, yellow, covered };
  }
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
  // Never sure when two items share a name in the game, listed here as "Small Table" and "Small Table (2)".
  // Sure only when the name is close and nothing else on the list is nearly as close.
  const isSure = m => m.length > 0 && m[0].off <= 0.25 && !m.some(x => x !== m[0] && x.item.name.replace(/ \(\d+\)$/, "") === m[0].item.name) && (m.length < 2 || m[1].off - m[0].off >= (m[0].off === 0 ? 0.01 : 0.12));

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

  // Returns every whole slot in the photo: { collected, text, matches, sure, crop }. With `art`, slots are told apart by picture.
  async function readPhoto(image, items, onSlot, art) {
    const found = findSlots(image, art ? [1.02, 1.3] : undefined);
    if (!found.slots.length) return [];
    let pictures, read;
    if (art) pictures = await loadArt(items);
    else { const w = await getReader(); read = async c => (await w.recognize(caption(c))).data.text.trim().replace(/\s+/g, " "); }
    // The photo can be either way up, so try a few slots both ways and keep the way that finds real matches.
    const turns = found.side ? [1, 3] : [0, 2];
    const card = (s, t) => cutOut(image, s, found.scale, t === 3 ? -1 : t, found.tilt, 420);
    let turn = turns[0], best = Infinity;
    for (const t of turns) {
      const trial = found.slots.map(s => card(s, t)).filter((c, i) => i % Math.ceil(found.slots.length / 6) === 0);
      let off = 0;
      for (const c of trial) { const m = art ? lookAlike(picture(c), pictures) : match(await read(c), items); off += m.length ? m[0].off : 1; }
      if (off < best) { best = off; turn = t; }
    }
    // Left to right, top to bottom, as seen on the screen.
    const upright = s => { const x = s.x + s.w / 2, y = s.y + s.h / 2, a = turn * Math.PI / 2 - found.tilt; return { x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a) }; };
    const placed = found.slots.map(s => ({ s, ...upright(s) })).sort((p, q) => p.y - q.y);
    let line = 0, last = placed[0].y;
    for (const p of placed) { if (p.y - last > p.s.b * 0.5) line++; last = p.y; p.line = line; }
    placed.sort((p, q) => p.line - q.line || p.x - q.x);
    const out = [];
    if (art) {
      for (const { s } of placed) {
        const crop = card(s, turn), p = picture(crop);
        // Skip a slot with the game's top bar over it, since part of its picture is hidden.
        const strip = at(levels(crop, 0.1, 0.9, 0.8, 0.06), 0.5);
        if ([0.05, 0.9].every(x => { const t = tone(crop, x, 0.1, 0.05, 0.07); return t.light / 3 < 0.5 * strip * t.n || t.b < 0.6 * t.r; })) continue;
        const matches = p.collected ? lookAlike(p, pictures) : [];
        out.push({ collected: p.collected, ratio: p.ratio, crop, text: "", matches, sure: p.collected && isSureArt(matches) && p.ratio > 0.95 });
        if (onSlot) onSlot(out.length, placed.length);
        // Let the page show progress.
        await new Promise(requestAnimationFrame);
      }
      return out;
    }
    // The bar covers a whole row at once, so one covered slot tells about its neighbours.
    for (const p of placed) { p.crop = card(p.s, turn); p.seen = shade(p.crop); }
    const covers = new Set(placed.filter(p => p.seen && p.seen.covered).map(p => p.line));
    for (const { line, crop, seen: alone } of placed) {
      const seen = covers.has(line) ? shade(crop, true) : alone;
      if (!seen) continue;
      const { ratio, yellow, covered } = seen, slot = { covered, collected: ratio > (yellow ? 0.9 : 0.95), ratio, yellow, crop, text: "", matches: [], sure: false };
      if (slot.collected) { slot.text = await read(crop); slot.matches = match(slot.text, items); slot.sure = isSure(slot.matches) && ratio > 1.08 && !yellow; }
      out.push(slot);
      if (onSlot) onSlot(out.length, placed.length);
    }
    return out;
  }

  // ---- Telling slots apart by their picture ----
  // Motif slots have no name under them, so the picture in the slot is compared with each motif's icon.
  const N = 40;
  // The picture inside its own bounding box, stretched to N by N: colour, and how much of each spot is picture.
  function shape(rgb, alpha, w, h) {
    let x0 = w, y0 = h, x1 = 0, y1 = 0, n = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (alpha[y * w + x] > 0.4) { n++; x0 = Math.min(x0, x); x1 = Math.max(x1, x + 1); y0 = Math.min(y0, y); y1 = Math.max(y1, y + 1); }
    if (n < 20) return null;
    const bw = x1 - x0, bh = y1 - y0, col = new Float32Array(N * N * 3), a = new Float32Array(N * N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      // Each spot averages the part of the box it stands for.
      const fx = x0 + i * bw / N, tx = x0 + (i + 1) * bw / N, fy = y0 + j * bh / N, ty = y0 + (j + 1) * bh / N;
      let sum = 0;
      for (let y = Math.floor(fy); y < ty; y++) for (let x = Math.floor(fx); x < tx; x++) {
        const part = (Math.min(x + 1, tx) - Math.max(x, fx)) * (Math.min(y + 1, ty) - Math.max(y, fy)), q = y * w + x, k = j * N + i;
        sum += part; a[k] += part * alpha[q];
        for (let c = 0; c < 3; c++) col[k * 3 + c] += part * alpha[q] * rgb[q * 3 + c];
      }
      const k = j * N + i; a[k] /= sum;
      for (let c = 0; c < 3; c++) col[k * 3 + c] /= sum;
    }
    return { col, a, aspect: bw / bh };
  }
  // Draws a shape over a colour and takes out the average, so the photo's brightness doesn't matter.
  function over(s, bg) {
    const out = new Float32Array(N * N * 3), mean = [0, 0, 0];
    for (let k = 0; k < N * N; k++) for (let c = 0; c < 3; c++) { const v = s.col[k * 3 + c] + (1 - s.a[k]) * bg[c]; out[k * 3 + c] = v; mean[c] += v / (N * N); }
    let norm = 0;
    for (let i = 0; i < out.length; i++) { out[i] -= mean[i % 3]; norm += out[i] * out[i]; }
    return { out, norm };
  }
  // 1 is the same picture. Half is how alike the colours are, half how alike the outlines are.
  function alike(q, drawn, bg, c) {
    const other = over(c, bg);
    let dot = 0, low = 0, high = 0;
    for (let i = 0; i < other.out.length; i++) dot += drawn.out[i] * other.out[i];
    for (let k = 0; k < N * N; k++) { low += Math.min(q.a[k], c.a[k]); high += Math.max(q.a[k], c.a[k]); }
    return 0.5 * dot / Math.sqrt(drawn.norm * other.norm + 1e-9) + 0.5 * low / (high || 1) - 0.25 * Math.abs(Math.log(q.aspect / c.aspect));
  }
  let arts;
  function loadArt(items) {
    if (!arts) {
      arts = Promise.all(items.map(async item => {
        const img = new Image();
        img.src = "icons/" + DC.slug(item.icon || item.name) + ".webp";
        await img.decode();
        const c = canvas(img.width, img.height), g = pen(c);
        g.drawImage(img, 0, 0);
        const d = g.getImageData(0, 0, c.width, c.height).data, n = c.width * c.height, rgb = new Float32Array(n * 3), alpha = new Float32Array(n);
        for (let i = 0; i < n; i++) { alpha[i] = d[i * 4 + 3] / 255; for (let k = 0; k < 3; k++) rgb[i * 3 + k] = d[i * 4 + k] / 255; }
        const s = shape(rgb, alpha, c.width, c.height);
        return s && { item, shape: s };
      }).map(p => p.catch(() => null))).then(all => {
        const got = all.filter(Boolean);
        if (got.length < items.length / 2) throw new Error("pictures");
        return got;
      });
      arts.catch(() => { arts = null; });
    }
    return arts;
  }
  // Grows (keep = Math.max) or shrinks (keep = Math.min) the marked spots by one pixel.
  function spread(m, w, h, keep) {
    const out = m.slice();
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      out[i] = keep(m[i], x ? m[i - 1] : 0, x < w - 1 ? m[i + 1] : 0, y ? m[i - w] : 0, y < h - 1 ? m[i + w] : 0);
    }
    return out;
  }
  // The picture of one slot: its plain background colour, whether it is whitened, and what is drawn on it.
  function picture(card) {
    const w = 150, h = Math.round(w * card.height / card.width), c = canvas(w, h), g = pen(c);
    g.imageSmoothingQuality = "high"; g.drawImage(card, 0, 0, w, h);
    const x = Math.round(w * 0.06), y = Math.round(h * 0.05), pw = Math.round(w * 0.88), ph = Math.round(h * 0.82), d = g.getImageData(x, y, pw, ph).data;
    const rim = [[], [], []];
    for (let j = 0; j < ph; j++) for (let i = 0; i < pw; i++) if (i < 6 || i >= pw - 6 || j < 6) for (let k = 0; k < 3; k++) rim[k].push(d[(j * pw + i) * 4 + k] / 255);
    const bg = rim.map(median), rgb = new Float32Array(pw * ph * 3);
    // The strip along the bottom of a slot is lighter than a collected picture's background and darker than a missing one's.
    const strip = at(levels(c, 0.1, 0.9, 0.8, 0.06), 0.5), ratio = strip / ((bg[0] + bg[1] + bg[2]) / 3 * 255);
    const faded = ratio < 0.92, edge = faded ? 0.06 : 0.16, soft = new Float32Array(pw * ph);
    let mask = new Float32Array(pw * ph);
    for (let i = 0; i < pw * ph; i++) {
      for (let k = 0; k < 3; k++) rgb[i * 3 + k] = d[i * 4 + k] / 255;
      soft[i] = Math.max(0, Math.min(1, (Math.hypot(rgb[i * 3] - bg[0], rgb[i * 3 + 1] - bg[1], rgb[i * 3 + 2] - bg[2]) - edge) / edge));
      mask[i] = soft[i] > 0.4 ? 1 : 0;
    }
    // Shrink then grow to drop specks of noise, then allow a little room around what is left.
    for (const keep of [Math.min, Math.min, Math.max, Math.max, Math.max, Math.max, Math.max]) mask = spread(mask, pw, ph, keep);
    return { bg, ratio, collected: !faded, shape: shape(rgb, soft.map((v, i) => v * mask[i]), pw, ph) };
  }
  // The closest motifs, best first, scored like names: 0 is exact and 1 has nothing in common.
  function lookAlike(p, art) {
    if (!p.shape) return [];
    const drawn = over(p.shape, p.bg);
    return art.map(x => ({ item: x.item, off: 1 - alike(p.shape, drawn, p.bg, x.shape) })).sort((a, b) => a.off - b.off).slice(0, 6);
  }
  // Sure when the best picture is good and clearly ahead of the next, or fair and far ahead.
  const isSureArt = m => m.length > 1 && (m[0].off <= 0.4 && m[1].off - m[0].off >= 0.1 || m[0].off <= 0.55 && m[1].off - m[0].off >= 0.2);

  // ---- The page ----
  DC.scan = { art: list => list.id === "motifs", has: list => list.id !== "tales" }; // Lorekeeper Tales are laid out as pictures without slots
  // `app` is what app.js lends: esc, isDone(item), tick(items) and the saved-progress messages.
  DC.scan.page = function (main, list, app) {
    const { esc } = app, items = [...new Map(list.items.map(i => [i.id, i])).values()], byId = new Map(items.map(i => [i.id, i]));
    let slots = [], problems = [], missing = 0, busy = false;
    // Motif slots have no names, so they are matched by picture.
    const byArt = DC.scan.art(list);
    main.innerHTML = `<a class="back" href="#/collect/${list.id}">${esc(list.title)}</a><h1>Scan ${esc(list.title)} from a photo</h1>
      <p class="lead">Take a picture of this category in the game's Collection menu, and the slots you've collected get ticked here.</p>
      <ul class="prose"><li>Open ${esc(list.title)} in the game${list.groups.length > 1 ? " and open a group, so you see its slots" : ""}.</li><li>Hold still and get the whole screen in view. ${byArt ? "The slots must be sharp and free of glare" : "The names under the slots must be sharp"}.</li><li>Scroll and take another picture for the rest, as many as you need in a row. A slot counts when ${byArt ? "all of its picture shows" : "its name and part of its picture show"}.</li></ul>
      <p class="buttons"><button type="button" class="shoot" id="camera">Take photos</button><label class="button shoot" id="phone" hidden>Take a photo<input type="file" id="shoot" accept="image/*" capture="environment"></label> <label class="button">Choose photos<input type="file" id="pick" accept="image/*" multiple></label></p>
      <p class="note">Photos are read on this device and never uploaded. The first scan downloads about ${byArt ? "3" : "6"} MB.</p>
      <dialog id="cam" aria-label="Camera"><video autoplay playsinline muted></video><p id="shots" role="status"></p><div class="camera"><img id="lastshot" alt="" hidden><button type="button" id="snap"><span class="sr">Take photo</span></button><button type="button" id="camdone">Done</button></div></dialog>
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
    // A motif is recognised by its picture, so the review shows the picture as well as the name.
    const art = i => byArt ? `<img class="art" src="icons/${DC.slug(i.icon || i.name)}.webp" alt="">` : "";
    const picks = (s, k) => byArt ? `<span class="picks">${s.matches.slice(0, 4).map(m => `<button type="button" data-pick="${k}" data-id="${esc(m.item.id)}" aria-pressed="${s.on && s.id === m.item.id}" title="${esc(m.item.name)}">${art(m.item)}<span class="sr">${esc(m.item.name)}</span></button>`).join("")}</span>` : "";
    function draw() {
      const fresh = slots.map((s, k) => [s, k]).filter(([s]) => !(s.sure && app.isDone(byId.get(s.id)))), known = slots.length - fresh.length;
      const sure = fresh.filter(([s]) => s.sure), unsure = fresh.filter(([s]) => !s.sure);
      const facts = [known && `${known} already ticked`, missing && "Faded slots are left as they are"].filter(Boolean);
      out.innerHTML = `${problems.map(p => `<p class="empty">${esc(p)}</p>`).join("")}${slots.length || missing ? `<h2>Check what we found</h2>${facts.length ? `<p class="note">${facts.join(". ")}.</p>` : ""}` : ""}
        ${sure.length ? `<ul class="rows slots">${sure.map(([s, k]) => `<li><label><input type="checkbox" data-k="${k}"${s.on ? " checked" : ""}><img src="${s.url}" alt="">${art(byId.get(s.id))}<span><b>${esc(byId.get(s.id).name)}</b></span></label></li>`).join("")}</ul>` : ""}
        ${unsure.length ? `<h3>Not sure about ${unsure.length === 1 ? "this one" : "these " + unsure.length}</h3><p class="note">${byArt ? "Tap the matching picture, or type the motif's name." : "Compare the picture with our guess. Tick it if it's right, or type the right name."}</p>
        <ul class="rows slots">${unsure.map(([s, k]) => `<li class="unsure"><input type="checkbox" data-k="${k}" aria-label="Tick this one"${s.on ? " checked" : ""}${s.id ? "" : " disabled"}><img src="${s.url}" alt="Slot from your photo"><input type="text" list="allnames" data-name="${k}" aria-label="Name of this item" placeholder="Type its name" value="${s.id ? esc(byId.get(s.id).name) : ""}" autocomplete="off">${picks(s, k)}</li>`).join("")}</ul><datalist id="allnames">${names.map(n => `<option value="${esc(n)}">`).join("")}</datalist>` : ""}
        ${fresh.length ? `<p class="buttons savebar"><button type="button" id="tick"></button></p>` : slots.length ? `<p>Everything collected in ${problems.length ? "the readable photos" : "your photos"} is already ticked.</p>` : ""}`;
      label();
      const b = main.querySelector("#tick");
      if (b) b.onclick = () => { const list = picked(); slots = slots.filter(s => !s.on); app.tick(list, () => { if (here()) draw(); }); draw(); };
    }
    out.onchange = e => {
      e.stopPropagation();
      const { k, name } = e.target.dataset;
      if (k !== undefined) { const s = slots[k]; s.on = e.target.checked; out.querySelectorAll(`[data-pick="${k}"]`).forEach(b => b.setAttribute("aria-pressed", s.on && b.dataset.id === s.id)); label(); }
      if (name !== undefined) {
        const s = slots[name], hit = items.find(i => plain(i.name) === plain(e.target.value)), box = out.querySelector(`[data-k="${name}"]`);
        s.id = hit ? hit.id : ""; s.on = !!hit;
        box.checked = s.on; box.disabled = !hit;
        out.querySelectorAll(`[data-pick="${name}"]`).forEach(b => b.setAttribute("aria-pressed", b.dataset.id === s.id));
        e.target.setCustomValidity(hit || !e.target.value ? "" : "Not on this list");
        label();
      }
    };

    out.onclick = e => {
      const b = e.target.closest("[data-pick]");
      if (!b) return;
      const input = out.querySelector(`[data-name="${b.dataset.pick}"]`);
      input.value = byId.get(b.dataset.id).name;
      input.dispatchEvent(new Event("change", { bubbles: true }));
    };

    // Photos wait in line, so more can be taken while earlier ones are read. The review appears once all are read and the camera is closed.
    const line = [], cam = main.querySelector("#cam");
    let added = 0, unshown = false;
    function show() {
      if (busy || cam.open || !unshown || !here()) return;
      unshown = false; status.textContent = "";
      draw();
      out.scrollIntoView({ block: "start" });
    }
    function scan(files) {
      if (!files.length) return;
      if (!busy && !unshown) { problems = []; missing = 0; added = 0; }
      line.push(...files); added += files.length; unshown = true;
      if (!busy) work();
    }
    async function work() {
      busy = true; label();
      while (line.length && here()) {
        const file = line.shift(), nth = added - line.length;
        const which = () => added > 1 ? `photo ${nth} of ${added}` : "your photo", where = () => added > 1 ? "photo " + nth : "that photo";
        status.textContent = `Reading ${which()}. The first one takes longer.`;
        let image;
        try { image = await createImageBitmap(file); } catch (e) { problems.push(`We couldn't open ${file.name || where()}. Try a JPG or PNG.`); continue; }
        try {
          const all = await readPhoto(image, items, (i, of) => { if (here()) status.textContent = `Reading ${which()}: slot ${i} of ${of}`; }, byArt);
          const got = all.filter(s => s.collected), legible = got.some(s => s.matches.length && s.matches[0].off < 0.45);
          if (!all.length || (got.length && !legible)) problems.push(`We couldn't read any ${list.title} slots in ${where()}. Check that the slots${byArt ? "" : " and their names"} are in view and sharp, and that the game shows ${list.title}.`);
          else {
            missing += all.length - got.length;
            // Keep a small picture of each slot instead of the big one.
            slots = tidy(slots.concat(got.map(s => { const c = canvas(120, 120 * s.crop.height / s.crop.width); pen(c).drawImage(s.crop, 0, 0, c.width, c.height); return { photo: file, sure: s.sure, matches: s.matches, url: c.toDataURL("image/jpeg", 0.8) }; })));
          }
        } catch (e) { problems.push(byArt ? "The motif pictures didn't load. Check your connection and try again." : "The text reader didn't load. Check your connection and try again."); line.length = 0; }
        image.close();
      }
      busy = false;
      show();
    }
    main.querySelectorAll("#shoot,#pick").forEach(i => { i.onchange = e => { e.stopPropagation(); scan([...e.target.files]); e.target.value = ""; }; });

    // ---- The camera, which stays open between photos ----
    const video = cam.querySelector("video"), shots = cam.querySelector("#shots"), snap = cam.querySelector("#snap"), last = cam.querySelector("#lastshot");
    let stream, taken = 0;
    const stop = () => { if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; video.srcObject = null; };
    const leave = () => { stop(); window.removeEventListener("hashchange", leave); };
    cam.onclose = () => { leave(); show(); };
    cam.querySelector("#camdone").onclick = () => cam.close();
    main.querySelector("#camera").onclick = async e => {
      const button = e.currentTarget;
      button.disabled = true;
      try {
        const got = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 3840 }, height: { ideal: 2160 } } });
        if (!here()) { got.getTracks().forEach(t => t.stop()); return; }
        stream = got; taken = 0; last.hidden = true; snap.disabled = false;
        shots.textContent = "Fill the view with the game's screen";
        video.srcObject = got;
        got.getVideoTracks()[0].onended = () => { if (stream === got) cam.close(); };
        window.addEventListener("hashchange", leave);
        cam.showModal(); snap.focus();
      } catch (err) {
        // No permission or no camera here: the phone's own camera app still works, one photo at a time.
        button.hidden = true; main.querySelector("#phone").hidden = false;
        status.textContent = "We couldn't open the camera here. Take a photo now opens your phone's camera app instead, and you can keep adding photos while we read.";
      }
      button.disabled = false;
    };
    // The full-size still where the browser offers it, otherwise the current picture from the video.
    async function still() {
      const track = stream.getVideoTracks()[0];
      if (window.ImageCapture) try { return await Promise.race([new ImageCapture(track).takePhoto(), new Promise((ok, no) => setTimeout(no, 4000))]); } catch (e) { /* use the video */ }
      const c = canvas(video.videoWidth, video.videoHeight);
      c.getContext("2d").drawImage(video, 0, 0);
      return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error("empty")), "image/jpeg", 0.95));
    }
    snap.onclick = async () => {
      if (!video.videoWidth || snap.disabled) return;
      snap.disabled = true; shots.textContent = "Hold still";
      try {
        const photo = await still();
        if (!here()) return;
        taken++;
        if (last.src) URL.revokeObjectURL(last.src);
        last.src = URL.createObjectURL(photo); last.hidden = false;
        shots.textContent = `${taken} photo${taken === 1 ? "" : "s"} taken. Scroll the game and take the next, or tap Done.`;
        scan([photo]);
      } catch (e) { shots.textContent = "That photo didn't work. Try again."; }
      snap.disabled = false;
    };
  };
  Object.assign(DC.scan, { findSlots, readPhoto });
})();
