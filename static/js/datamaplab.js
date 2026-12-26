// `datamaplab` shortcode (layouts/shortcodes/datamaplab.html): a `datamap` the reader can play with. A menu of
// variables, a histogram that is also the colour bar, colours and classes, and a larger view over the page.
// The map itself is static/js/datamap.js, unchanged: this file only adds what goes round it.
(() => {
  const make = (tag, o = {}, ...kids) => { const e = Object.assign(document.createElement(tag), o); e.append(...kids); return e; };
  const icon = d => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  const button = (t, d, onclick) => { const b = make("button", { type: "button", title: t, innerHTML: icon(d), onclick }); b.setAttribute("aria-label", t); return b; };
  const menu = (label, items, onchange) => { const s = make("select", { onchange }); s.setAttribute("aria-label", label);
    items.forEach(([value, text]) => s.append(make("option", { value, textContent: text }))); return s; };
  const SLIDERS = "M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4", LARGER = "M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7", CLOSE = "M6 6l12 12M18 6L6 18";

  const start = async root => {
    const { vars, cmaps, t } = JSON.parse(root.dataset.lab), body = root.firstElementChild, host = body.querySelector(".datamap");
    const strip = body.querySelector(".dml-hist"), hc = strip.firstElementChild, hg = hc.getContext("2d");
    const base = c => c.replace(/_r$/, "");
    let now = vars[0], how = now.breaks.length > 1 ? "own" : "round", bins = null, over = null;   // over: the bar under the cursor
    let tone, back; const own = v => { tone = base(v.cmap); back = v.cmap !== tone; }; own(now);
    const pool = v => v.group ? vars.filter(o => o.group === v.group).map(o => o.value) : [v.value];

    // ---- controls ----
    const names = [...new Set([...vars.map(v => base(v.cmap)), ...cmaps.map(base)])];
    const pick = make("select", { onchange: () => go(vars[pick.value]) }); pick.setAttribute("aria-label", t.variable);
    vars.forEach((v, i) => { let to = pick;
      if (v.group) to = [...pick.children].find(g => g.label === v.group) || pick.appendChild(make("optgroup", { label: v.group }));
      to.append(make("option", { value: i, textContent: v.title })); });
    const step = d => go(vars[(vars.indexOf(now) + d + vars.length) % vars.length]);
    const colour = menu(t.colours, names.map(n => [n, n]), () => { tone = colour.value; apply(); });
    const flip = make("input", { type: "checkbox", onchange: () => { back = flip.checked; apply(); } });
    const kind = menu(t.classes, [["own", t.own], ["round", t.round], ["equal", t.equal]], () => { how = kind.value; apply(); });
    const count = menu(t.number, [3, 4, 5, 6, 7, 8, 9, 10].map(n => [n, n]), () => apply());
    const set = make("div", { className: "dml-set", hidden: true, id: root.id + "-set" },
      make("label", {}, t.colours, colour), make("label", {}, flip, t.reverse), make("label", {}, t.classes, kind), count);
    const gear = button(t.settings, SLIDERS, () => { set.hidden = !set.hidden; gear.setAttribute("aria-expanded", !set.hidden); });
    gear.className = "dml-gear"; gear.setAttribute("aria-expanded", false); gear.setAttribute("aria-controls", set.id);
    const large = button(t.larger, LARGER, () => dlg.open ? dlg.close() : open());
    const bar = make("div", { className: "dml-bar" }, pick, button(t.previous, "M15 6l-6 6 6 6", () => step(-1)), button(t.next, "M9 6l6 6-6 6", () => step(1)), make("i"), gear, large);
    if (vars.length < 2) bar.querySelectorAll("select, select ~ button:not(.dml-gear):not(:last-child)").forEach(e => e.remove());
    body.prepend(bar, set);

    // ---- larger view: the same map moved into a dialog over the page, and back ----
    const dlg = make("dialog", { className: "dml-full" }); root.append(dlg); dlg.setAttribute("aria-label", t.larger);
    const face = (n, d) => { large.innerHTML = icon(d); large.title = n; large.setAttribute("aria-label", n); };
    const open = () => { root.style.minHeight = root.offsetHeight + "px"; dlg.append(body); face(t.close, CLOSE); dlg.showModal(); };
    dlg.addEventListener("close", () => { root.prepend(body); root.style.minHeight = ""; face(t.larger, LARGER); large.focus({ preventScroll: true }); });

    // ---- histogram and colour bar in one ----
    // as many shapes as there are in each step of the axis; those past an end get a bar of their own, over the pointed tip.
    // The dates of a group share the height as well as the limits, so their histograms compare
    const tally = () => {
      const L = map.lim, n = L.length - 1, lo = L[0], hi = L[n], w = hi - lo;
      // even limits: each class split in 5, 2 or 1, so the steps are round numbers too;
      // uneven limits with a class too thin to read (0, 1, 5, 20, 300): one bar per class, all of the same width
      const even = L.every((v, i) => Math.abs(v - lo - w * i / n) < w * 1e-6), flat = L.some((v, i) => i && v - L[i - 1] < w * 0.06), N = flat ? n : even ? n * ((map.cells.length < 150 ? n < 4 : n < 8) ? 5 : n < 13 ? 2 : 1) : 24;
      const at = v => v < lo ? -1 : v > hi ? N : flat ? map.cls(v) : Math.min(N - 1, Math.floor((v - lo) / w * N + 1e-9));
      const of = c => pool(now).map(k => { const a = new Array(N + 2).fill(0); c.forEach(q => { const v = q.q[k]; if (v != null && v !== "" && !isNaN(v)) a[at(+v) + 1]++; }); return a; });
      const all = of(map.cells), vs = map.cells.map(c => c.v).filter(v => v != null).sort((a, b) => a - b), m = vs.length >> 1;
      bins = { L, n, lo, hi, N, at, flat, a: all[pool(now).indexOf(now.value)], top: Math.max(1, ...all.flat()), total: vs.length,
        mean: vs.reduce((s, v) => s + v, 0) / vs.length, median: vs.length % 2 ? vs[m] : (vs[m - 1] + vs[m]) / 2 };
    };
    const span = (i, u) => { const { L, lo, hi, N, flat } = bins, e = k => flat ? tsNum(L[k]) : tsNum(+(lo + (hi - lo) * k / N).toPrecision(6));
      return (i < 0 ? "< " + tsNum(lo) : i >= N ? "> " + tsNum(hi) : e(i) + "–" + e(i + 1)) + (u ? " " + u : ""); };
    const frame = w => { const W = Math.min(340, w - 68), x = (w - W) / 2;   // centred, as wide as the colour bar of `datamap`
      return { x, W, b: W / bins.N, X: v => { if (!bins.flat) return x + (v - bins.lo) / (bins.hi - bins.lo) * W;
      const k = map.cls(v), l = bins.L; return x + (k + (v - l[k]) / (l[k + 1] - l[k])) / bins.n * W; } }; };
    const bars = (g, dpr, w, h, Y = 0) => {
      const p = tsPal(), { L, n, N, a, top } = bins, { x, W, b, X } = frame(w), base = h - 32, room = base - 48, tip = 13, hot = map.hot;
      g.setTransform(dpr, 0, 0, dpr, 0, Y * dpr); g.clearRect(0, 0, w, h); g.textAlign = "center"; g.textBaseline = "alphabetic";
      const title = [now.group, now.title].filter(Boolean).join(": ") + (now.units ? ` (${now.units})` : "");
      let fs = 14; do g.font = `${fs}px ${p.font}`; while (g.measureText(title).width > w - 8 && --fs > 11);
      g.fillStyle = p.text; g.fillText(title, w / 2, 16);
      // second line: the shape or the bar under the cursor, else the mean and the median
      const say = hot ? `${hot.name ?? ""}: ${tsVal(hot.v, now.units)}` : over != null ? `${span(over, now.units)}: ${tsNum(a[over + 1])} (${tsNum(+(100 * a[over + 1] / bins.total).toFixed(1))}%)`
        : `${tsT.mean} ${tsNum(+bins.mean.toPrecision(4))} · ${tsT.median} ${tsNum(+bins.median.toPrecision(4))}`;
      g.font = `${hot || over != null ? 600 : 400} 13px ${p.font}`; g.fillStyle = hot || over != null ? p.text : p.axis; g.fillText(say, w / 2, 36);
      // bars, each in the colours of the classes it covers
      const box = i => { const t = Math.max(a[i + 1] ? 1.5 : 0, room * a[i + 1] / top), l = i < 0 ? x - tip - 2 : i >= N ? x + W + 3 : x + i * b; return [l, base - 3 - t, i < 0 || i >= N ? tip - 1 : Math.max(1, b - 1), t]; };
      for (let k = 0; k < n; k++) { g.save(); g.beginPath(); g.rect(k ? X(L[k]) : 0, 0, (k === n - 1 ? w : X(L[k + 1])) - (k ? X(L[k]) : 0), h); g.clip(); g.fillStyle = map.col(k);
        for (let i = -1; i <= N; i++) { g.globalAlpha = over == null || over === i ? 1 : 0.3; g.fillRect(...box(i)); } g.restore(); }
      g.strokeStyle = p.axis; g.lineWidth = 0.6;   // a hairline round the bars: the pale classes show on a pale page
      for (let i = -1; i <= N; i++) if (a[i + 1]) { const [l, t, c, d] = box(i); g.strokeRect(l, t, c, d); }
      // colour bar, with a pointed tip at an end that the data go past
      const lt = a[0] > 0, gt = a[N + 1] > 0, y = base, d = 9;
      const shape = () => { g.beginPath(); g.moveTo(x, y); g.lineTo(x + W, y); if (gt) g.lineTo(x + W + tip, y + d / 2); g.lineTo(x + W, y + d); g.lineTo(x, y + d); if (lt) g.lineTo(x - tip, y + d / 2); g.closePath(); };
      g.save(); shape(); g.clip(); for (let k = 0; k < n; k++) { const l = k ? X(L[k]) : 0; g.fillStyle = map.col(k); g.fillRect(l, y, (k === n - 1 ? w : X(L[k + 1])) - l + 0.5, d); } g.restore(); shape(); g.stroke();
      g.fillStyle = g.strokeStyle = p.axis; g.lineWidth = 1; g.font = `12px ${p.font}`; let end = -99;
      L.forEach((v, i) => { const q = Math.round(X(v)) + 0.5, s = tsNum(v), m = g.measureText(s).width / 2; g.beginPath(); g.moveTo(q, y + d); g.lineTo(q, y + d + 4); g.stroke();
        if (q - m > end + 5) { g.fillText(s, Math.min(w - m, Math.max(m, q)), y + d + 16); end = q + m; } });
      if (hot && hot.v != null) { const i = bins.at(hot.v), q = i < 0 ? x - tip / 2 : i >= N ? x + W + tip / 2 + 2 : X(hot.v);
        g.strokeStyle = p.hot; g.lineWidth = 2; g.beginPath(); g.moveTo(q, 44); g.lineTo(q, y + d); g.stroke(); }
      g.textAlign = "left";
    };
    const draw = () => { if (!bins) return; const w = strip.clientWidth, h = strip.clientHeight, d = devicePixelRatio || 1;
      if (hc.width !== Math.round(w * d) || hc.height !== Math.round(h * d)) { hc.width = Math.round(w * d); hc.height = Math.round(h * d); } bars(hg, d, w, h); };

    // the bar under the cursor or finger lights its shapes on the map; on phones a second tap lets go
    const choose = i => { if (i === over) return; over = i; map.pick(i == null ? null : map.cells.filter(c => c.v != null && bins.at(c.v) === i)); };
    const find = e => { const { x, W, b } = frame(strip.clientWidth), q = e.clientX - hc.getBoundingClientRect().left;
      const i = q < x ? -1 : q > x + W ? bins.N : Math.min(bins.N - 1, Math.floor((q - x) / b)); return bins.a[i + 1] ? i : null; };
    hc.onpointermove = e => { if (e.pointerType === "mouse") choose(find(e)); };
    hc.onpointerleave = e => { if (e.pointerType === "mouse") choose(null); };
    hc.onclick = e => { if (e.pointerType === "mouse") return; const i = find(e); choose(i === over ? null : i); };

    // ---- the map ----
    // dark mode: the variable's own second colour map; when the reader picks another, the same direction if those two were equal, else turned
    const night = c => c === now.cmap ? now.dark : now.dark === now.cmap ? c : "";
    const words = () => { const c = tone + (back ? "_r" : ""); return { value: now.value, title: now.title, units: now.units, pool: pool(now), cmap: c, dark: night(c),
      classes: +count.value, breaks: how === "own" ? now.breaks : [], equal: how === "equal" }; };
    const show = () => { pick.value = vars.indexOf(now); colour.value = tone; flip.checked = back; kind.value = how; count.disabled = how === "own";
      kind.firstElementChild.hidden = kind.firstElementChild.disabled = now.breaks.length < 2; };
    const apply = () => { over = null; show(); map.set(words()); tally(); draw(); };
    const go = v => { if (!(v.group && v.group === now.group)) own(v);   // the dates of a group keep the reader's colours
      if (v.breaks.length > 1 && !now.breaks.length) how = "own"; else if (how === "own" && v.breaks.length < 2) how = "round"; now = v; apply(); };
    const O = JSON.parse(host.dataset.map); count.value = Math.min(10, Math.max(3, O.classes)); show();
    host.dataset.map = JSON.stringify(Object.assign(O, words()));
    const map = await datamap(host, { legend: false, draw, height: () => dlg.open ? host.clientHeight : O.auto && tsNarrow(host) ? Math.round(host.clientWidth * 1.05) : 0,   // phones have the height: about square there
      hot: () => { if (over != null) choose(null); draw(); },
      png: (paint, W, H) => { const h = 150, c = make("canvas", { width: W * 2, height: (H + h) * 2 }), q = c.getContext("2d"); paint(q, 2); bars(q, 2, W, h, H);
        q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = "destination-over"; q.fillStyle = tsBg(); q.fillRect(0, 0, c.width, c.height);
        tsSave(c.toDataURL("image/png"), `${O.name}-${now.value}.png`); } });
    body.append(map.ctl.row); tally(); draw(); new ResizeObserver(draw).observe(strip);
  };
  document.querySelectorAll(".datamaplab").forEach(el => start(el).catch(e => console.error("datamaplab:", e)));
})();
