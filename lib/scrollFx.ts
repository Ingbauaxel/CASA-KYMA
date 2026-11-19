/**
 * Movimiento al hacer scroll, sin librerías:
 *  - Revela elementos (.reveal, .reveal-group, .reveal-img, .reveal-lines, .stagger, .brand-spread) al entrar al viewport.
 *  - Parallax: [data-parallax="0.1"] se desplaza según su distancia al centro de la pantalla.
 *  - [data-hero-fade] se desvanece y sube al bajar desde la portada.
 * El mismo código se usa en la vista previa estática (scripts/preview-runtime.js).
 */
export function initScrollFx(): () => void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sel = ".reveal, .reveal-group, .reveal-img, .reveal-lines, .stagger, .brand-spread";
  const els = Array.from(document.querySelectorAll<HTMLElement>(sel)).filter((el) => !el.classList.contains("is-visible"));
  let io: IntersectionObserver | null = null;
  if (reduce || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
  } else {
    // Un elemento recortado con clip-path cuenta como invisible para IntersectionObserver,
    // así que .reveal-img se observa a través de su contenedor.
    const targets = new Map<Element, HTMLElement[]>();
    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          targets.get(e.target)?.forEach((t) => t.classList.add("is-visible"));
          io?.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    els.forEach((el) => {
      const watch = el.classList.contains("reveal-img") && el.parentElement ? el.parentElement : el;
      targets.set(watch, [...(targets.get(watch) ?? []), el]);
      io!.observe(watch);
    });
  }

  if (reduce) return () => io?.disconnect();

  const para = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
  const fades = Array.from(document.querySelectorAll<HTMLElement>("[data-hero-fade]"));
  let raf = 0;
  const update = () => {
    raf = 0;
    const vh = window.innerHeight;
    for (const el of para) {
      const speed = parseFloat(el.dataset.parallax || "0.1");
      const host = el.parentElement ?? el;
      const r = host.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const offset = r.top + r.height / 2 - vh / 2;
      el.style.setProperty("--py", `${(-offset * speed).toFixed(1)}px`);
    }
    const y = window.scrollY;
    for (const el of fades) {
      const p = Math.min(1, y / (vh * 0.7));
      el.style.opacity = String(1 - p);
      el.style.translate = `0 ${(y * 0.35).toFixed(1)}px`;
    }
  };
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  return () => {
    io?.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    cancelAnimationFrame(raf);
  };
}
