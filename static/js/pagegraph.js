// Map of linked pages (`pagegraph` shortcode): SVG, one <a> per page. Lines pull like springs, real links
// harder than shared tags, so linked pages sit closer; dots push
// each other away, and the whole is stretched to fill the box; it cools down, then stops. The page being read
// stays in the centre; with `start` (the sidebar), it is lit, with its name and neighbours, until another dot is hovered.
// Of several quick starts, the one with the fewest crossings is kept.
// Zoom with the wheel, the buttons, double click or pinch, drag the background to move; dots and names keep
// their size, so zooming in makes room for more names. The larger view moves the map into a dialog over the page.
document.querySelectorAll('.pagegraph').forEach(box => {
  const O = JSON.parse(box.querySelector('script').textContent);
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, cls, parent) => { const e = document.createElementNS(NS, tag); if (cls) e.setAttribute('class', cls); parent.append(e); return e; };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // real links all stay; of the tag lines, the strongest of each page (the newer page wins a tie)
  const keep = new Set(O.edges.filter(e => e.link));
  O.nodes.forEach((_, i) => O.edges.filter(e => !e.link && (e.a === i || e.b === i))
    .map(e => ({ e, date: O.nodes[e.a === i ? e.b : e.a].date }))
    .sort((p, q) => q.e.score - p.e.score || q.date.localeCompare(p.date))
    .slice(0, O.tags).forEach(p => keep.add(p.e)));
  let lines = [...keep].map(e => ({ a: O.nodes[e.a], b: O.nodes[e.b], link: e.link }));
  O.nodes.forEach(n => { n.near = new Set(); });
  lines.forEach(l => { l.a.near.add(l.b); l.b.near.add(l.a); });
  // from the page itself, only so many steps away (0: every page with a line)
  const here = O.nodes.find(n => n.url === O.here);
  let nodes = O.nodes.filter(n => n.near.size || n === here); // the page itself always shows
  if (O.steps) {
    const reach = new Set(here?.near.size ? [here] : []);
    for (let i = 0; i < O.steps; i++) [...reach].forEach(n => n.near.forEach(m => reach.add(m)));
    nodes = nodes.filter(n => reach.has(n));
  }
  if (!nodes.length) { box.closest('figure, .sb-map').hidden = true; return; }
  const reached = new Set(nodes);
  lines = lines.filter(l => reached.has(l.a) && reached.has(l.b));

  const svg = el('svg', '', box);
  lines.sort((p, q) => p.link - q.link).forEach(l => { l.el = el('line', 'pg-line' + (l.link ? ' link' : '') + (l.a === here || l.b === here ? ' mine' : ''), svg); });
  nodes.forEach(n => {
    n.el = el('a', 'pg-node' + (n.url === O.here ? ' here' : ''), svg);
    n.el.setAttribute('href', n.url);
    n.el.setAttribute('aria-label', n.title);
    if (n.url === O.here) n.el.setAttribute('aria-current', 'page');
    el('circle', 'pg-hit', n.el).setAttribute('r', 16); // easier to hit than the dot
    n.dot = el('circle', 'pg-dot ' + n.area, n.el);
  });
  // more connected = bigger; all a little smaller where the map is small
  const size = () => {
    const k = Math.min(1, Math.max(0.7, Math.sqrt(W * H / nodes.length) / 85));
    nodes.forEach(n => {
      n.r = (5 + 1.3 * Math.sqrt(n.near.size)) * k;
      n.dot.setAttribute('r', n.r);
    });
  };
  // names above every dot and line
  nodes.forEach(n => {
    n.name = el('text', 'pg-name', svg);
    n.name.setAttribute('aria-hidden', 'true');
    n.short = n.title.length > 30 ? n.title.slice(0, 28).replace(/\s+\S*$/, '') + '…' : n.title;
  });
  const ranked = [...nodes].sort((p, q) => (q.url === O.here) - (p.url === O.here) || q.near.size - p.near.size || q.date.localeCompare(p.date));

  let W = 0, H = 0, heat = 1, raf = 0, active = null, held = null, lit = null; // active: hovered or focused; lit: see mark()
  let z = 1, cx = 0, cy = 0, big = false; // the view: zoom, the point of the layout in its centre; big: in the dialog
  // dots on a spiral, in another order for each start
  const place = k => nodes.forEach((n, i) => {
    const s = (i * [1, 5, 11, 13, 17, 19, 23, 29][k % 8] + k) % nodes.length, a = s * 2.39996 + k, d = 0.42 * Math.sqrt((s + 0.5) / nodes.length);
    n.x = W * (0.5 + d * Math.cos(a)); n.y = H * (0.5 + d * Math.sin(a)); n.vx = n.vy = 0;
  });
  // how tangled a layout is: lines that cross (solid ones count more) and lines that run over a dot
  const tangle = () => {
    const side = (p, q, r) => (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
    let sum = 0;
    lines.forEach((l, i) => {
      for (let j = i + 1; j < lines.length; j++) {
        const m = lines[j];
        if (l.a === m.a || l.a === m.b || l.b === m.a || l.b === m.b) continue;
        if (side(l.a, l.b, m.a) * side(l.a, l.b, m.b) < 0 && side(m.a, m.b, l.a) * side(m.a, m.b, l.b) < 0) sum += l.link && m.link ? 12 : l.link || m.link ? 2 : 1;
      }
      const dx = l.b.x - l.a.x, dy = l.b.y - l.a.y, d2 = dx * dx + dy * dy || 1;
      nodes.forEach(n => {
        const t = ((n.x - l.a.x) * dx + (n.y - l.a.y) * dy) / d2;
        if (n !== l.a && n !== l.b && t > 0 && t < 1 && Math.hypot(n.x - l.a.x - t * dx, n.y - l.a.y - t * dy) < n.r + 2) sum += 6;
      });
    });
    return sum;
  };

  const step = rough => {
    // gravity balances the push of evenly spread dots over an oval as wide as the box, a little inside it
    const room = Math.sqrt(W * H / nodes.length), push = 0.05, pull = 1.1 * 2 * Math.PI * push / (W + H);
    nodes.forEach((p, i) => {
      p.vx += (W / 2 - p.x) * pull * H * heat; p.vy += (H / 2 - p.y) * pull * W * heat;
      for (let j = i + 1; j < nodes.length; j++) {
        const q = nodes[j], dx = p.x - q.x || 0.1, dy = p.y - q.y || 0.1, d2 = Math.max(dx * dx + dy * dy, 100);
        const f = push * room * room / d2 * heat;
        p.vx += dx * f; p.vy += dy * f; q.vx -= dx * f; q.vy -= dy * f;
        const d = Math.sqrt(d2), near = p.r + q.r + 10; // never touching, whatever the lines pull
        if (d < near) { const g = 0.5 * (near - d) / d; p.vx += dx * g; p.vy += dy * g; q.vx -= dx * g; q.vy -= dy * g; }
      }
    });
    lines.forEach(({ a, b, link }) => {
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
      const f = (link ? (d - room * 0.7) * 0.08 : (d - room) * 0.02) / d * heat;
      a.vx += dx * f; a.vy += dy * f; b.vx -= dx * f; b.vy -= dy * f;
    });
    // a dot keeps off the lines of others, which would seem to stop at it
    if (!rough) lines.forEach(({ a, b }) => {
      const dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy || 1;
      nodes.forEach(n => {
        if (n === a || n === b) return;
        const t = ((n.x - a.x) * dx + (n.y - a.y) * dy) / d2;
        if (t <= 0 || t >= 1) return;
        let ox = n.x - a.x - t * dx, oy = n.y - a.y - t * dy, d = Math.hypot(ox, oy);
        const gap = n.r + Math.min(14, room * 0.13);
        if (d >= gap) return;
        if (d < 0.01) { const l = Math.sqrt(d2); ox = -dy / l * 0.01; oy = dx / l * 0.01; d = 0.01; }
        const f = 0.35 * (gap - d) / d; // does not cool down with the rest
        n.vx += ox * f; n.vy += oy * f; a.vx -= ox * f * (1 - t); a.vy -= oy * f * (1 - t); b.vx -= ox * f * t; b.vy -= oy * f * t;
      });
    });
    nodes.forEach(n => {
      if (n === held) { n.vx = n.vy = 0; return; }
      n.vx *= 0.6; n.vy *= 0.6; n.x += n.vx; n.y += n.vy; inside(n);
    });
    // stretch the whole towards the edges, so no part of the box stays empty; with a page in the centre,
    // each side of it on its own
    if (!held && nodes.length > 2) [['x', 24, W - 24, W / 2], ['y', 22, H - 32, H / 2]].forEach(([k, from, to, mid]) => {
      const all = nodes.map(n => n[k]), lo = Math.min(...all), hi = Math.max(...all);
      if (hi - lo < 1) return;
      nodes.forEach(n => {
        const v = n[k];
        const goal = !here ? from + (v - lo) / (hi - lo) * (to - from)
          : v < mid ? mid - (mid - v) / (mid - lo) * (mid - from) : v > mid ? mid + (v - mid) / (hi - mid) * (to - mid) : v;
        n[k] += (goal - v) * 0.2 * heat;
      });
    });
    if (here && here !== held) { here.x = W / 2; here.y = H / 2; here.vx = here.vy = 0; }
    heat *= 0.985;
  };
  const inside = n => { n.x = Math.min(W - 14, Math.max(14, n.x)); n.y = Math.min(H - 28, Math.max(14, n.y)); };

  // a name in one row, or two for the page that is lit; what doesn't fit is cut at a word and ends in "…"
  const ROW = 16;
  const wrap = (n, text, most) => {
    const max = Math.min(W - 4, big ? 340 : O.start ? 200 : 250), words = text.split(' '), rows = [];
    const wide = t => { n.name.textContent = t; return n.name.getComputedTextLength(); };
    while (words.length && rows.length < most) {
      let row = words.shift();
      while (words.length && wide(row + ' ' + words[0]) <= max) row += ' ' + words.shift();
      rows.push(row);
    }
    if (words.length) {
      let row = rows.pop();
      while (wide(row + '…') > max && row.includes(' ')) row = row.replace(/\s+\S*$/, '');
      rows.push(row.replace(/[,:;.–-]+$/, '') + '…');
    }
    n.w = Math.max(...rows.map(wide));
    n.name.textContent = '';
    rows.forEach((row, i) => { const r = el('tspan', '', n.name); r.textContent = row; if (i) r.setAttribute('dy', ROW); });
  };

  const draw = () => {
    nodes.forEach(n => { n.X = (n.x - cx) * z + W / 2; n.Y = (n.y - cy) * z + H / 2; }); // on screen
    lines.forEach(l => { l.el.setAttribute('x1', l.a.X); l.el.setAttribute('y1', l.a.Y); l.el.setAttribute('x2', l.b.X); l.el.setAttribute('y2', l.b.Y); });
    nodes.forEach(n => n.el.setAttribute('transform', `translate(${n.X},${n.Y})`));
    // names: the most connected pages in view (more of them zoomed in, and in the larger view), or the active
    // one and its neighbours, wherever they fit, or only the page being read while it is lit
    const seen = n => n.X > -n.r && n.X < W + n.r && n.Y > -n.r && n.Y < H + n.r;
    const want = active ? [active, ...ranked.filter(n => active.near.has(n))] : lit ? [lit].filter(seen)
      : ranked.filter(n => seen(n) && !n.off).slice(0, Math.round((big ? Math.max(O.names, 12) : O.names) * z * z)), taken = [];
    const dots = nodes.map(n => [n.X - n.r, n.Y - n.r, n.X + n.r, n.Y + n.r, n]);
    const over = (b, t) => b[0] < t[2] && b[2] > t[0] && b[1] < t[3] && b[3] > t[1];
    const hit = (b, n) => taken.some(t => over(b, t)) || dots.some(t => t[4] !== n && over(b, t));
    const solid = b => lines.some(l => l.link && Array.from({ length: 21 }, (_, i) => i / 20).some(t => {
      const x = l.a.X + t * (l.b.X - l.a.X), y = l.a.Y + t * (l.b.Y - l.a.Y);
      return x > b[0] && x < b[2] && y > b[1] && y < b[3];
    }));
    nodes.forEach(n => { n.shown = false; });
    want.forEach(n => {
      const text = n === lit ? n.title : n.short, most = n === lit ? 2 : 1;
      if (n.text !== text || n.fitW !== W || n.most !== most) { // measured once per text, width and number of rows
        n.text = text; n.fitW = W; n.most = most;
        wrap(n, text, most);
      }
      // below, above, right or left of the dot, clear of dots, names and (if there is a choice) solid lines
      const mid = Math.max(n.w / 2 + 2, Math.min(W - n.w / 2 - 2, n.X)), side = n.r + 6 + n.w / 2;
      const more = (n.name.childNodes.length - 1) * ROW; // height of a second row; y is the first one's
      const off = n.w / 2 - 6, below = n.Y + n.r + 15, above = n.Y - n.r - 6 - more, level = n.Y + 5 - more / 2;
      const spots = [[mid, below], [mid, above], [n.X + side, level], [n.X - side, level],
        [n.X + off, below], [n.X - off, below], [n.X + off, above], [n.X - off, above],
        // the page that is lit always has its name: more places to choose from, sliding along its dot
        ...(n === lit ? [-1, -0.75, -0.5, -0.25, 0.25, 0.5, 0.75, 1].flatMap(k => [below, above].map(y => [Math.max(n.w / 2 + 2, Math.min(W - n.w / 2 - 2, n.X + k * off)), y])) : [])]
        .map(([x, y], k) => ({ x, y, k, b: [x - n.w / 2 - 3, y - 13, x + n.w / 2 + 3, y + 4 + more] }))
        .filter(s => s.b[0] >= -2 && s.b[2] <= W + 2 && s.b[1] >= 0 && s.b[3] <= H);
      const free = spots.filter(s => !hit(s.b, n));
      // with no free place, where it hides the least, its neighbours above all
      const cost = s => dots.reduce((c, t) => c + (t[4] !== n && over(s.b, t) ? n.near.has(t[4]) ? 100 : 1 : 0), solid(s.b) ? 3 : 0);
      let s = free.find(s => !solid(s.b)) || free[0] || (n === lit && spots.length ? spots.reduce((p, q) => cost(q) < cost(p) ? q : p) : null);
      // it keeps the place it had, unless that hides a neighbour more: no jumping about while the map settles
      if (n === lit) { const last = spots.find(s => s.k === n.spot); if (last && cost(last) - cost(s) < 50) s = last; n.spot = s?.k; }
      if (!s) return;
      n.name.setAttribute('y', s.y); n.name.childNodes.forEach(r => r.setAttribute('x', s.x)); taken.push(s.b); n.shown = true;
    });
    nodes.forEach(n => n.name.classList.toggle('on', n.shown));
  };
  const tick = () => { step(); draw(); raf = heat > 0.02 || held ? requestAnimationFrame(tick) : 0; };
  const warm = h => { heat = Math.max(heat, h); if (still) { while (heat > 0.02) step(); draw(); } else if (!raf) raf = requestAnimationFrame(tick); };

  // in the light: a dot, its neighbours and the lines between. The dot is the active one or, with `start`, the page
  // being read (`rest`: the others fade less), but not with a kind picked in the legend or in the larger view
  let pick = null;
  const home = O.start && here?.near.size ? here : null;
  const mark = () => {
    const n = lit = active || (pick || big ? null : home);
    svg.classList.toggle('lit', !!n);
    svg.classList.toggle('rest', !active);
    nodes.forEach(p => p.el.classList.toggle('on', p === n || !!n && n.near.has(p)));
    lines.forEach(l => l.el.classList.toggle('on', l.a === n || l.b === n));
  };
  const light = n => { active = n; mark(); if (!raf) draw(); };
  mark();

  nodes.forEach(n => {
    let from = null, moved = false, tapped = false;
    n.el.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch' && !held) light(n); });
    n.el.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch' && !held) light(null); });
    n.el.addEventListener('focus', () => { if (n.el.matches(':focus-visible')) light(n); });
    n.el.addEventListener('blur', () => { if (active === n) light(null); });
    n.el.addEventListener('dragstart', e => e.preventDefault());
    n.el.addEventListener('pointerdown', e => {
      moved = false;
      tapped = e.pointerType === 'touch' && active !== n; // a first tap shows the name, a second one opens
      if (e.button) return;
      from = [e.clientX, e.clientY, n.x, n.y];
      n.el.setPointerCapture(e.pointerId);
      if (tapped) light(n);
    });
    n.el.addEventListener('pointermove', e => {
      if (!from) return;
      const dx = e.clientX - from[0], dy = e.clientY - from[1];
      if (!moved && Math.hypot(dx, dy) < 5) return;
      moved = true; held = n; n.x = from[2] + dx / z; n.y = from[3] + dy / z; inside(n);
      warm(0.4);
    });
    const drop = () => { from = null; if (held === n) { held = null; warm(0.3); if (!n.el.matches(':hover')) light(null); } };
    n.el.addEventListener('pointerup', drop);
    n.el.addEventListener('pointercancel', drop);
    n.el.addEventListener('click', e => { if (moved || tapped) e.preventDefault(); moved = tapped = false; });
  });

  // ---- zoom and move ----
  const icon = d => `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  const tools = document.createElement('div');
  tools.className = 'pg-tools';
  box.append(tools);
  const face = (b, t, d) => { b.title = t; b.setAttribute('aria-label', t); b.innerHTML = icon(d); };
  const button = (t, d, onclick) => { const b = Object.assign(document.createElement('button'), { type: 'button', onclick }); face(b, t, d); tools.append(b); return b; };
  const LARGER = 'M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7', CLOSE = 'M6 6l12 12M18 6L6 18';
  const large = button(O.t.larger, LARGER, () => dlg?.open ? dlg.close() : open());
  button(O.t.in, 'M12 5v14M5 12h14', () => move(z * 1.8));
  button(O.t.out, 'M5 12h14', () => move(z / 1.8));
  const reset = button(O.t.reset, 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5', () => move(1));
  reset.hidden = true;
  // zoom about a point (X, Y on screen), then move by dx, dy; the centre of the view never leaves the map
  const move = (nz, X = W / 2, Y = H / 2, dx = 0, dy = 0) => {
    const ax = (X - W / 2) / z + cx, ay = (Y - H / 2) / z + cy;
    z = Math.min(6, Math.max(1, nz));
    cx = ax - (X + dx - W / 2) / z; cy = ay - (Y + dy - H / 2) / z;
    if (z === 1) { cx = W / 2; cy = H / 2; }
    cx = Math.min(W, Math.max(0, cx)); cy = Math.min(H, Math.max(0, cy));
    reset.hidden = z === 1;
    svg.style.touchAction = z > 1 ? 'none' : 'pan-y'; svg.style.cursor = z > 1 ? 'grab' : '';
    if (!raf) draw();
  };
  svg.style.touchAction = 'pan-y';
  const on = new Map(), pos = e => { const r = svg.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  svg.addEventListener('pointerdown', e => {
    if (e.target.closest('.pg-node')) return;
    light(null);
    on.set(e.pointerId, pos(e));
    if (z > 1 || on.size > 1) svg.setPointerCapture(e.pointerId);
  });
  svg.addEventListener('pointermove', e => {
    const o = on.get(e.pointerId);
    if (!o) return;
    const q = pos(e), two = [...on.keys()].find(i => i !== e.pointerId);
    if (two != null) { // pinch: zoom by the change in distance, move with the middle of the two fingers
      const t = on.get(two), d = p => Math.hypot(p[0] - t[0], p[1] - t[1]), m = p => [(p[0] + t[0]) / 2, (p[1] + t[1]) / 2];
      const a = m(o), b = m(q);
      move(z * d(q) / (d(o) || 1), ...a, b[0] - a[0], b[1] - a[1]);
    } else if (z > 1) move(z, ...o, q[0] - o[0], q[1] - o[1]);
    on.set(e.pointerId, q);
  });
  ['pointerup', 'pointercancel'].forEach(t => svg.addEventListener(t, e => on.delete(e.pointerId)));
  svg.addEventListener('dblclick', e => { if (!e.target.closest('.pg-node')) move(z * 2, ...pos(e)); });
  // the wheel zooms where the cursor is. On the page it leaves the scroll alone in two cases: a scroll already
  // under way that carries the map under the cursor, and scrolling down (zooming out) when the whole map is in view
  let rolled = 0, zoomed = 0;
  addEventListener('scroll', () => { rolled = performance.now(); }, { passive: true });
  svg.addEventListener('wheel', e => {
    const now = performance.now(), dy = e.deltaY * (e.deltaMode ? 30 : 1);
    if (!e.ctrlKey && !e.metaKey && !big) { if (now - rolled < 250) return; if (z === 1 && dy > 0 && now - zoomed > 400) return; }
    e.preventDefault(); if (z > 1 || dy < 0) zoomed = now;
    move(z * Math.exp(-Math.max(-150, Math.min(150, dy)) / 350), ...pos(e));
  }, { passive: false });

  // ---- one kind of page in colour, the others grey: the legend's dots are buttons; again = all in colour ----
  const picks = [...(box.nextElementSibling?.matches('.pg-key') ? box.nextElementSibling.querySelectorAll('.pg-pick') : [])];
  picks.forEach(b => b.addEventListener('click', () => {
    pick = pick === b.dataset.area ? null : b.dataset.area;
    picks.forEach(p => { p.setAttribute('aria-pressed', p.dataset.area === pick); p.classList.toggle('off', !!pick && p.dataset.area !== pick); });
    nodes.forEach(n => { n.off = !!pick && n.area !== pick; n.el.classList.toggle('off', n.off); });
    lines.forEach(l => l.el.classList.toggle('off', l.a.off || l.b.off));
    mark();
    if (!raf) draw();
  }));

  // ---- larger view: the map and its legend moved into a dialog over the page, and back ----
  let dlg = null, spot = null;
  const open = () => {
    const key = box.nextElementSibling?.matches('.pg-key') ? box.nextElementSibling : null, r = box.getBoundingClientRect();
    spot = document.createElement('div'); // holds their place, so the page doesn't jump
    spot.style.height = (key ? key.getBoundingClientRect().bottom : r.bottom) - r.top + 'px';
    box.before(spot);
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'pg-full';
      dlg.setAttribute('aria-label', box.getAttribute('aria-label'));
      dlg.addEventListener('close', () => {
        big = false; mark(); spot.replaceWith(...dlg.children); dlg.remove();
        face(large, O.t.larger, LARGER); large.focus({ preventScroll: true });
      });
    }
    dlg.append(box, ...(key ? [key] : []));
    document.body.append(dlg);
    big = true; mark(); face(large, O.t.close, CLOSE);
    dlg.showModal();
  };

  // first layout: mostly settled before it is seen, the last of it as movement; then again on a new width
  new ResizeObserver(() => {
    const w = box.clientWidth, h = box.clientHeight;
    if (!w || (w === W && h === H)) return;
    const first = !W;
    if (first) { cx = w / 2; cy = h / 2; }
    else { nodes.forEach(n => { n.x *= w / W; n.y *= h / H; }); cx *= w / W; cy *= h / H; }
    W = w; H = h; size();
    if (first) {
      let best = Infinity, at;
      for (let k = 0; k < 12; k++) {
        place(k); heat = 1;
        for (let i = 0; i < 80; i++) step(true);
        const t = tangle();
        if (t < best) { best = t; at = nodes.map(n => [n.x, n.y]); }
      }
      nodes.forEach((n, i) => { [n.x, n.y] = at[i]; n.vx = n.vy = 0; });
      heat = 0;
    }
    warm(0.4); draw();
  }).observe(box);
  // the site font may arrive after the first names: measure them again
  document.fonts?.addEventListener('loadingdone', () => { nodes.forEach(n => { n.text = null; }); if (W) draw(); });
});
