import { gsap, ScrollTrigger } from "./gsap";
import { EASE_GSAP } from "./transitions";

/** Generic scroll reveals: [data-reveal] fades/rises, [data-reveal-stagger] children stagger, [data-clip] clip-path wipes. */
export function initReveals(root: HTMLElement) {
  const restore: (() => void)[] = [];
  const ctx = gsap.context(() => {
    autoMotion(root, restore);
    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
      gsap.from(el, {
        y: 32, opacity: 0, duration: 0.9, ease: EASE_GSAP,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });
    gsap.utils.toArray<HTMLElement>("[data-reveal-stagger]").forEach((el) => {
      gsap.from(Array.from(el.children), {
        y: 28, opacity: 0, duration: 0.8, ease: EASE_GSAP, stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
    });
    gsap.utils.toArray<HTMLElement>("[data-mask]").forEach((el) => {
      gsap.from(el.querySelectorAll("[data-mask-line]"), {
        yPercent: 105, duration: 1, ease: EASE_GSAP, stagger: 0.1,
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
    });
    gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
      gsap.fromTo(el, { clipPath: "inset(8% 6% 8% 6% round 16px)" }, {
        clipPath: "inset(0% 0% 0% 0% round 8px)", ease: "none",
        scrollTrigger: { trigger: el, start: "top 95%", end: "top 35%", scrub: true },
      });
    });
    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
      const amt = parseFloat(el.dataset.parallax || "40");
      gsap.fromTo(el, { y: -amt }, { y: amt, ease: "none",
        scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
    });
  }, root);
  ScrollTrigger.refresh();
  return () => { ctx.revert(); restore.forEach((f) => f()); };
}

const SKIP = "[data-reveal],[data-mask],[data-reveal-stagger],[data-hero-line],[data-hero-copy],[data-hero-card],[data-no-auto]";
const CHROME = "nav,header,footer";
const ok = (el: Element) => !el.closest(SKIP) && !el.closest(CHROME);

/** Splits a heading made only of text and <br> into masked words so they can rise one by one. */
function splitWords(el: HTMLElement, restore: (() => void)[]): HTMLElement[] | null {
  if (el.dataset.split) return null;
  const nodes = Array.from(el.childNodes);
  if (!nodes.every((n) => n.nodeType === 3 || (n as HTMLElement).tagName === "BR")) return null;
  const original = el.innerHTML;
  el.dataset.split = "1";
  el.innerHTML = "";
  const inner: HTMLElement[] = [];
  nodes.forEach((n) => {
    if (n.nodeType !== 3) { el.appendChild(document.createElement("br")); return; }
    (n.textContent || "").split(/\s+/).filter(Boolean).forEach((w, i, a) => {
      const o = document.createElement("span"); o.style.cssText = "display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.14em;margin-bottom:-.14em";
      const i2 = document.createElement("span"); i2.style.display = "inline-block"; i2.textContent = w; o.appendChild(i2); el.appendChild(o);
      if (i < a.length - 1) el.appendChild(document.createTextNode(" "));
      inner.push(i2);
    });
    el.appendChild(document.createTextNode(" "));
  });
  restore.push(() => { el.innerHTML = original; delete el.dataset.split; });
  return inner;
}

/** Automatic motion for every page inside <RevealRoot>: headings, copy, cards, product media and ambient float. */
function autoMotion(root: HTMLElement, restore: (() => void)[]) {
  // headings — word-by-word rise (h1 plays on load)
  root.querySelectorAll<HTMLElement>("h1,h2,h3").forEach((h) => {
    if (!ok(h) || h.closest(".kx-card")) return;
    const words = splitWords(h, restore);
    const targets = words ?? [h];
    gsap.set(targets, words ? { yPercent: 115 } : { y: 24, opacity: 0 });
    const to = words ? { yPercent: 0, duration: 1, ease: "power4.out", stagger: 0.06 } : { y: 0, opacity: 1, duration: 0.9, ease: EASE_GSAP };
    if (h.tagName === "H1") gsap.to(targets, { ...to, delay: 0.15 });
    else ScrollTrigger.create({ trigger: h, start: "top 90%", once: true, onEnter: () => { gsap.to(targets, to); } });
  });

  // copy
  const copy = Array.from(root.querySelectorAll<HTMLElement>("p,.eyebrow,.kx-lede")).filter((e) => ok(e) && !e.closest(".kx-card,.kx-media"));
  if (copy.length) {
    gsap.set(copy, { y: 22, opacity: 0 });
    ScrollTrigger.batch(copy, { start: "top 92%", once: true, onEnter: (b) => { gsap.to(b, { y: 0, opacity: 1, duration: 0.9, ease: EASE_GSAP, stagger: 0.08 }); } });
  }

  // cards
  const cards = Array.from(root.querySelectorAll<HTMLElement>(".kx-card")).filter(ok);
  if (cards.length) {
    gsap.set(cards, { y: 44, opacity: 0, scale: 0.97 });
    ScrollTrigger.batch(cards, { start: "top 92%", once: true, onEnter: (b) => { gsap.to(b, { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out", stagger: 0.12, clearProps: "transform" }); } });
  }

  // product media — pop in, then its rows / lines / bars play in sequence
  Array.from(root.querySelectorAll<HTMLElement>(".kx-media")).filter((m) => !m.closest(SKIP)).forEach((m) => {
    const rows = m.querySelectorAll(".kx-row"), lines = m.querySelectorAll("pre > span"), bars = m.querySelectorAll(".kx-bar");
    gsap.set(m, { y: 56, opacity: 0, scale: 0.94 });
    gsap.set(rows, { x: -18, opacity: 0 }); gsap.set(lines, { x: -10, opacity: 0 }); gsap.set(bars, { scaleY: 0, transformOrigin: "50% 100%" });
    ScrollTrigger.create({ trigger: m, start: "top 92%", once: true, onEnter: () => {
      const tl = gsap.timeline();
      tl.to(m, { y: 0, opacity: 1, scale: 1, duration: 1.2, ease: "power3.out" })
        .to(rows, { x: 0, opacity: 1, duration: 0.6, ease: "power2.out", stagger: 0.14 }, 0.5)
        .to(lines, { x: 0, opacity: 1, duration: 0.5, ease: "power2.out", stagger: 0.16 }, 0.5)
        .to(bars, { scaleY: 1, duration: 0.8, ease: "power3.out", stagger: 0.07 }, 0.45);
    } });
  });

  // ambient float (hero frames)
  root.querySelectorAll<HTMLElement>("[data-float]").forEach((el) => {
    gsap.to(el, { y: `-=${parseFloat(el.dataset.float || "8")}`, duration: 2.6 + Math.random(), ease: "sine.inOut", yoyo: true, repeat: -1 });
  });
}
