// Map of linked pages (`pagegraph` shortcode): SVG, one <a> per page. Lines pull like springs, dots push
// each other away, and the whole is stretched to fill the box; it cools down, then stops. The page being read
// stays in the centre. Of several quick starts, the one with the fewest crossings is kept.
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
    n.dot = el(n === here ? 'rect' : 'circle', 'pg-dot ' + n.area, n.el); // a square: you are here
  });
  // more connected = bigger; all a little smaller where the map is small
  const size = () => {
    const k = Math.min(1, Math.max(0.7, Math.sqrt(W * H / nodes.length) / 85));
    nodes.forEach(n => {
      n.r = (5 + 1.3 * Math.sqrt(n.near.size)) * k;
      const s = n.r * 0.9, set = n === here ? { x: -s, y: -s, width: 2 * s, height: 2 * s } : { r: n.r };
      Object.entries(set).forEach(([p, v]) => n.dot.setAttribute(p, v));
    });
  };
  // names above every dot and line
  nodes.forEach(n => {
    n.name = el('text', 'pg-name', svg);
    n.name.setAttribute('aria-hidden', 'true');
    n.short = n.title.length > 30 ? n.title.slice(0, 28).replace(/\s+\S*$/, '') + '…' : n.title;
  });
  const ranked = [...nodes].sort((p, q) => (q.url === O.here) - (p.url === O.here) || q.near.size - p.near.size || q.date.localeCompare(p.date));

  let W = 0, H = 0, heat = 1, raf = 0, active = null, held = null;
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
      const f = (d - room) / d * (link ? 0.06 : 0.03) * heat;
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

  const draw = () => {
    lines.forEach(l => { l.el.setAttribute('x1', l.a.x); l.el.setAttribute('y1', l.a.y); l.el.setAttribute('x2', l.b.x); l.el.setAttribute('y2', l.b.y); });
    nodes.forEach(n => n.el.setAttribute('transform', `translate(${n.x},${n.y})`));
    // names: the most connected pages, or the active one and its neighbours, wherever they fit
    const want = active ? [active, ...ranked.filter(n => active.near.has(n))] : ranked.slice(0, O.names), taken = [];
    const dots = nodes.map(n => [n.x - n.r, n.y - n.r, n.x + n.r, n.y + n.r, n]);
    const hit = (b, n) => taken.some(t => b[0] < t[2] && b[2] > t[0] && b[1] < t[3] && b[3] > t[1]) || dots.some(t => t[4] !== n && b[0] < t[2] && b[2] > t[0] && b[1] < t[3] && b[3] > t[1]);
    const solid = b => lines.some(l => l.link && Array.from({ length: 21 }, (_, i) => i / 20).some(t => {
      const x = l.a.x + t * (l.b.x - l.a.x), y = l.a.y + t * (l.b.y - l.a.y);
      return x > b[0] && x < b[2] && y > b[1] && y < b[3];
    }));
    nodes.forEach(n => { n.shown = false; });
    want.forEach(n => {
      const text = n === active ? n.title : n.short;
      if (n.text !== text || n.fitW !== W) { // measured once per text and width, cut word by word until it fits
        n.text = text; n.fitW = W;
        let t = text;
        n.name.textContent = t;
        while ((n.w = n.name.getComputedTextLength()) > W - 4 && t.includes(' ')) { t = t.replace(/\s+\S*$/, ''); n.name.textContent = t + '…'; }
      }
      // below, above, right or left of the dot, clear of dots, names and (if there is a choice) solid lines
      const mid = Math.max(n.w / 2 + 2, Math.min(W - n.w / 2 - 2, n.x)), side = n.r + 6 + n.w / 2;
      const off = n.w / 2 - 6, below = n.y + n.r + 15, above = n.y - n.r - 6;
      const spots = [[mid, below], [mid, above], [n.x + side, n.y + 5], [n.x - side, n.y + 5],
        [n.x + off, below], [n.x - off, below], [n.x + off, above], [n.x - off, above]]
        .map(([x, y]) => ({ x, y, b: [x - n.w / 2 - 3, y - 13, x + n.w / 2 + 3, y + 4] }))
        .filter(s => s.b[0] >= -2 && s.b[2] <= W + 2 && s.b[1] >= 0 && s.b[3] <= H);
      const free = spots.filter(s => !hit(s.b, n));
      const s = free.find(s => !solid(s.b)) || free[0] || (n === active ? spots.find(s => !solid(s.b)) || spots[0] : null);
      if (!s) return;
      n.name.setAttribute('x', s.x); n.name.setAttribute('y', s.y); taken.push(s.b); n.shown = true;
    });
    nodes.forEach(n => n.name.classList.toggle('on', n.shown));
  };
  const tick = () => { step(); draw(); raf = heat > 0.02 || held ? requestAnimationFrame(tick) : 0; };
  const warm = h => { heat = Math.max(heat, h); if (still) { while (heat > 0.02) step(); draw(); } else if (!raf) raf = requestAnimationFrame(tick); };

  const light = n => {
    active = n;
    svg.classList.toggle('lit', !!n);
    nodes.forEach(p => p.el.classList.toggle('on', p === n || !!n && n.near.has(p)));
    lines.forEach(l => l.el.classList.toggle('on', l.a === n || l.b === n));
    if (!raf) draw();
  };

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
      moved = true; held = n; n.x = from[2] + dx; n.y = from[3] + dy; inside(n);
      warm(0.4);
    });
    const drop = () => { from = null; if (held === n) { held = null; warm(0.3); if (!n.el.matches(':hover')) light(null); } };
    n.el.addEventListener('pointerup', drop);
    n.el.addEventListener('pointercancel', drop);
    n.el.addEventListener('click', e => { if (moved || tapped) e.preventDefault(); moved = tapped = false; });
  });
  box.addEventListener('pointerdown', e => { if (!e.target.closest('.pg-node')) light(null); });

  // first layout: mostly settled before it is seen, the last of it as movement; then again on a new width
  new ResizeObserver(() => {
    const w = box.clientWidth, h = box.clientHeight;
    if (!w || (w === W && h === H)) return;
    const first = !W;
    if (!first) nodes.forEach(n => { n.x *= w / W; n.y *= h / H; });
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
