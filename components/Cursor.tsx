"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/** A small emerald dot that trails the pointer and swells over interactive elements. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });
    const move = (e: PointerEvent) => {
      x(e.clientX); y(e.clientY);
      el.classList.add("on");
      const t = e.target as HTMLElement;
      el.classList.toggle("big", !!t.closest("a, button, [data-cursor]"));
    };
    const leave = () => el.classList.remove("on");
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    return () => { window.removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); };
  }, []);

  return <div ref={ref} className="cursor" aria-hidden="true" />;
}
