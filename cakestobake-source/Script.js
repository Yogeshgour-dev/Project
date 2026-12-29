const pics = [...document.querySelectorAll(".pic")];
const filters = document.querySelector(".filters");
const nav = document.querySelector("nav");
const hasGsap = window.gsap && window.ScrollTrigger;
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

// Gallery filters work even if GSAP fails to load
filters.hidden = false;
filters.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  filters
    .querySelectorAll("button")
    .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
  const cat = button.dataset.filter;
  pics.forEach((p) => (p.hidden = cat !== "all" && p.dataset.cat !== cat));
  if (!hasGsap) return;
  const shown = pics.filter((p) => !p.hidden);
  gsap.killTweensOf(shown);
  if (calm.matches) gsap.set(shown, { clearProps: "all" });
  else
    gsap.fromTo(
      shown,
      { autoAlpha: 0, y: 20 },
      { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.06, clearProps: "all" },
    );
  ScrollTrigger.refresh();
});

const shrink = () => nav.classList.toggle("small", window.scrollY > 40);
window.addEventListener("scroll", shrink, { passive: true });
shrink();

if (hasGsap) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    gsap
      .timeline({ defaults: { duration: 0.7, ease: "power3.out" } })
      .from(".hero .pill, .hero h1, .hero p, .cta, .badges", {
        autoAlpha: 0,
        y: 24,
        stagger: 0.1,
        clearProps: "all",
      })
      // Opacity only, so the CSS tilt and float on the photos stay intact
      .from(".collage img", { autoAlpha: 0, stagger: 0.15 }, 0.2);

    gsap.set(".pic", { autoAlpha: 0, y: 30 });
    ScrollTrigger.batch(".pic", {
      start: "top 90%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          autoAlpha: 1,
          y: 0,
          stagger: 0.1,
          overwrite: true,
          clearProps: "all",
        }),
    });
    return () => gsap.set(".pic", { clearProps: "all" });
  });
  window.addEventListener("load", () => ScrollTrigger.refresh());
}
