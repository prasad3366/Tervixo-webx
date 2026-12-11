"use client";

import { ADDONS, PLANS } from "@/lib/data";

/** Packages without public prices: each project gets a fixed written quote after a discovery call. */
export default function Pricing() {
  const pick = (plan: string) => window.dispatchEvent(new CustomEvent("tw-plan", { detail: plan }));

  return (
    <section className="band light" id="pricing">
      <div className="wrap">
        <div className="p-head">
          <div>
            <span className="kicker" data-reveal>Investment</span>
            <h2 className="h2" data-split style={{ marginTop: 24 }}>Transparent <em>packages.</em></h2>
            <p className="lead mut" data-reveal style={{ marginTop: 18 }}>Three ways to start. Every project gets a fixed written quote after a free discovery call.</p>
          </div>
        </div>
        <div className="plans">
          {PLANS.map((p, i) => (
            <div className={`plan${p.ft ? " ft" : ""}`} key={p.n} data-reveal={i * 0.1}>
              {p.ft && <span className="badge">Most chosen</span>}
              <h3>{p.n}</h3>
              <p className="mut" style={{ marginTop: 8 }}>{p.f}</p>
              <div className="time">Timeline · {p.t}</div>
              <ul>{p.l.map((x) => <li key={x}>{x}</li>)}</ul>
              <a className={`btn${p.ft ? " solid" : ""}`} href="#contact" onClick={() => pick(p.n)}>Discuss {p.n} <span className="arr">→</span></a>
            </div>
          ))}
        </div>
        <div className="addons">
          {ADDONS.map((a) => (
            <div className="addon" key={a.n} data-reveal>
              <h4>{a.n}</h4>
              <p className="mut">{a.p}</p>
              <a className="link-u addon-cta" href="#contact">Ask for a quote →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
