// `datamap` shortcode (layouts/shortcodes/datamap.html): a map as an infographic, no base map tiles.
// Canvas: water, land, the data as coloured shapes, then lagoons, borders and city names on top.
// Zoom with the wheel, the buttons, double click or pinch; drag to move; hover or tap for the value.
// Before zooming in, one finger still scrolls the page.
// Shared with `datamaplab` (static/js/datamaplab.js), which calls start(element, hooks) and changes the variable,
// the colours and the classes of an open map with set(); hooks are the lines marked "hook".
(() => {
  // Crameri's scientific colour maps (static/js/vendor/crameri.js), "_r" for reversed, the same colours
  // as cmcrameri gives for n classes: cmap(linspace(0, 1, n))
  const cmap = name => {
    const rev = name.endsWith("_r"), s = CRAMERI[rev ? name.slice(0, -2) : name];
    if (!s) { console.error("datamap: no colour map called " + name); return cmap("devon_r"); }
    const c = s.match(/.{6}/g).map(h => [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16))); if (rev) c.reverse();
    return t => { const x = t * (c.length - 1), i = Math.min(c.length - 2, Math.floor(x)); return `rgb(${c[i].map((v, k) => Math.round(v + (c[i + 1][k] - v) * (x - i)))})`; };
  };

  // dark mode turns a one-way map around, so low values stay close to the page and high ones stand out;
  // two-sided maps keep their direction, or wet and dry would trade colours
  const TWO = ["bam", "berlin", "broc", "cork", "lisbon", "managua", "roma", "tofino", "vanimo", "vik"];
  const turned = n => TWO.includes(n.replace(/_r$/, "")) ? n : n.endsWith("_r") ? n.slice(0, -2) : n + "_r";

  // equal-area projection (Albers) fitted to the data, so north stays up and shapes stay true
  const albers = ([x0, y0, x1, y1]) => {
    const R = Math.PI / 180, l0 = (x0 + x1) / 2, s = (y1 - y0) / 6;
    const s1 = Math.sin((y0 + s) * R), s2 = Math.sin((y1 - s) * R), n = (s1 + s2) / 2 || 1e-6;
    const C = 1 - s1 * s1 + 2 * n * s1, rho = y => Math.sqrt(Math.max(0, C - 2 * n * Math.sin(y * R))) / n, r0 = rho((y0 + y1) / 2);
    const to = ([x, y]) => { const t = n * (x - l0) * R, r = rho(y); return [r * Math.sin(t), r * Math.cos(t) - r0]; };
    to.back = ([x, y]) => { const s = Math.sign(n), Y = y + r0, r = s * Math.hypot(x, Y), t = Math.atan2(s * x, s * Y);   // map to lon, lat
      return [l0 + t / n / R, Math.asin((C - (r * n) ** 2) / (2 * n)) / R]; };
    return to;
  };
  const km = (a, b) => { const R = Math.PI / 180, h = Math.sin((b[1] - a[1]) * R / 2) ** 2   // distance over the globe
    + Math.cos(a[1] * R) * Math.cos(b[1] * R) * Math.sin((b[0] - a[0]) * R / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
  const lang = document.documentElement.lang || "en", pt = lang.startsWith("pt");
  const deg = ([x, y], d) => [[y, "N", "S"], [x, pt ? "L" : "E", pt ? "O" : "W"]].map(([v, p, m]) =>
    Math.abs(v).toLocaleString(lang, { minimumFractionDigits: d, maximumFractionDigits: d }) + "°" + (v < 0 ? m : p)).join("  ");
  const each = (c, f) => typeof c[0][0] === "number" ? f(c) : c.forEach(q => each(q, f));   // every ring or line

  const start = async (el, hook = {}) => {
    const O = JSON.parse(el.dataset.map), cv = el.querySelector("canvas"), g = cv.getContext("2d"), tip = el.querySelector(".ts-tip");
    const [data, base] = await Promise.all([O.src, O.base].map(async u => (await fetch(u)).json()));
    const box = [Infinity, Infinity, -Infinity, -Infinity];
    data.features.forEach(f => each(f.geometry.coordinates, r => r.forEach(([x, y]) => {
      box[0] = Math.min(box[0], x); box[1] = Math.min(box[1], y); box[2] = Math.max(box[2], x); box[3] = Math.max(box[3], y); })));
    const pr = albers(box), S = 1000;
    const path = (geo, close, b) => { const p = new Path2D();
      each(geo.coordinates, r => { r.forEach((q, i) => { const [x, y] = pr(q).map(v => v * S); i ? p.lineTo(x, y) : p.moveTo(x, y);
        if (b) { b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); } }); if (close) p.closePath(); });
      return p; };
    const full = [Infinity, Infinity, -Infinity, -Infinity];
    const cells = data.features.map(f => { const b = [Infinity, Infinity, -Infinity, -Infinity], p = path(f.geometry, true, b);
      [0, 1].forEach(i => { full[i] = Math.min(full[i], b[i]); full[i + 2] = Math.max(full[i + 2], b[i + 2]); });
      return { p, b, v: null, name: f.properties[O.label], q: f.properties }; });
    const land = path(base.land, true), water = path(base.water, true), states = path(base.states), borders = path(base.borders);
    const cities = base.cities.map(([n, x, y, cap]) => [n, ...pr([x, y]).map(v => v * S), cap]);

    // class limits, ends included: round ones over the bulk of the values, or the given ones.
    // Values past an end take its colour, and the colour bar gets a pointed tip there.
    // `pool`: columns that share one set of limits (dates of one variable); `equal`: classes with as many shapes each
    let lim, br, under, over, groups, light, night;
    const num = v => v == null || v === "" || isNaN(v) ? null : +v;
    const cls = v => { let k = 0; while (k < br.length && v >= br[k]) k++; return k; };
    const split = some => { const g = Array.from({ length: br.length + 1 }, () => new Path2D());   // one path per class
      some.forEach(c => { if (c.v != null) g[cls(c.v)].addPath(c.p); }); return g; };
    const set = more => {
      Object.assign(O, more);
      cells.forEach(c => c.v = num(c.q[O.value]));
      const vs = (O.pool || [O.value]).flatMap(n => cells.map(c => num(c.q[n]))).filter(v => v != null).sort((a, b) => a - b), at = q => vs[Math.floor(q * (vs.length - 1))];
      lim = O.breaks;
      if (lim.length < 2 && O.equal) { lim = Array.from({ length: O.classes + 1 }, (_, i) => +at(Math.min(0.98, Math.max(0.02, i / O.classes))).toPrecision(3)).filter((v, i, a) => !i || v > a[i - 1]);
        if (lim.length < 2) lim = [lim[0], lim[0] + 1]; }
      else if (lim.length < 2) { const lo = at(0.02), hi = at(0.98), raw = (hi - lo) / O.classes || 1, e = 10 ** Math.floor(Math.log10(raw));
        const st = [1, 2, 2.5, 5, 10].map(m => m * e).find(s => s >= raw), a = Math.floor(lo / st + 1e-9), b = Math.max(a + 1, Math.ceil(hi / st - 1e-9));
        lim = Array.from({ length: b - a + 1 }, (_, i) => +((a + i) * st).toPrecision(10)); }
      br = lim.slice(1, -1); under = vs[0] < lim[0]; over = vs[vs.length - 1] > lim[lim.length - 1];
      groups = split(cells); light = cmap(O.cmap); night = cmap(O.dark || turned(O.cmap));
    };
    set();

    const wide = cells.map(c => c.b[2] - c.b[0]).sort((a, b) => a - b)[cells.length >> 1];   // the usual width of a shape
    const LEG = hook.legend === false ? 0 : 68;   // legend strip under the map; hook: none, the lab draws its own
    let W, H, k0, z = 1, cx = (full[0] + full[2]) / 2, cy = (full[1] + full[3]) / 2, hot = null, some = null, raf = 0;
    const mid = [cx, cy];
    const view = () => [k0 * z, W / 2 - cx * k0 * z, H / 2 - cy * k0 * z];
    const css = v => getComputedStyle(el).getPropertyValue(v).trim();

    const col = k => (parseInt(tsPal().panel.slice(1, 3), 16) < 100 ? night : light)(groups.length > 1 ? k / (groups.length - 1) : 1);

    const paint = (g, dpr) => {
      const p = tsPal(), [k, x, y] = view(), px = n => n / k;
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H + LEG);
      g.save(); g.beginPath(); g.rect(0, 0, W, H); g.clip();
      g.fillStyle = css("--map-water"); g.fillRect(0, 0, W, H);
      g.transform(k, 0, 0, k, x, y); g.lineJoin = "round";
      g.fillStyle = css("--map-land"); g.fill(land, "evenodd");
      const tint = gs => gs.forEach((q, i) => { g.fillStyle = g.strokeStyle = col(i); g.fill(q); g.lineWidth = px(0.6); g.stroke(q); });
      if (some) { g.globalAlpha = 0.18; tint(groups); g.globalAlpha = 1; tint(some); } else tint(groups);   // some shapes picked: the others step back
      // edges fade in as the shapes grow on screen: none under 5 px across, full from 13 px
      const edge = O.edges ? Math.min(1, Math.max(0, (wide * k - 5) / 8)) : 0;
      if (edge) { g.strokeStyle = css("--map-line"); g.globalAlpha = 0.6 * edge; g.lineWidth = px(0.6); groups.forEach(q => g.stroke(q)); g.globalAlpha = 1; }
      g.fillStyle = css("--map-water"); g.fill(water, "evenodd");
      g.strokeStyle = css("--map-line"); g.lineWidth = px(0.8); g.stroke(states); g.lineWidth = px(1.6); g.stroke(borders);
      if (hot) { g.strokeStyle = p.hot; g.lineWidth = px(2.2); g.stroke(hot.p); }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      // city names, largest first, where there is room; zooming in makes room for more
      const used = [], tag = (t, X, Y, al) => { g.textAlign = al; g.lineWidth = 3; g.strokeStyle = css("--map-halo"); g.fillStyle = p.text; g.strokeText(t, X, Y); g.fillText(t, X, Y); };
      // scale bar, bottom left, true at the middle of the map; coordinates of two opposite corners, no grid
      const geo = (X, Y) => pr.back([(X - x) / k / S, (Y - y) / k / S]), one = km(geo(W / 2 - 40, H / 2), geo(W / 2 + 40, H / 2)) / 80;
      const room = one * Math.min(130, W * 0.26), e = 10 ** Math.floor(Math.log10(room)), len = [5, 2, 1].map(m => m * e).find(v => v <= room), sw = len / one;
      g.font = `600 11px ${p.font}`; g.textBaseline = "middle"; g.lineJoin = "round";
      const rule = () => { g.beginPath(); g.moveTo(12, H - 17); g.lineTo(12, H - 12); g.lineTo(12 + sw, H - 12); g.lineTo(12 + sw, H - 17); g.stroke(); };
      g.strokeStyle = css("--map-halo"); g.lineWidth = 4.5; rule(); g.strokeStyle = p.text; g.lineWidth = 1.5; rule();
      tag(tsNum(len) + " km", 12 + sw / 2, H - 23, "center");
      const dg = one * W > 300 ? 1 : 2, c1 = deg(geo(0, 0), dg), c2 = deg(geo(W, H), dg);
      tag(c1, 9, 13, "left"); tag(c2, W - 9, H - 13, "right"); g.textAlign = "left";
      used.push([0, H - 34, 20 + sw, H], [0, 0, 16 + g.measureText(c1).width, 24], [W - 16 - g.measureText(c2).width, H - 24, W, H]);
      const fs = 12, most = Math.round((W < 520 ? 7 : 12) * Math.max(1, z));
      g.font = `600 ${fs}px ${p.font}`; g.textBaseline = "middle"; g.lineJoin = "round";
      for (const [n, a, b] of cities) {
        if (used.length >= most + 3) break;
        const X = a * k + x, Y = b * k + y, w = g.measureText(n).width;
        if (X < 6 || Y < 10 || X + w + 12 > W || Y > H - 10) continue;
        const r = [X - 8, Y - 11, X + w + 14, Y + 11];
        if (used.some(u => r[0] < u[2] && r[2] > u[0] && r[1] < u[3] && r[3] > u[1])) continue;
        used.push(r);
        g.strokeStyle = css("--map-halo"); g.lineWidth = 3; g.fillStyle = p.text;
        g.beginPath(); g.arc(X, Y, 2.6, 0, 7); g.stroke(); g.fill();
        g.strokeText(n, X + 7, Y); g.fillText(n, X + 7, Y);
      }
      g.restore(); if (!LEG) return;
      // colour bar, centred: title above, ticks and limits below, a pointed tip where values go past the end
      const n = groups.length, bw = Math.min(W * 0.7, 340) / n, bh = 16, tl = 15, x0 = (W - bw * n) / 2, y0 = H + 28;
      const block = i => { const l = x0 + i * bw, r = l + bw, m = y0 + bh / 2; g.beginPath();
        g.moveTo(l, y0); g.lineTo(r, y0); if (i === n - 1 && over) g.lineTo(r + tl, m); g.lineTo(r, y0 + bh);
        g.lineTo(l, y0 + bh); if (!i && under) g.lineTo(l - tl, m); g.closePath(); };
      g.textBaseline = "alphabetic"; g.textAlign = "center"; g.fillStyle = p.text; g.font = `14px ${p.font}`;
      g.fillText([O.title, O.units && `(${O.units})`].filter(Boolean).join(" "), W / 2, H + 20);
      groups.forEach((_, i) => { block(i); g.fillStyle = col(i); g.fill(); });
      g.strokeStyle = p.axis; g.lineWidth = 0.6; g.beginPath();   // a hairline round the bar: the pale end shows on a pale page
      g.moveTo(x0, y0); g.lineTo(x0 + n * bw, y0); if (over) g.lineTo(x0 + n * bw + tl, y0 + bh / 2); g.lineTo(x0 + n * bw, y0 + bh);
      g.lineTo(x0, y0 + bh); if (under) g.lineTo(x0 - tl, y0 + bh / 2); g.closePath(); g.stroke();
      g.fillStyle = g.strokeStyle = p.axis; g.lineWidth = 1; g.font = `12px ${p.font}`;
      lim.forEach((v, i) => { const X = Math.round(x0 + i * bw) + 0.5; g.beginPath(); g.moveTo(X, y0 + bh); g.lineTo(X, y0 + bh + 4); g.stroke();
        g.fillText(tsNum(v), X, y0 + bh + 17); });
      if (hot && hot.v != null) { block(cls(hot.v)); g.strokeStyle = p.hot; g.lineWidth = 2; g.lineJoin = "round"; g.stroke(); }
      g.textAlign = "left";
    };
    const draw = () => { raf ||= requestAnimationFrame(() => { raf = 0; paint(g, devicePixelRatio || 1); hook.draw?.(); }); };
    const size = () => { W = el.clientWidth; H = hook.height?.() || Math.round(O.ratio ? Math.max(W / O.ratio, Math.min(260, W)) : Math.min(O.height, W * 1.05));   // a wide map stays at least 260 px tall on phones
      const d = devicePixelRatio || 1;
      cv.width = W * d; cv.height = (H + LEG) * d; cv.style.height = H + LEG + "px";
      k0 = 0.94 * Math.min(W / (full[2] - full[0]), H / (full[3] - full[1])); draw(); };

    // zoom about a point; the middle of the view never leaves the data
    const move = (nz, X = W / 2, Y = H / 2, dx = 0, dy = 0) => {
      const [k, x, y] = view(), ax = (X - x) / k, ay = (Y - y) / k; z = Math.min(O.zoom, Math.max(1, nz));
      cx = ax - (X + dx - W / 2) / (k0 * z); cy = ay - (Y + dy - H / 2) / (k0 * z);
      if (z === 1) [cx, cy] = mid;
      cx = Math.min(full[2], Math.max(full[0], cx)); cy = Math.min(full[3], Math.max(full[1], cy));
      cv.style.touchAction = z > 1 ? "none" : "pan-y"; cv.style.cursor = z > 1 ? "grab" : ""; draw(); };
    const show = (X, Y) => {
      const [k, x, y] = view(), a = (X - x) / k, b = (Y - y) / k; g.setTransform(1, 0, 0, 1, 0, 0);
      const c = Y < H && cells.find(c => a >= c.b[0] && a <= c.b[2] && b >= c.b[1] && b <= c.b[3] && g.isPointInPath(c.p, a, b)) || null;
      if (c !== hot) { hot = c; draw(); hook.hot?.(c); }
      tip.style.display = c && !(touch && hook.hot) ? "block" : "none"; if (!c) return;   // hook: on phones the lab shows the value under the map, not under the finger
      tip.replaceChildren(Object.assign(document.createElement("b"), { textContent: c.name ?? "" }), document.createElement("br"), tsVal(c.v, O.units));
      const r = cv.getBoundingClientRect(), w = tip.offsetWidth, right = r.left + X + 14 + w < innerWidth;
      tip.style.left = r.left + X + (right ? 14 : -14 - w) + "px"; tip.style.top = Math.max(4, r.top + Y - tip.offsetHeight - 10) + "px"; };
    const hide = () => { tip.style.display = "none"; if (hot) { hot = null; draw(); hook.hot?.(null); } };

    size();   // measure before any click can zoom
    let touch = false;
    const on = new Map(), pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.onpointerdown = e => { touch = e.pointerType !== "mouse"; on.set(e.pointerId, pos(e)); if (z > 1 || on.size > 1) cv.setPointerCapture(e.pointerId); };
    cv.onpointermove = e => { touch = e.pointerType !== "mouse";
      const q = pos(e), o = on.get(e.pointerId);
      if (!o) return show(...q);
      const two = [...on.keys()].find(i => i !== e.pointerId);
      if (two != null) { const t = on.get(two), d = p => Math.hypot(p[0] - t[0], p[1] - t[1]), m = p => [(p[0] + t[0]) / 2, (p[1] + t[1]) / 2];
        const a = m(o), b = m(q); hide(); move(z * d(q) / (d(o) || 1), ...a, b[0] - a[0], b[1] - a[1]); }
      else if (z > 1 && (q[0] !== o[0] || q[1] !== o[1])) { hide(); move(z, ...o, q[0] - o[0], q[1] - o[1]); }
      on.set(e.pointerId, q); };
    cv.onpointerup = e => { on.delete(e.pointerId); if (!on.size) show(...pos(e)); };
    cv.onpointercancel = e => { on.delete(e.pointerId); hide(); };
    cv.onpointerleave = e => { if (e.pointerType === "mouse") hide(); };
    cv.ondblclick = e => move(z * 2, ...pos(e));
    // the wheel zooms where the cursor is. It leaves the page alone in two cases: a scroll already under way
    // that carries the map under the cursor, and scrolling down (zooming out) when the whole map is in view
    let rolled = 0, zoomed = 0;
    addEventListener("scroll", () => { rolled = performance.now(); hide(); }, { passive: true });
    cv.addEventListener("wheel", e => {
      const now = performance.now(), dy = e.deltaY * (e.deltaMode ? 30 : 1);
      if (!e.ctrlKey && !e.metaKey) { if (now - rolled < 250) return; if (z === 1 && dy > 0 && now - zoomed > 400) return; }
      e.preventDefault(); if (z > 1 || dy < 0) zoomed = now;
      hide(); move(z * Math.exp(-Math.max(-150, Math.min(150, dy)) / 350), ...pos(e)); }, { passive: false });

    const ctl = tsControls(el.id, { scale: false, download: O.dl, png: O.png }); ctl.row.classList.add("map-ctl");
    [["+", () => move(z * 1.8)], ["−", () => move(z / 1.8)], [tsT.reset, () => move(1)]].forEach(([t, f]) => {
      const b = Object.assign(document.createElement("button"), { textContent: t, onclick: () => { hide(); f(); } }); ctl.left.append(b); });
    ctl.png = () => { const c = document.createElement("canvas"), q = c.getContext("2d"); c.width = W * 2; c.height = (H + LEG) * 2; hide(); if (hook.png) return hook.png(paint, W, H); paint(q, 2);
      q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = "destination-over"; q.fillStyle = tsBg(); q.fillRect(0, 0, c.width, c.height);
      tsSave(c.toDataURL("image/png"), O.name + ".png"); };
    // the download is the map's own file, shapes and values, ready for QGIS
    const dl = ctl.row.querySelector("[data-dl]");
    if (dl) { dl.title = tsT.geojson; dl.setAttribute("aria-label", tsT.geojson); }
    ctl.download = () => { const u = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: "application/geo+json" }));
      tsSave(u, O.name + ".geojson"); setTimeout(() => URL.revokeObjectURL(u), 10000); };

    cv.style.touchAction = "pan-y";
    new ResizeObserver(size).observe(el); tsOnTheme(draw);
    return { O, cells, col, cls, ctl, draw, set: more => { hide(); some = null; set(more); draw(); },
      pick: list => { some = list && split(list); draw(); }, get lim() { return lim; }, get hot() { return hot; } };
  };
  window.datamap = start;
  document.querySelectorAll(".datamap:not([data-lab])").forEach(el => start(el).catch(e => console.error("datamap:", e)));
})();
