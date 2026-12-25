// Sidebar (layouts/partials/sidebar.html): the navbar button, and the mark on the heading being read.
(() => {
  const root = document.documentElement, bar = document.getElementById("page-sidebar");
  const btn = document.getElementById("sidebar-toggle");
  if (!bar) return;

  // the button: open unless the reader closed it; remembered from page to page
  const closed = () => root.dataset.sidebar === "closed";
  const sync = () => btn?.setAttribute("aria-expanded", String(!closed()));
  btn?.addEventListener("click", () => {
    if (closed()) delete root.dataset.sidebar; else root.dataset.sidebar = "closed";
    try { localStorage.setItem("sidebar", closed() ? "closed" : "open"); } catch {}
    sync();
    if (!closed()) { fit(); mark(); }
  });
  sync();

  // the current heading: the last one that has passed under the navbar
  const here = bar.querySelector(".sb-here"), box = bar.querySelector(".sb-lists");
  const fold = here?.querySelector("details");
  const links = here ? [...here.querySelectorAll("li a")] : [];
  const heads = links.map(a => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  if (links.length > 14) here.classList.add("fold");                  // long pages: only the open part shows its sub-headings
  let on = null;
  const mark = () => {
    if (!links.length || !bar.getClientRects().length) return;
    let at = -1;
    heads.forEach((h, i) => { if (h && h.getBoundingClientRect().top < 90) at = i; });
    if (at >= 0 && innerHeight + scrollY >= root.scrollHeight - 4) at = links.length - 1;   // the end of the page
    const next = links[at] || null;
    if (next === on) return;
    here.querySelectorAll(".on, .open").forEach(e => e.classList.remove("on", "open"));
    links.forEach(a => a.removeAttribute("aria-current"));
    on = next;
    if (!on) return;
    on.classList.add("on");
    on.setAttribute("aria-current", "true");
    for (let li = on.closest("li"); li && here.contains(li); li = li.parentElement.closest("li")) li.classList.add("open");
    show();
  };
  // keep it in sight when the bar itself scrolls (never the page)
  const show = () => {
    if (!on || !fold.open) return;
    const a = on.getBoundingClientRect(), b = box.getBoundingClientRect();
    if (a.top < b.top || a.bottom > b.bottom) box.scrollTop += a.top - b.top - b.height / 3;
  };
  fold?.addEventListener("toggle", show);

  // the outline is open if it, the related pages and the map all fit in the window, folded if not;
  // once the reader folds or unfolds it, it stays that way
  let chosen = false;
  const fit = () => {
    if (chosen || !fold?.getClientRects().length || !bar.querySelector(".sb-map")) return;
    fold.open = true;
    if (box.scrollHeight > box.clientHeight + 1) fold.open = false;
  };
  fold?.querySelector("summary").addEventListener("click", () => { chosen = true; });
  addEventListener("resize", fit);
  document.fonts?.ready.then(fit);
  fit();
  let queued = 0;
  const later = () => { queued ||= requestAnimationFrame(() => { queued = 0; mark(); }); };
  addEventListener("scroll", later, { passive: true });
  addEventListener("resize", later);
  mark();
})();
