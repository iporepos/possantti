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
  // The track runs from the first to the last frame, or over a wider from / to
  // range (e.g. from=2026 to=2026 for the whole year); `to` given as YYYY or
  // YYYY-MM means the end of that year or month. Frames never fall off the track.
  const parse = (s) => /^(\d{4})(?:-(\d{1,2}))?(?:-(\d{1,2}))?$/.exec((s || '').trim());
  const toTime = (s) => {
    const m = parse(s);
    return m ? Date.UTC(+m[1], (+m[2] || 1) - 1, +m[3] || 1) : NaN;
  };
  const endTime = (s) => {
    const m = parse(s);
    if (!m) return NaN;
    if (m[3]) return Date.UTC(+m[1], +m[2] - 1, +m[3]);
    return m[2] ? Date.UTC(+m[1], +m[2], 1) : Date.UTC(+m[1] + 1, 0, 1);
  };
  const times = labels.map(toTime);

  // Dates read as "10 Oct 2026" (pt-br "10 out 2026"), "Oct 2026" or "2026" on the tag, the tick
  // labels and for screen readers; other labels (variable names) stay as written. dates="iso"
  // keeps the labels as written.
  const lang = document.documentElement.lang || undefined;
  const mon = new Intl.DateTimeFormat(lang, { month: 'short', timeZone: 'UTC' });
  // short month without the trailing dot (pt-br "out.") and "Sep", as the charts write it (en-gb gives "Sept")
  const monthAbbr = (t) => mon.format(t).replace(/\.$/, '').replace(/^Sept$/, 'Sep');
  const readable = (s) => {
    const m = parse(s);
    if (!m) return s;
    const month = m[2] ? monthAbbr(Date.UTC(+m[1], +m[2] - 1, 1)) : '';
    return [m[3] ? +m[3] : '', month, m[1]].filter(Boolean).join(' ');
  };
  const shown = fig.dataset.fsDates === 'iso' ? labels : labels.map(readable);
  ticks.forEach((t, i) => { t.querySelector('.fs-tick-label').textContent = shown[i]; });
  const t0 = Math.min(times[0], toTime(fig.dataset.fsFrom) || Infinity);
  const t1 = Math.max(times[n - 1], endTime(fig.dataset.fsTo) || -Infinity);
  const useTime = fig.dataset.fsSpacing !== 'even' && n > 1
    && times.every(Number.isFinite) && t1 > t0;
  const pos = labels.map((_, i) => n === 1 ? 50
    : useTime ? (times[i] - t0) / (t1 - t0) * 100
    : i / (n - 1) * 100);
  ticks.forEach((t, i) => { t.style.left = pos[i] + '%'; });
  // the track's time window, for a chart drawn inside the figure (timelapse `series`)
  if (useTime) { fig.dataset.fsT0 = t0; fig.dataset.fsT1 = t1; }

  // Calendar axis (axis="month" | "year" | "auto"; spacing="time" only): regular
  // ticks hang below the rail at each month or year start, with the month or year
  // centred in its span, while the frame ticks point up, marking where there is
  // data (irregular photos, satellite passes). Data labels then show only the
  // current frame's full date, in the same row; axis labels under it step aside.
  // "auto" picks months for spans up to two years, years beyond.
  const axisMode = useTime ? (fig.dataset.fsAxis || '') : '';
  const axisLabels = [];
  if (axisMode) {
    fig.classList.add('has-axis');
    const yearly = axisMode === 'year' || (axisMode === 'auto' && t1 - t0 > 2 * 366 * 864e5);
    const at = (t) => (t - t0) / (t1 - t0) * 100;
    const add = (cls, left, text) => {
      const el = document.createElement('span');
      el.className = cls;
      el.style.left = left + '%';
      if (text !== undefined) el.textContent = text;
      el.setAttribute('aria-hidden', 'true');
      rail.insertBefore(el, thumb);
      return el;
    };
    const d0 = new Date(t0);
    let y = d0.getUTCFullYear();
    let m = yearly ? 0 : d0.getUTCMonth();
    let a = Date.UTC(y, m, 1);
    while (a < t1) {
      const b = yearly ? Date.UTC(y + 1, 0, 1) : Date.UTC(y, m + 1, 1);
      if (a >= t0) add('fs-axis-tick', at(a));
      // January shows the year, so a multi-year month axis stays readable.
      const text = yearly || m === 0 ? String(y) : monthAbbr(a);
      axisLabels.push(add('fs-axis-label', (at(Math.max(a, t0)) + at(Math.min(b, t1))) / 2, text));
      if (yearly || m === 11) { y += 1; m = 0; } else { m += 1; }
      a = b;
    }
    if (a === t1) add('fs-axis-tick', 100);
  }

  // Labels sit centred on their tick; one that would spill past the track
  // (the end labels) is nudged back inside just enough, so it keeps as much
  // room from its neighbour as it can. Then hide labels that would overlap
  // the previous visible one; the first and last always show. labels="ends"
  // keeps only the first and last, labels="none" hides them all, and
  // labels="active" shows only the current frame's label, moving with it;
  // labels="ends-active" adds the first and last, each dropped while the
  // active label would overlap it. With a calendar axis, any mode but "none"
  // acts as "active".
  const labelMode = fig.dataset.fsLabels || 'auto';
  const followsActive = axisMode ? labelMode !== 'none'
    : labelMode === 'active' || labelMode === 'ends-active';
  const clear = (r, a) => r.right + 6 < a.left || r.left - 6 > a.right;
  const onlyActive = () => {
    const boxes = ticks.map(t => t.querySelector('.fs-tick-label'));
    boxes.forEach((b, j) => b.classList.toggle('is-hidden', j !== current));
    const a = boxes[current].getBoundingClientRect();
    axisLabels.forEach(l => l.classList.toggle('is-hidden', !clear(l.getBoundingClientRect(), a)));
    if (labelMode !== 'ends-active' || axisMode) return;
    [0, n - 1].forEach(j => {
      if (j !== current && clear(boxes[j].getBoundingClientRect(), a)) boxes[j].classList.remove('is-hidden');
    });
  };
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
    // Axis labels: drop any that would overlap the previous one (narrow screens).
    let axisRight = -Infinity;
    axisLabels.forEach(l => {
      const r = l.getBoundingClientRect();
      const crowded = r.left < axisRight + 6;
      l.classList.toggle('is-crowded', crowded);
      if (!crowded) axisRight = r.right;
    });
    if (followsActive) { onlyActive(); return; }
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
    if (followsActive) onlyActive();
    if (tag) tag.textContent = shown[current];
    track.setAttribute('aria-valuenow', current + 1);
    track.setAttribute('aria-valuetext', shown[current]);
    // Warm the next frame so playback doesn't flash an unloaded image.
    warm((current + 1) % n);
    // Tell anything that follows this slider (a `timeseries follow="<id>"` chart) which frame is up.
    fig.dataset.fsIndex = current;
    fig.dispatchEvent(new CustomEvent('fs:change', { detail: { index: current, label: labels[current] } }));
  };

  // Next frame while playing. "restart" wraps from the last frame to the
  // first (timelapse); "bounce" reverses at either end (variable sliders).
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

  // ...and let it drive the slider back: a click on the chart jumps to the nearest frame.
  fig.addEventListener('fs:goto', (e) => {
    const i = e.detail && e.detail.index;
    if (i >= 0 && i < n && i !== current) { stop(); show(i); }
  });

  // The figure as a picture, for the GIF and the PNG (timeseries-chart.html): the photo with its date
  // tag, the chart when there is one, the slider with its labels and handle, and the credit, with a
  // margin around (the last date may stick out past the photo). Places, sizes and colours are read
  // from the page, k picture px to a page px. The buttons stay out: they do nothing in a picture.
  const PAD = 16;
  const stage = fig.querySelector('.fs-stage');
  fig.fsPicture = (photo, k) => {
    const css = getComputedStyle(document.documentElement);
    const font = css.getPropertyValue('--chart-font').trim() || 'sans-serif';
    const S = stage.getBoundingClientRect(), R = rail.getBoundingClientRect();
    const end = fig.querySelector('.fs-controls').getBoundingClientRect().bottom - S.top;
    const chartEl = fig.fsChart && fig.querySelector('.fs-chart');
    // without a chart the rail sits between two buttons: centre it, now that they are gone
    const dx = chartEl ? 0 : S.left + S.width / 2 - (R.left + R.width / 2);
    const X = (x) => (PAD + x - S.left) * k, Y = (y) => (PAD + y - S.top) * k;
    const cv = document.createElement('canvas'), g = cv.getContext('2d', { willReadFrequently: true });

    // the credit, on as many lines as it needs
    const small = `${12 * k}px ${font}`, words = (fig.querySelector('figcaption .credit')?.textContent || '').trim().split(/\s+/);
    const lines = [];
    g.font = small;
    words.filter(Boolean).forEach((w) => {
      const longer = lines.length ? `${lines[lines.length - 1]} ${w}` : w;
      if (lines.length && g.measureText(longer).width <= S.width * k) lines[lines.length - 1] = longer;
      else lines.push(w);
    });
    const foot = lines.length ? 14 + 16 * lines.length : 0;
    cv.width = Math.round((S.width + 2 * PAD) * k);
    cv.height = Math.round((PAD + end + foot + PAD) * k);
    g.fillStyle = getComputedStyle(document.body).backgroundColor;
    g.fillRect(0, 0, cv.width, cv.height);
    g.drawImage(photo, X(S.left), Y(S.top), S.width * k, S.height * k);
    g.textBaseline = 'middle';

    // the date tag, as on the page (.fs-tag: white caps on 55% black)
    if (tag) {
      const t = tag.textContent.trim().toUpperCase(), x = X(S.left), y = Y(S.top);
      g.font = small; g.letterSpacing = `${0.36 * k}px`;
      g.fillStyle = 'rgba(0, 0, 0, 0.55)'; g.fillRect(x + 10 * k, y + 10 * k, g.measureText(t).width + 20 * k, 20 * k);
      g.fillStyle = '#fff'; g.fillText(t, x + 20 * k, y + 20 * k);
      g.letterSpacing = '0px';
    }
    if (chartEl) {
      const r = chartEl.getBoundingClientRect();
      g.drawImage(fig.fsChart(k), X(r.left), Y(r.top), r.width * k, r.height * k);
    }

    // the slider: rail and ticks, labels, then the handle on top
    [rail, ...fig.querySelectorAll('.fs-tick, .fs-axis-tick')].forEach((el) => {
      const r = el.getBoundingClientRect();
      g.fillStyle = getComputedStyle(el).backgroundColor;
      g.fillRect(Math.round(X(r.left + dx)), Math.round(Y(r.top)), Math.max(1, Math.round(r.width * k)), Math.max(1, Math.round(r.height * k)));
    });
    g.textAlign = 'center';
    fig.querySelectorAll('.fs-tick-label, .fs-axis-label').forEach((el) => {
      const c = getComputedStyle(el), r = el.getBoundingClientRect();
      if (c.visibility === 'hidden') return;
      g.font = `${parseFloat(c.fontSize) * k}px ${font}`; g.fillStyle = c.color;
      g.fillText(el.textContent, X(r.left + r.width / 2 + dx), Y(r.top + r.height / 2));
    });
    g.textAlign = 'left';
    const h = thumb.getBoundingClientRect(), c = getComputedStyle(thumb);
    g.beginPath();
    g.roundRect(X(h.left + dx) + k / 2, Y(h.top) + k / 2, (h.width - 1) * k, (h.height - 1) * k, 2 * k);
    g.fillStyle = c.backgroundColor; g.fill();
    g.strokeStyle = c.color; g.lineWidth = k; g.stroke();

    g.font = small; g.fillStyle = css.getPropertyValue('--chart-axis').trim() || '#6b7886';
    lines.forEach((t, i) => g.fillText(t, X(S.left), (PAD + end + 14 + 16 * i + 8) * k));
    return cv;
  };

  // GIF download: that picture of every frame, at the play interval, looping. Built in the browser
  // with gifenc (static/js/vendor, loaded on first use), so it comes in the page's language and
  // theme. The chart hands over its canvas through fig.fsChart (timeseries-chart.html). Photos on
  // another host must allow it (a CORS rule there, e.g. R2), or the browser won't let the page read
  // them, and the reader gets a short note instead.
  let gifBusy = false;
  fig.fsGif = async (btn) => {
    if (gifBusy) return;
    gifBusy = true;
    const was = current, playing = !!timer, title = btn && btn.title;
    if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); btn.title = fig.dataset.fsGifBusy; }
    stop(false);
    try {
      const { GIFEncoder, quantize, applyPalette } = await import(fig.dataset.fsGif);
      // fresh copies, asked for with CORS (the page's own copies were fetched without it)
      const ims = await Promise.all(frames.map((f) => {
        const im = new Image(), u = f.currentSrc || f.src;
        const got = new Promise((ok, no) => { im.onload = () => ok(im); im.onerror = no; });   // a CORS refusal is an error
        if (new URL(u, location.href).origin !== location.origin) {
          im.crossOrigin = 'anonymous';
          im.src = u + (u.includes('?') ? '&' : '?') + 'export';
        } else im.src = u;
        return got;
      }));
      // size from the shortcode's gif= (width at most, the photo's own if smaller; colours). On 11 photos
      // with a chart (Guaíba): low 1.7 MB, mid 2.6 MB, hi 5.3 MB. k scales the page's px to the width, margin included.
      const [maxW, colours] = { low: [640, 128], mid: [800, 128], hi: [1080, 256] }[fig.dataset.fsGifRes] || [640, 128];
      const w = stage.getBoundingClientRect().width, k = Math.min(maxW / (w + 2 * PAD), ims[0].naturalWidth / w);
      const gif = GIFEncoder(), delay = parseInt(fig.dataset.fsInterval, 10) || 1000;
      for (let j = 0; j < n; j++) {
        show(j);
        const cv = fig.fsPicture(ims[j], k);
        const { data } = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height);   // throws if a photo wasn't readable
        const palette = quantize(data, colours);
        gif.writeFrame(applyPalette(data, palette), cv.width, cv.height, { palette, delay });
        await new Promise((r) => setTimeout(r));                          // keep the page responsive
      }
      gif.finish();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([gif.bytes()], { type: 'image/gif' }));
      a.download = fig.dataset.fsGifName + '.gif';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    } catch (err) {
      console.warn('frameslider GIF: the photos can\'t be read (no CORS rule on their host?).', err);
      alert(fig.dataset.fsGifError);
    } finally {
      show(was);
      if (playing) start(false);
      if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); btn.title = title; }
      gifBusy = false;
    }
  };
  const gifBtn = fig.querySelector('.fs-gif');
  if (gifBtn) gifBtn.addEventListener('click', () => fig.fsGif(gifBtn));

  show(current);
  fitLabels();
  // Re-measure once the web font is in; fallback-font widths differ.
  if (document.fonts) document.fonts.ready.then(fitLabels);
  window.addEventListener('resize', fitLabels);
});
