/* Brand mark, logo lockup, quote and site cover. Service mockups live in ServiceArt.tsx. */

export function MarkSvg({ dark = false }: { dark?: boolean }) {
  // Brand colours from the logo: deep forest green blocks + emerald beam. `dark` = placed on a dark background.
  const ink = dark ? "#ffffff" : "#0b4d2f";
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="1.4" y="0" width="96.4" height="17.5" fill={ink} />
      <polygon points="1.7,22.9 30.7,22.9 46.7,41.5 32.2,58" fill={ink} />
      <polygon points="0,100 28.3,100 97.8,22.9 70.3,22.9" fill="#22c77a" />
      <polygon points="53.6,80.2 68.1,64.4 100,100 70.3,100" fill={ink} />
    </svg>
  );
}

/** Full brand lockup: X mark + TERVIXO wordmark, with a rule and spaced WEBX beneath (per the brand sheet). */
export function BrandLogo({ tagline = true }: { tagline?: boolean }) {
  return (
    <span className="logo-lockup">
      <span className="logo">
        <MarkSvg />
        <span className="logo-word">
          <b>TERVIXO</b>
          <span className="logo-sub"><i aria-hidden="true" />WEBX</span>
        </span>
      </span>
      {tagline && (
        <span className="logo-tag">
          <i aria-hidden="true" />
          <span>Small group make <b>big things</b></span>
          <i aria-hidden="true" />
        </span>
      )}
    </span>
  );
}

/** Brand quote: "Small group make big things", with fading rules either side. */
export function BrandQuote({ className = "" }: { className?: string }) {
  return (
    <p className={`quote ${className}`}>
      <i aria-hidden="true" />
      <span>Small group make <b>big things</b></span>
      <i aria-hidden="true" />
    </p>
  );
}

/** Cover shown in place of a live preview: the site's name set large on a soft brand field. */
export function SiteCover({ title, domain, accent }: { title: string; domain: string; accent: string }) {
  return (
    <div className="site-cover" style={{ ["--accent" as string]: accent }}>
      <MarkSvg />
      <strong>{title}</strong>
      <span>{domain}</span>
    </div>
  );
}
