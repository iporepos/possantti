document.querySelectorAll('figure.frameslider').forEach(fig => {
  const frames = [...fig.querySelectorAll('.fs-frame')];
  const ticks = [...fig.querySelectorAll('.fs-tick')];
  const tag = fig.querySelector('.fs-tag');
  const track = fig.querySelector('.fs-track');
  const rail = fig.querySelector('.fs-rail');
  const thumb = fig.querySelector('.fs-thumb');
  const playBtn = fig.querySelector('.fs-play');
  const labels = frames.map(f => f.dataset.fsLabel);
  const n = frames.length;

  // Tick positions (0-100). "time" spacing places each tick by its real date,
  // so jumps in the series (e.g. missing satellite passes) show as gaps; any
  // label that isn't YYYY, YYYY-MM or YYYY-MM-DD falls back to even spacing.
  const toTime = (s) => {
    const m = /^(\d{4})(?:-(\d{1,2}))?(?:-(\d{1,2}))?$/.exec(s.trim());
    return m ? Date.UTC(+m[1], (+m[2] || 1) - 1, +m[3] || 1) : NaN;
  };
  const times = labels.map(toTime);
  const useTime = fig.dataset.fsSpacing !== 'even' && n > 1
    && times.every(Number.isFinite) && times[n - 1] > times[0];
  const pos = labels.map((_, i) => n === 1 ? 50
    : useTime ? (times[i] - times[0]) / (times[n - 1] - times[0]) * 100
    : i / (n - 1) * 100);
  ticks.forEach((t, i) => { t.style.left = pos[i] + '%'; });

  // Labels sit centred on their tick; one that would spill past the track
  // (the end labels) is nudged back inside just enough, so it keeps as much
  // room from its neighbour as it can. Then hide labels that would overlap
  // the previous visible one; the first and last always show. labels="ends"
  // keeps only the first and last, labels="none" hides them all.
  const labelMode = fig.dataset.fsLabels || 'auto';
  const fitLabels = () => {
    let lastRight = -Infinity;
    const boxes = ticks.map(t => t.querySelector('.fs-tick-label'));
    const bounds = track.getBoundingClientRect();
    boxes.forEach(b => { b.classList.remove('is-hidden'); b.style.transform = ''; });
    const rects = boxes.map(b => {
      const r = b.getBoundingClientRect();
      const shift = Math.max(0, bounds.left - r.left) - Math.max(0, r.right - bounds.right);
      if (shift) b.style.transform = `translateX(calc(-50% + ${shift}px))`;
      return { left: r.left + shift, right: r.right + shift };
    });
    const lastLeft = rects[n - 1].left;
    boxes.forEach((b, i) => {
      const r = rects[i];
      const edge = i === 0 || i === n - 1;
      if (labelMode === 'none'
        || (!edge && (labelMode === 'ends' || r.left < lastRight + 6 || r.right > lastLeft - 6))) {
        b.classList.add('is-hidden');
      } else {
        lastRight = r.right;
      }
    });
  };

  let current = Math.max(0, Math.min(n - 1, parseInt(fig.dataset.fsStart, 10) || 0));

  // Frame readiness: a frame counts as ready once it is downloaded and
  // decoded, so swapping to it can't flash a blank or half-drawn image.
  // A frame that fails to load also counts as ready, so play never stalls.
  const ready = frames.map(() => false);
  const warm = (j) => {
    const f = frames[j];
    if (f.dataset.fsWarm) return;
    f.dataset.fsWarm = '1';
    f.loading = 'eager';
    const done = () => { ready[j] = true; };
    f.decode().then(done, done);
  };
  const warmAll = () => frames.forEach((_, j) => warm(j));

  // Start fetching every frame shortly before the figure scrolls into view,
  // so the first pass of play already has its frames.
  new IntersectionObserver(([entry], obs) => {
    if (entry.isIntersecting) { warmAll(); obs.disconnect(); }
  }, { rootMargin: '400px 0px' }).observe(fig);

  const show = (i) => {
    current = (i + n) % n;
    frames.forEach((f, j) => f.classList.toggle('is-active', j === current));
    ticks.forEach((t, j) => t.classList.toggle('is-active', j === current));
    thumb.style.left = pos[current] + '%';
    if (tag) tag.textContent = labels[current];
    track.setAttribute('aria-valuenow', current + 1);
    track.setAttribute('aria-valuetext', labels[current]);
    // Warm the next frame so playback doesn't flash an unloaded image.
    warm((current + 1) % n);
  };

  // Next frame while playing. "restart" wraps from the last frame to the
  // first (time series); "bounce" reverses at either end (variable sliders).
  const bounce = fig.dataset.fsLoop === 'bounce';
  let dir = 1;
  // A frame still loading holds the current one for another tick instead of
  // swapping to a blank image (the first-pass glitch on a fresh page load).
  const advance = () => {
    if (bounce && (current + dir < 0 || current + dir > n - 1)) dir = -dir;
    const next = (current + dir + n) % n;
    if (!ready[next]) { warm(next); return; }
    show(next);
  };

  // Play: loops through the frames; any manual interaction stops it, and a
  // stop by the reader (userStopped) also ends autoplay for good.
  let timer = null;
  let userStopped = false;
  const stop = (byUser = true) => {
    clearInterval(timer);
    timer = null;
    if (byUser) userStopped = true;
    if (playBtn) playBtn.setAttribute('aria-pressed', 'false');
  };
  const start = (fromStart = true) => {
    if (timer) return;
    warmAll();
    if (fromStart && !bounce && current === n - 1) show(0);
    timer = setInterval(advance, parseInt(fig.dataset.fsInterval, 10) || 1000);
    if (playBtn) playBtn.setAttribute('aria-pressed', 'true');
  };
  if (playBtn) playBtn.addEventListener('click', () => (timer ? stop() : start()));

  // Autoplay: runs like a GIF while the figure is on screen and pauses
  // off-screen, until the reader stops it. Skipped under reduced motion.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (fig.dataset.fsAutoplay === 'true' && !reduceMotion && n > 1) {
    new IntersectionObserver(([entry]) => {
      if (userStopped) return;
      if (entry.isIntersecting) start(false);
      else stop(false);
    }, { threshold: 0.5 }).observe(fig);
  }

  // Track: pointer snaps to the nearest tick by position, not by index.
  const nearest = (clientX) => {
    const rect = rail.getBoundingClientRect();
    const pct = (clientX - rect.left) / rect.width * 100;
    let best = 0;
    pos.forEach((p, i) => { if (Math.abs(p - pct) < Math.abs(pos[best] - pct)) best = i; });
    return best;
  };

  let dragging = false;
  track.addEventListener('pointerdown', (e) => {
    stop();
    dragging = true;
    track.classList.add('is-dragging');
    track.setPointerCapture(e.pointerId);
    show(nearest(e.clientX));
  });
  track.addEventListener('pointermove', (e) => {
    if (dragging) {
      const i = nearest(e.clientX);
      if (i !== current) show(i);
    }
  });
  const endDrag = () => {
    dragging = false;
    track.classList.remove('is-dragging');
  };
  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);

  track.addEventListener('keydown', (e) => {
    const step = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key];
    if (step) show(Math.max(0, Math.min(n - 1, current + step)));
    else if (e.key === 'Home') show(0);
    else if (e.key === 'End') show(n - 1);
    else return;
    stop();
    e.preventDefault();
  });

  show(current);
  fitLabels();
  // Re-measure once the web font is in; fallback-font widths differ.
  if (document.fonts) document.fonts.ready.then(fitLabels);
  window.addEventListener('resize', fitLabels);
});
