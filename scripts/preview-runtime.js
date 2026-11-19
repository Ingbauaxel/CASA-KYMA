// Interactividad mínima para la vista previa estática (sin el runtime de Next.js).
(function () {
  // Movimiento al hacer scroll (misma lógica que lib/scrollFx.ts)
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var els = document.querySelectorAll(".reveal, .reveal-group, .reveal-img, .reveal-lines, .stagger, .brand-spread");
  if (!reduce && "IntersectionObserver" in window) {
    var targets = new Map();
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        (targets.get(e.target) || []).forEach(function (t) { t.classList.add("is-visible"); });
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
    els.forEach(function (el) {
      var watch = el.classList.contains("reveal-img") && el.parentElement ? el.parentElement : el;
      targets.set(watch, (targets.get(watch) || []).concat([el]));
      io.observe(watch);
    });
  } else els.forEach(function (el) { el.classList.add("is-visible"); });
  if (!reduce) {
    var para = document.querySelectorAll("[data-parallax]");
    var fades = document.querySelectorAll("[data-hero-fade]");
    var raf = 0;
    var update = function () {
      raf = 0;
      var vh = window.innerHeight;
      para.forEach(function (el) {
        var speed = parseFloat(el.getAttribute("data-parallax") || "0.1");
        var r = (el.parentElement || el).getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var offset = r.top + r.height / 2 - vh / 2;
        el.style.setProperty("--py", (-offset * speed).toFixed(1) + "px");
      });
      var y = window.scrollY;
      fades.forEach(function (el) {
        el.style.opacity = String(1 - Math.min(1, y / (vh * 0.7)));
        el.style.translate = "0 " + (y * 0.35).toFixed(1) + "px";
      });
    };
    update();
    window.addEventListener("scroll", function () { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
    window.addEventListener("resize", function () { if (!raf) raf = requestAnimationFrame(update); });
  }

  // Header fijo y botón de WhatsApp
  var sticky = document.querySelector("[data-sticky]");
  var fab = document.querySelector("[data-fab]");
  function onScroll() {
    var show = window.scrollY > window.innerHeight * 0.85;
    if (sticky) {
      sticky.classList.toggle("translate-y-0", show);
      sticky.classList.toggle("-translate-y-full", !show);
      if (show) { sticky.removeAttribute("inert"); sticky.removeAttribute("aria-hidden"); }
      else { sticky.setAttribute("inert", ""); sticky.setAttribute("aria-hidden", "true"); }
    }
    if (fab) {
      ["opacity-100"].forEach(function (c) { fab.classList.toggle(c, show); });
      ["pointer-events-none", "translate-y-4", "opacity-0"].forEach(function (c) { fab.classList.toggle(c, !show); });
    }
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Sliders
  document.querySelectorAll("[data-slider]").forEach(function (root) {
    var slides = root.querySelectorAll("[data-slide]");
    var i = 0;
    function show(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) {
        s.classList.toggle("opacity-100", k === i);
        s.classList.toggle("opacity-0", k !== i);
      });
    }
    var prev = root.querySelector("[data-prev]"), next = root.querySelector("[data-next]");
    if (prev) prev.addEventListener("click", function () { show(i - 1); });
    if (next) next.addEventListener("click", function () { show(i + 1); });
    var x = null;
    root.addEventListener("pointerdown", function (e) { x = e.clientX; });
    root.addEventListener("pointerup", function (e) {
      if (x === null) return; var dx = e.clientX - x; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); x = null;
    });
  });

  // Menú móvil
  document.querySelectorAll("[data-menu-open]").forEach(function (btn) {
    var menu = document.getElementById(btn.getAttribute("aria-controls"));
    if (!menu) return;
    function close() { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; btn.focus(); }
    btn.addEventListener("click", function () {
      menu.hidden = false; btn.setAttribute("aria-expanded", "true"); document.body.style.overflow = "hidden";
      var f = menu.querySelector("a,button"); if (f) f.focus();
    });
    menu.querySelectorAll("[data-menu-close], a").forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) close(); });
  });
})();
