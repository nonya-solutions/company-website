/* Scroll reveals. Elements are only hidden once this has run, so the page is
   complete without JavaScript and for people who prefer less motion. */
const TARGETS = ".section__head, .story__text > *, .values dl > *, .service, .items > li, .case, .faq details, .split__copy, .company > *, .director, .steps li, .cta > *, .shot";

export function initMotion() {
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach(({ target }, i) => {
      target.style.transitionDelay = `${i * 80}ms`;
      target.classList.add("is-visible");
      observer.unobserve(target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });

  document.querySelectorAll(TARGETS).forEach((el) => {
    // Leave anything already on or above the screen alone.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("reveal");
    observer.observe(el);
  });
}
