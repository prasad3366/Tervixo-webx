"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { introDelay } from "@/lib/intro";

gsap.registerPlugin(ScrollTrigger);

/** Wrap every word of an element in a mask span, keeping inline elements like <em> and <br>. */
function splitWords(root: HTMLElement): HTMLElement[] {
  if (root.dataset.splitDone) return [...root.querySelectorAll<HTMLElement>(".split-word")];
  root.dataset.splitDone = "1";
  const words: HTMLElement[] = [];
  const walk = (node: Node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? "").split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
          const mask = document.createElement("span");
          mask.className = "split-line";
          mask.style.display = "inline-block";
          mask.style.verticalAlign = "top";
          const inner = document.createElement("span");
          inner.className = "split-word";
          inner.textContent = part;
          mask.appendChild(inner);
          frag.appendChild(mask);
          words.push(inner);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && (child as Element).tagName !== "BR") {
        walk(child);
      }
    });
  };
  walk(root);
  return words;
}

/** Every scroll-driven animation lives here, created in document order so pin spacing
 *  is accounted for by the triggers below the pinned gallery. */
export default function Animations() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      document.documentElement.classList.add("reduced");
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => { el.textContent = el.dataset.count!; });
      return;
    }

    const ctx = gsap.context(() => {
      const delay = introDelay();

      // 1. Split headings: masked word rise.
      document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
        const words = splitWords(el);
        el.style.visibility = "visible";
        gsap.set(words, { yPercent: 115, rotate: 4 });
        const inHero = !!el.closest(".hero");
        gsap.to(words, {
          yPercent: 0, rotate: 0, duration: 1.3, ease: "expo.out", stagger: 0.06,
          delay: inHero ? delay : 0,
          scrollTrigger: inHero ? undefined : { trigger: el, start: "top 85%" },
        });
      });

      // 2. Fade-up blocks.
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        const inHero = !!el.closest(".hero");
        gsap.from(el, {
          y: 50, autoAlpha: 0, duration: 1.2, ease: "expo.out",
          delay: inHero ? delay + 0.5 + Number(el.dataset.reveal || 0) : Number(el.dataset.reveal || 0),
          scrollTrigger: inHero ? undefined : { trigger: el, start: "top 88%" },
        });
      });

      // 3. Count-up numbers.
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const o = { v: 0 };
        gsap.to(o, {
          v: target, duration: 2, ease: "power3.out",
          onUpdate: () => { el.textContent = Math.round(o.v).toString(); },
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      // 4. Services: each card recedes (soft blur + fade, no darkening) as the next one stacks over it.
      const worlds = gsap.utils.toArray<HTMLElement>(".world");
      worlds.forEach((card, i) => {
        const next = worlds[i + 1];
        if (!next) return;
        gsap.fromTo(card, { filter: "blur(0px)", opacity: 1 }, {
          scale: 0.94, filter: "blur(8px)", opacity: 0.55, ease: "none",
          scrollTrigger: { trigger: next, start: "top bottom", end: "top 96px", scrub: true },
        });
      });
      gsap.utils.toArray<HTMLElement>(".world-art svg").forEach((svg) => {
        gsap.fromTo(svg, { yPercent: -6, scale: 1.08 }, {
          yPercent: 6, scale: 1, ease: "none",
          scrollTrigger: { trigger: svg.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      // 5. Process chapters: progress bar + live counter.
      const chList = document.querySelector<HTMLElement>(".ch-list");
      const bar = document.querySelector<HTMLElement>(".ch-progress i");
      const counter = document.querySelector<HTMLElement>("[data-ch-count]");
      if (chList && bar && counter) {
        const items = chList.querySelectorAll(".ch");
        ScrollTrigger.create({
          trigger: chList, start: "top 60%", end: "bottom 60%", scrub: true,
          onUpdate: (st) => {
            gsap.set(bar, { scaleX: st.progress });
            const n = Math.min(items.length, Math.max(1, Math.ceil(st.progress * items.length)));
            counter.textContent = String(n).padStart(2, "0");
          },
        });
        items.forEach((it) => gsap.from(it, { autoAlpha: 0.25, duration: 0.6, scrollTrigger: { trigger: it, start: "top 70%", end: "top 50%", scrub: true } }));
      }

      // 6. Work lookbook: pinned horizontal travel on desktop.
      const mm = gsap.matchMedia();
      mm.add("(min-width: 861px)", () => {
        const pin = document.querySelector<HTMLElement>(".lb-pin");
        const track = document.querySelector<HTMLElement>(".lb-track");
        if (!pin || !track) return;
        const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: () => -dist(), ease: "none",
          scrollTrigger: { trigger: pin, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 },
        });
      });

      // 7. Generic parallax (data-parallax="-0.2" etc.).
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const amt = Number(el.dataset.parallax) * 100;
        gsap.fromTo(el, { yPercent: -amt }, { yPercent: amt, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });

      // 8. Campaign glow drifts with scroll.
      const camp = document.querySelector<HTMLElement>(".campaign");
      if (camp) {
        gsap.fromTo(camp, { "--py": "-12%" }, { "--py": "12%", ease: "none", scrollTrigger: { trigger: camp, start: "top bottom", end: "bottom top", scrub: true } });
      }

      // 9. Footer wordmark letters slide up.
      gsap.from(".f-big", { yPercent: 40, autoAlpha: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".f-big", start: "top 95%" } });
    });

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, []);

  return null;
}
