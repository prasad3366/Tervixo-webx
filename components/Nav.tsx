"use client";

import { useEffect, useState } from "react";
import { BrandLogo } from "./Art";

const LEFT = [["#services", "Services"], ["#work", "Work"], ["#process", "Process"]];
const RIGHT = [["#about", "Studio"], ["#pricing", "Pricing"]];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Header is always visible (sticky); it only gains a frosted background once scrolled.
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (open) window.__lenis?.stop(); else window.__lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`nav${scrolled ? " scrolled" : ""}`}>
        <nav className="nav-links" aria-label="Primary">
          {LEFT.map(([h, l]) => <a key={h} href={h} className="link-u">{l}</a>)}
        </nav>
        <a className="brand" href="#top" aria-label="Tervixo Webx home">
          <BrandLogo />
        </a>
        <div className="nav-links r">
          {RIGHT.map(([h, l]) => <a key={h} href={h} className="link-u">{l}</a>)}
          <a className="btn solid" href="#contact">Start a project</a>
        </div>
        <button className="menu-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="drawer" onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </header>
      <div className="drawer" id="drawer" aria-hidden={!open} inert={!open}>
        {[...LEFT, ...RIGHT, ["#contact", "Contact"]].map(([h, l], i) => (
          <a key={h} href={h} onClick={close}><em>0{i + 1}</em>{l}</a>
        ))}
      </div>
    </>
  );
}
