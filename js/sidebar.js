// Sidebar (layouts/partials/sidebar.html): the navbar button, stepping aside while the page is read, and the
// mark on the heading being read.
(() => {
  const root = document.documentElement, bar = document.getElementById("page-sidebar");
  const btn = document.getElementById("sidebar-toggle");
  if (!bar) return;

  // <html data-sidebar>: nothing = open; "closed" = by the reader in the navbar, remembered from page to page;
  // "away" = stepped aside, on this page only
  const float = document.getElementById("sidebar-float");   // the button above the go-to-top arrow (footer.html)
  const state = () => root.dataset.sidebar || "";
  const set = s => {
    if (s) root.dataset.sidebar = s; else delete root.dataset.sidebar;
    [btn, float].forEach(b => b?.setAttribute("aria-expanded", String(!s)));
  };
  const remember = () => { try { localStorage.setItem("sidebar", state() === "closed" ? "closed" : "open"); } catch {} };
  let held = "";   // the reader's own choice on this page, "open" or "away": it goes before stepping aside by itself
  const open = () => { held = "open"; set(""); remember(); fit(); mark(); };
  btn?.addEventListener("click", () => { if (state()) open(); else { set("closed"); remember(); } });
  float?.addEventListener("click", () => { if (state()) open(); else { held = "away"; set("away"); } });
  set(state());

  // stepping aside: it leaves when the arrow shows (300px down, goToTop.js) and is back when the end of the text
  // comes into view, or at the top. Not on a page with less than a window of text in between, nor while the
  // mouse or the keyboard is on it. Opened by the reader, it stays until the top of the page, where all starts
  // again; sent away at the end of the text, it stays away until the reader is back in the text.
  const end = document.querySelector("article .post-footer, article .page-nav"), text = document.querySelector("main article, .about-content");
  const aside = () => {
    const down = scrollY > 300;
    float?.classList.toggle("on", down);
    if (!down) held = "";
    if (state() === "closed" || !(end || text)) return;
    const away = state() === "away";
    const left = (end ? end.getBoundingClientRect().top : text.getBoundingClientRect().bottom) - innerHeight;   // still to scroll
    const reading = down && left > (away ? 0 : 150) && scrollY - 300 + left > innerHeight;
    if (reading && held === "away") held = "";
    if (reading === away || held || reading && (bar.matches(":hover") || bar.querySelector(":focus-visible"))) return;
    set(reading ? "away" : "");
  };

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
  const later = () => { queued ||= requestAnimationFrame(() => { queued = 0; mark(); aside(); }); };
  addEventListener("scroll", later, { passive: true });
  addEventListener("resize", later);
  mark();
  aside();
})();
