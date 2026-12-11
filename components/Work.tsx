"use client";

import { useEffect, useRef, useState } from "react";
import { WORK, type Work as Site } from "@/lib/data";
import { SiteCover } from "./Art";

const VW = 1440, VH = 900; // desktop viewport the live preview is rendered at, then scaled down

/** A scaled, non-interactive live preview of a site. Loads only when near the viewport. */
function LivePreview({ site }: { site: Site }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [near, setNear] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / VW));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "0px 1200px 400px 1200px" });
    io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);

  return (
    <div className="site-view" ref={box}>
      <SiteCover title={site.title} domain={site.domain} accent={site.accent} />
      {near && scale > 0 && (
        <iframe
          src={site.url}
          title={`Preview of ${site.title}`}
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
          sandbox="allow-scripts allow-same-origin"
          onLoad={() => setLoaded(true)}
          className={loaded ? "on" : ""}
          style={{ width: VW, height: VH, transform: `scale(${scale})` }}
        />
      )}
    </div>
  );
}

/** Pinned horizontal lookbook of live client sites (the pin itself lives in Animations).
 *  Each card opens the real website in a new tab. */
export default function Work() {
  return (
    <section className="lookbook" id="work">
      <div className="lb-pin">
        <div className="lb-head">
          <div>
            <span className="kicker">Selected work</span>
            <h2 className="h2" data-split>Studies in <em>software.</em></h2>
          </div>
          <p className="lead mut">Scroll to travel through the work. Select any card to visit the live site.</p>
        </div>
        <div className="lb-track">
          {WORK.map((p) => (
            <a className="frame" key={p.id} href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.title} (${p.domain}), opens in a new tab`} style={{ ["--accent" as string]: p.accent }}>
              <div className="frame-art">
                <div className="browser-bar" aria-hidden="true">
                  <i /><i /><i />
                  <span className="url">{p.domain}</span>
                </div>
                {p.preview ? <LivePreview site={p} /> : <div className="site-view"><SiteCover title={p.title} domain={p.domain} accent={p.accent} /></div>}
                <span className="view">Visit ↗</span>
              </div>
              <div className="frame-cap">
                <b>{p.id}</b>
                <div className="frame-text">
                  <h3>{p.title}</h3>
                  <span className="frame-meta">{p.kicker} · <em>{p.domain}</em></span>
                  {p.body && <p className="frame-body mut">{p.body}</p>}
                </div>
              </div>
            </a>
          ))}
          <div className="frame end">
            <p>Your product could be <em>frame {String(WORK.length + 1).padStart(2, "0")}.</em></p>
            <a className="btn solid" href="#contact">Start a project <span className="arr">→</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
