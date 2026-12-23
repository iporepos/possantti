// album shortcode (layouts/shortcodes/album.html): photos side by side in a horizontally
// scrolling track that snaps to one photo at a time, so touch swipes are native; arrows,
// dots and the keyboard step through the same scroll position.
document.querySelectorAll('figure.album').forEach(fig => {
  const track = fig.querySelector('.album-track');
  const slides = [...track.children];
  const n = slides.length;
  const prev = fig.querySelector('.album-prev');
  const next = fig.querySelector('.album-next');
  const dots = [...fig.querySelectorAll('.album-dot')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Frame shape: ratio="w:h", else the first photo's own shape once it loads.
  const ratio = fig.dataset.albumRatio;
  if (ratio && ratio !== 'auto') {
    track.style.aspectRatio = ratio.replace(':', ' / ');
  } else {
    const first = slides[0].querySelector('img');
    const shape = () => {
      if (first.naturalWidth) track.style.aspectRatio = `${first.naturalWidth} / ${first.naturalHeight}`;
    };
    if (first.complete) shape(); else first.addEventListener('load', shape, { once: true });
  }

  // Dots, as on Instagram: up to 5 photos all full size; past that a window of 3 full-size dots
  // that slides to keep the photo shown, then a smaller and a tiny dot on each side, the rest hidden.
  const FULL = 3;
  const SIZES = ['', 's', 'xs'];
  let win = 0;
  const sizeDots = () => {
    if (current < win) win = current;
    else if (current > win + FULL - 1) win = current - FULL + 1;
    dots.forEach((d, i) => {
      const out = n <= 5 ? 0 : i < win ? win - i : Math.max(0, i - (win + FULL - 1));
      d.dataset.size = SIZES[out] ?? 'off';
    });
  };

  let current = 0;
  const update = () => {
    current = Math.max(0, Math.min(n - 1, Math.round(track.scrollLeft / track.clientWidth)));
    dots.forEach((d, i) => d.classList.toggle('is-active', i === current));
    sizeDots();
    if (prev) prev.hidden = current === 0;
    if (next) next.hidden = current === n - 1;
  };
  const go = (i, smooth = !reduceMotion) => {
    const j = Math.max(0, Math.min(n - 1, i));
    track.scrollTo({ left: j * track.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
  };

  let frame = 0;
  track.addEventListener('scroll', () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  }, { passive: true });
  track.addEventListener('scrollend', update);   // settle the counter once a swipe or step ends
  if (prev) prev.addEventListener('click', () => go(current - 1));
  if (next) next.addEventListener('click', () => go(current + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  track.addEventListener('keydown', (e) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (step) go(current + step);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(n - 1);
    else return;
    e.preventDefault();
  });
  // Keep the same photo in view when the width changes (window resize, phone rotation).
  window.addEventListener('resize', () => go(current, false));

  const start = parseInt(fig.dataset.albumStart, 10) || 0;
  if (start) requestAnimationFrame(() => { go(start, false); update(); });
  update();
});
