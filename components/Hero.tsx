"use client";

import { BrandQuote } from "./Art";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function Hero() {
  return (
    <section className="hero" id="top">
      <HeroScene />
      <div className="hero-grain" />
      <div className="hero-inner">
        <div data-reveal="0"><BrandQuote className="hero-quote" /></div>
        <h1 data-split>
          Your Vision.<br />Our Tech.<br /><em>We Grow Together.</em>
        </h1>
        <div className="hero-foot">
          <p className="lead" data-reveal="0.15">
            Tervixo Webx designs and engineers web apps, business websites, mobile apps, SaaS and AI automation. A small senior team, building software you can grow on.
          </p>
          <div className="hero-cta" data-reveal="0.3">
            <a className="btn solid" href="#contact">Start a project <span className="arr">→</span></a>
            <a className="btn" href="#work">See our work</a>
          </div>
        </div>
      </div>
      <div className="scroll-cue">Scroll</div>
    </section>
  );
}
