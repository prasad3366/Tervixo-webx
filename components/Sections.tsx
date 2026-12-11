import { CONTACT, SERVICES, STATS, STEPS, TECH, WHY } from "@/lib/data";
import { BrandLogo } from "./Art";
import ServiceArt from "./ServiceArt";

export function Marquee() {
  const items = [...TECH, ...TECH];
  return (
    <div className="marquee" aria-label="Technologies we work with">
      <div className="marquee-track">
        {items.map((t, i) => <span key={i} aria-hidden={i >= TECH.length}>{t}</span>)}
      </div>
    </div>
  );
}

export function Story() {
  return (
    <section className="band light" id="about">
      <div className="wrap story">
        <div>
          <span className="kicker" data-reveal>Our story</span>
          <h2 className="h2" data-split style={{ marginTop: 24 }}>A small group that builds <em>big things.</em></h2>
        </div>
        <div className="story-body mut">
          <p data-reveal>Tervixo Webx started with a simple frustration: too many businesses pay for software that looks fine on launch day and falls apart a year later. We started the studio to do it the other way round.</p>
          <p data-reveal="0.1"><strong>We are engineers first.</strong> Our team has built enterprise backends, government-scale systems and AI-powered platforms, and we bring the same architecture discipline to a ten-page business site as to a SaaS product.</p>
          <div className="vm" data-reveal="0.2">
            <div><span className="kicker">Vision</span><p>To be the product partner ambitious Indian and global businesses trust with their most important software.</p></div>
            <div><span className="kicker">Mission</span><p>Fast, beautiful, scalable products, with fixed prices, honest timelines and code our clients fully own.</p></div>
          </div>
        </div>
        <div className="stats">
          {STATS.map((s, i) => (
            <div className="stat" key={s.label} data-reveal={i * 0.08}>
              <strong><span data-count={s.n}>0</span><small>{s.suffix}</small></strong>
              <p className="mut">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="band" id="services">
      <div className="wrap">
        <div className="svc-head">
          <div>
            <span className="kicker" data-reveal>The six disciplines of the studio</span>
            <h2 className="h2" data-split style={{ marginTop: 24 }}>Everything it takes to ship a <em>serious</em> product.</h2>
          </div>
          <p className="lead mut" data-reveal>From the first wireframe to the app store listing, one team owns the whole journey, so nothing gets lost between design, code and launch.</p>
        </div>
        <div className="worlds">
          {SERVICES.map((s, i) => (
            <article className="world" key={s.k}>
              <div className="world-copy">
                <div className="world-meta"><span>{s.kicker}</span><span className="world-num">0{i + 1} / 0{SERVICES.length}</span></div>
                <h3>{s.title} <em>{s.em}</em></h3>
                <p>{s.body}</p>
                <div className="tags">{s.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <div className="spec"><span>{s.spec}</span><a href="#contact" className="link-u">Discuss this →</a></div>
              </div>
              <div className="world-art"><ServiceArt k={s.k} /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="band light" id="process">
      <div className="wrap chapters">
        <div className="ch-side">
          <span className="kicker" data-reveal>How we work</span>
          <h2 className="h2" data-split>Seven steps, <em>no surprises.</em></h2>
          <p className="lead mut" data-reveal>You always know what we are working on, what it costs and when it ships. Weekly demos, a shared board, and a fixed written quote.</p>
          <div className="ch-count" aria-hidden="true"><span data-ch-count>01</span><small> / 07</small></div>
          <div className="ch-progress"><i /></div>
        </div>
        <ol className="ch-list" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {STEPS.map((s, i) => (
            <li className="ch" key={s.h}>
              <span className="ch-n">0{i + 1}</span>
              <h3>{s.h}</h3>
              <small>{s.w}</small>
              <p>{s.p}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section className="band light" id="why" style={{ paddingTop: 0 }}>
      <div className="wrap why">
        <div>
          <span className="kicker" data-reveal>Why Tervixo</span>
          <h2 className="h2" data-split style={{ marginTop: 24 }}>Agencies sell pages. <em>We build products.</em></h2>
          <p className="lead mut" data-reveal style={{ marginTop: 24 }}>With the care of a team that will still be maintaining the code a year from now.</p>
        </div>
        <div className="why-list">
          {WHY.map((w, i) => (
            <div className="why-item" key={w.h} data-reveal={i * 0.05}>
              <b>0{i + 1}</b>
              <h3>{w.h}</h3>
              <p>{w.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Campaign() {
  return (
    <section className="campaign" id="founding">
      <div className="wrap">
        <span className="kicker" data-reveal>Founding clients · 2027</span>
        <h2 data-split>Become one of our <em>ten founding</em> clients.</h2>
        <p className="lead mut" data-reveal>Client stories will live here once our first partners launch. Until then, founding clients get terms we won&apos;t repeat, in return for honest feedback and a case study.</p>
        <div className="perks" data-reveal>
          <div><b>I</b>15% off any package for the first ten signed projects</div>
          <div><b>II</b>Priority scheduling and a direct line to the founder</div>
          <div><b>III</b>Three months of the Care plan included free</div>
          <div><b>IV</b>Featured case study on our site and social channels</div>
        </div>
        <a className="btn solid" href="#contact" data-reveal>Claim a founding spot <span className="arr">→</span></a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="f-grid">
          <div>
            <a className="brand" href="#top" aria-label="Tervixo Webx home"><BrandLogo /></a>
            <p>Small group, big things. A digital product studio building web, mobile, SaaS and AI products from Hyderabad for clients everywhere.</p>
          </div>
          <div><h4>Services</h4><ul>{["Web development", "Mobile apps", "SaaS products", "AI and automation"].map((s) => <li key={s}><a className="link-u" href="#services">{s}</a></li>)}</ul></div>
          <div><h4>Studio</h4><ul>{[["#about", "About"], ["#work", "Work"], ["#process", "Process"], ["#pricing", "Pricing"]].map(([h, l]) => <li key={h}><a className="link-u" href={h}>{l}</a></li>)}</ul></div>
          <div><h4>Connect</h4><ul>
            <li><a className="link-u" href={`tel:${CONTACT.phone}`}>{CONTACT.phoneLabel}</a></li>
            <li><a className="link-u" href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a className="link-u" href={CONTACT.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a className="link-u" href="#contact">Start a project</a></li>
          </ul></div>
        </div>
        <div className="f-big" aria-hidden="true">Tervixo <i>Webx</i></div>
        <div className="f-bar"><span>© {new Date().getFullYear()} Tervixo Webx. All rights reserved.</span><span>Designed and built in-house.</span></div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a className="wa-float" href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.1-1.2-.2-.2-.4-.3z" /></svg>
    </a>
  );
}
