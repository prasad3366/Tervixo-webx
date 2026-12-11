"use client";

import { useEffect, useState } from "react";
import { BrandLogo } from "./Art";

/** Brand intro: letters rise out of blur, an emerald thread draws, then two curtains part.
 *  Plays once per browser session; afterwards it just fades away. */
export default function Preloader() {
  const [gone, setGone] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const already = document.documentElement.classList.contains("seen");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSeen(already || reduced);
    try { sessionStorage.setItem("tw-intro", "1"); } catch {}
    window.__lenis?.stop();
    const ms = already || reduced ? 400 : 3000;
    const t = setTimeout(() => { setGone(true); window.__lenis?.start(); }, ms);
    return () => clearTimeout(t);
  }, []);

  if (gone) return null;
  return (
    <div className={`loader${seen ? " skip-anim" : ""}`} aria-hidden="true">
      <div className="cur l" />
      <div className="cur r" />
      <div className="mark">
        <BrandLogo />
      </div>
    </div>
  );
}
