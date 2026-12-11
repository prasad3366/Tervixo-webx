/* Detailed UI mockups, one per service, drawn in the brand palette.
   Each is a 600×400 scene that scales to fit its card (meet, so nothing is cropped). */

const D = "#0b4d2f";   // brand dark green
const G = "#1fcb7a";   // brand emerald
const INK = "#0a2418";
const MUT = "#6b7f74";
const M = "#eef7f2";   // mint surface
const L = "#d5ebdf";   // light line / placeholder
const W = "#ffffff";

const shadow = (id: string) => (
  <filter id={id} x="-20%" y="-20%" width="140%" height="150%">
    <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#0a2418" floodOpacity="0.14" />
  </filter>
);

function Frame({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid meet" style={{ fontFamily: "var(--f-sans)" }} role="img">
      <defs>{shadow(`${id}-sh`)}</defs>
      {children}
    </svg>
  );
}

/* 01 Web: a marketing site on a laptop, with performance badges */
function Web() {
  return (
    <Frame id="web">
      <g filter="url(#web-sh)">
        <rect x="105" y="48" width="390" height="250" rx="14" fill={INK} />
        <rect x="117" y="60" width="366" height="226" rx="4" fill={W} />
        <path d="M70 298 H530 L512 318 H88 Z" fill="#cfe3d7" />
        <rect x="262" y="298" width="76" height="6" rx="3" fill="#b7d4c3" />
      </g>
      {/* site nav */}
      <circle cx="136" cy="78" r="6" fill={G} /><rect x="146" y="74" width="40" height="8" rx="4" fill={D} />
      <g fill={L}><rect x="300" y="75" width="28" height="6" rx="3" /><rect x="336" y="75" width="28" height="6" rx="3" /><rect x="372" y="75" width="28" height="6" rx="3" /></g>
      <rect x="414" y="70" width="54" height="16" rx="8" fill={D} />
      {/* hero */}
      <text x="134" y="124" fontSize="20" fontWeight="800" fill={INK} letterSpacing="-0.6">Grow your business</text>
      <text x="134" y="148" fontSize="20" fontWeight="800" fill={G} letterSpacing="-0.6">online.</text>
      <rect x="134" y="160" width="150" height="6" rx="3" fill={L} /><rect x="134" y="172" width="120" height="6" rx="3" fill={L} />
      <rect x="134" y="188" width="78" height="22" rx="11" fill={G} /><text x="173" y="203" fontSize="9" fontWeight="700" fill={INK} textAnchor="middle">Get started</text>
      <rect x="220" y="188" width="64" height="22" rx="11" fill={W} stroke={L} />
      {/* hero image */}
      <rect x="318" y="102" width="146" height="108" rx="10" fill={M} />
      <circle cx="430" cy="126" r="11" fill="#bfe6cf" />
      <path d="M318 196 L360 150 L392 180 L414 160 L464 206 V210 H318 Z" fill={G} opacity=".55" />
      <path d="M318 210 L350 178 L390 210 Z" fill={D} opacity=".8" />
      {/* feature cards */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={134 + i * 112} y="226" width="98" height="46" rx="8" fill={M} />
          <circle cx={148 + i * 112} cy="241" r="6" fill={i === 1 ? D : G} />
          <rect x={160 + i * 112} y="238" width="50" height="6" rx="3" fill={L} />
          <rect x={144 + i * 112} y="254" width="72" height="5" rx="2.5" fill={L} />
        </g>
      ))}
      {/* badges */}
      <g filter="url(#web-sh)">
        <rect x="430" y="22" width="132" height="44" rx="12" fill={W} />
        <circle cx="454" cy="44" r="13" fill="none" stroke={G} strokeWidth="4" />
        <text x="454" y="48" fontSize="10" fontWeight="800" fill={D} textAnchor="middle">100</text>
        <text x="474" y="40" fontSize="9" fill={MUT}>Lighthouse</text>
        <text x="474" y="54" fontSize="11" fontWeight="700" fill={INK}>Performance</text>
      </g>
      <g filter="url(#web-sh)">
        <rect x="38" y="220" width="118" height="40" rx="12" fill={W} />
        <circle cx="58" cy="240" r="9" fill={G} /><path d="M54 240 l3 3 l6 -6" stroke={W} strokeWidth="2" fill="none" strokeLinecap="round" />
        <text x="74" y="237" fontSize="9" fill={MUT}>Page load</text>
        <text x="74" y="250" fontSize="11" fontWeight="700" fill={INK}>0.8 s</text>
      </g>
    </Frame>
  );
}

/* 02 Mobile: a phone with a wallet/orders app and a push notification */
function Mobile() {
  return (
    <Frame id="mob">
      {/* back phone */}
      <g transform="translate(352 58) rotate(8)" filter="url(#mob-sh)">
        <rect width="150" height="300" rx="28" fill={INK} />
        <rect x="9" y="9" width="132" height="282" rx="21" fill={M} />
        <path d="M20 90 C 60 60, 90 140, 130 100" stroke={L} strokeWidth="10" fill="none" />
        <path d="M24 200 C 60 160, 80 230, 126 170" stroke={G} strokeWidth="4" fill="none" strokeDasharray="2 8" strokeLinecap="round" />
        <circle cx="24" cy="200" r="7" fill={D} /><circle cx="126" cy="170" r="9" fill={G} />
        <rect x="20" y="236" width="110" height="40" rx="12" fill={W} />
        <rect x="30" y="248" width="50" height="6" rx="3" fill={D} /><rect x="30" y="260" width="70" height="5" rx="2.5" fill={L} />
      </g>
      {/* front phone */}
      <g filter="url(#mob-sh)">
        <rect x="200" y="26" width="168" height="348" rx="32" fill={INK} />
        <rect x="210" y="36" width="148" height="328" rx="24" fill={W} />
      </g>
      <rect x="262" y="44" width="44" height="10" rx="5" fill={INK} />
      <text x="224" y="80" fontSize="9" fill={MUT}>Good morning</text>
      <text x="224" y="96" fontSize="14" fontWeight="800" fill={INK}>Priya</text>
      <circle cx="338" cy="88" r="11" fill={M} /><circle cx="338" cy="85" r="4" fill={D} /><path d="M331 95 a7 6 0 0 1 14 0" fill={D} />
      <rect x="222" y="108" width="124" height="70" rx="14" fill={D} />
      <circle cx="326" cy="124" r="22" fill={G} opacity=".25" />
      <text x="234" y="128" fontSize="8.5" fill="#bfe6cf">Wallet balance</text>
      <text x="234" y="150" fontSize="18" fontWeight="800" fill={W}>₹12,480</text>
      <rect x="234" y="160" width="44" height="10" rx="5" fill={G} />
      <text x="224" y="198" fontSize="10" fontWeight="700" fill={INK}>Recent orders</text>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="222" y={206 + i * 38} width="124" height="32" rx="10" fill={M} />
          <rect x="230" y={212 + i * 38} width="20" height="20" rx="6" fill={i === 0 ? G : i === 1 ? D : L} />
          <rect x="256" y={215 + i * 38} width="46" height="5" rx="2.5" fill={INK} opacity=".7" />
          <rect x="256" y={225 + i * 38} width="30" height="4" rx="2" fill={L} />
          <rect x="314" y={216 + i * 38} width="24" height="10" rx="5" fill={i === 2 ? L : "#c9efd9"} />
        </g>
      ))}
      <rect x="222" y="326" width="124" height="28" rx="14" fill={M} />
      <g fill={MUT}><circle cx="244" cy="340" r="4" fill={G} /><circle cx="274" cy="340" r="4" /><circle cx="304" cy="340" r="4" /><circle cx="330" cy="340" r="4" /></g>
      {/* notification */}
      <g filter="url(#mob-sh)">
        <rect x="40" y="96" width="186" height="58" rx="14" fill={W} />
        <rect x="52" y="110" width="30" height="30" rx="9" fill={G} />
        <path d="M60 125 l5 5 l9 -10" stroke={W} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <text x="92" y="121" fontSize="10.5" fontWeight="700" fill={INK}>Order shipped</text>
        <text x="92" y="136" fontSize="9" fill={MUT}>Arriving tomorrow · UPI paid</text>
      </g>
      <g filter="url(#mob-sh)">
        <rect x="70" y="262" width="110" height="36" rx="12" fill={W} />
        <text x="84" y="284" fontSize="10" fontWeight="700" fill={D}>iOS</text>
        <rect x="106" y="274" width="1" height="12" fill={L} />
        <text x="116" y="284" fontSize="10" fontWeight="700" fill={D}>Android</text>
      </g>
    </Frame>
  );
}

/* 03 SaaS: an analytics dashboard with KPIs and a revenue chart */
function Saas() {
  return (
    <Frame id="saas">
      <defs>
        <linearGradient id="saas-area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={G} stopOpacity=".35" /><stop offset="1" stopColor={G} stopOpacity="0" /></linearGradient>
      </defs>
      <g filter="url(#saas-sh)"><rect x="40" y="34" width="520" height="332" rx="16" fill={W} /></g>
      <path d="M40 50 a16 16 0 0 1 16 -16 h96 v332 h-96 a16 16 0 0 1 -16 -16 z" fill={D} />
      <circle cx="66" cy="60" r="8" fill={G} /><rect x="80" y="56" width="46" height="8" rx="4" fill={W} opacity=".9" />
      {["Overview", "Customers", "Billing", "Reports", "Settings"].map((t, i) => (
        <g key={t}>
          {i === 0 && <rect x="50" y={88 + i * 30} width="92" height="24" rx="8" fill={W} opacity=".14" />}
          <rect x="60" y={96 + i * 30} width="8" height="8" rx="2" fill={i === 0 ? G : "#7fb79a"} />
          <text x="76" y={104 + i * 30} fontSize="9.5" fill={i === 0 ? W : "#a9cdb9"} fontWeight={i === 0 ? 700 : 500}>{t}</text>
        </g>
      ))}
      <text x="170" y="66" fontSize="14" fontWeight="800" fill={INK}>Overview</text>
      <rect x="462" y="52" width="80" height="22" rx="11" fill={M} /><text x="502" y="66" fontSize="9" fill={D} fontWeight="700" textAnchor="middle">Last 30 days</text>
      {[["MRR", "₹4.2L", "+12%"], ["Active users", "8,940", "+6%"], ["Churn", "1.8%", "−0.4%"]].map(([k, v, c], i) => (
        <g key={k}>
          <rect x={170 + i * 126} y="86" width="114" height="62" rx="12" fill={M} />
          <text x={182 + i * 126} y="104" fontSize="9" fill={MUT}>{k}</text>
          <text x={182 + i * 126} y="128" fontSize="17" fontWeight="800" fill={INK}>{v}</text>
          <rect x={182 + i * 126} y="134" width="36" height="10" rx="5" fill="#c9efd9" />
          <text x={200 + i * 126} y="142" fontSize="7.5" fontWeight="700" fill={D} textAnchor="middle">{c}</text>
        </g>
      ))}
      <rect x="170" y="162" width="240" height="186" rx="12" fill={W} stroke={L} />
      <text x="184" y="184" fontSize="10.5" fontWeight="700" fill={INK}>Revenue</text>
      <g stroke={L} strokeWidth="1">{[0, 1, 2, 3].map((i) => <line key={i} x1="184" x2="396" y1={206 + i * 32} y2={206 + i * 32} />)}</g>
      <path d="M184 318 C 214 300, 230 304, 254 284 S 300 262, 324 250 S 366 222, 396 206 V334 H184 Z" fill="url(#saas-area)" />
      <path d="M184 318 C 214 300, 230 304, 254 284 S 300 262, 324 250 S 366 222, 396 206" stroke={G} strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="324" cy="250" r="5" fill={W} stroke={D} strokeWidth="3" />
      <g filter="url(#saas-sh)"><rect x="290" y="208" width="68" height="28" rx="8" fill={INK} /></g>
      <text x="324" y="226" fontSize="9.5" fontWeight="700" fill={W} textAnchor="middle">₹3.8L</text>
      <rect x="422" y="162" width="124" height="186" rx="12" fill={W} stroke={L} />
      <text x="436" y="184" fontSize="10.5" fontWeight="700" fill={INK}>Plans</text>
      <circle cx="484" cy="246" r="38" fill="none" stroke={L} strokeWidth="14" />
      <circle cx="484" cy="246" r="38" fill="none" stroke={G} strokeWidth="14" strokeDasharray="150 239" transform="rotate(-90 484 246)" />
      <circle cx="484" cy="246" r="38" fill="none" stroke={D} strokeWidth="14" strokeDasharray="56 239" strokeDashoffset="-150" transform="rotate(-90 484 246)" />
      <text x="484" y="250" fontSize="12" fontWeight="800" fill={INK} textAnchor="middle">2.4k</text>
      <g fontSize="8.5" fill={MUT}><circle cx="440" cy="310" r="4" fill={G} /><text x="450" y="313">Pro</text><circle cx="490" cy="310" r="4" fill={D} /><text x="500" y="313">Team</text><circle cx="440" cy="328" r="4" fill={L} /><text x="450" y="331">Free</text></g>
    </Frame>
  );
}

/* 04 UI/UX: a design canvas with artboards, palette, components and a live cursor */
function Ux() {
  return (
    <Frame id="ux">
      <defs><pattern id="ux-dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#c5dccf" /></pattern></defs>
      <g filter="url(#ux-sh)"><rect x="30" y="30" width="540" height="340" rx="16" fill={W} /></g>
      <rect x="30" y="30" width="540" height="34" rx="16" fill={M} /><rect x="30" y="48" width="540" height="16" fill={M} />
      <g fill={L}><circle cx="50" cy="47" r="5" fill="#f2a5a0" /><circle cx="66" cy="47" r="5" fill="#f5d48e" /><circle cx="82" cy="47" r="5" fill="#7fd8a8" /></g>
      <text x="300" y="51" fontSize="9.5" fontWeight="700" fill={MUT} textAnchor="middle">Checkout flow — v3</text>
      {/* layers */}
      <rect x="30" y="64" width="104" height="306" fill="#f7fbf9" />
      <text x="44" y="86" fontSize="8.5" fontWeight="700" fill={MUT}>LAYERS</text>
      {["Cart", "Address", "Payment", "Success"].map((t, i) => (
        <g key={t}>{i === 2 && <rect x="38" y={96 + i * 24} width="88" height="20" rx="6" fill="#d9f2e4" />}<rect x="46" y={102 + i * 24} width="8" height="8" rx="2" fill={i === 2 ? G : L} /><text x="60" y={110 + i * 24} fontSize="9" fill={i === 2 ? D : INK} fontWeight={i === 2 ? 700 : 500}>{t}</text></g>
      ))}
      <rect x="134" y="64" width="436" height="306" fill="url(#ux-dots)" />
      {/* artboards */}
      <rect x="160" y="88" width="120" height="236" rx="14" fill={W} stroke={L} />
      <text x="160" y="82" fontSize="8" fill={MUT}>Cart</text>
      <rect x="172" y="104" width="96" height="60" rx="8" fill={M} /><rect x="172" y="174" width="70" height="7" rx="3.5" fill={INK} opacity=".75" /><rect x="172" y="188" width="50" height="6" rx="3" fill={L} />
      <rect x="172" y="282" width="96" height="26" rx="13" fill={D} />
      <rect x="306" y="88" width="120" height="236" rx="14" fill={W} stroke={G} strokeWidth="2" />
      <text x="306" y="82" fontSize="8" fill={G} fontWeight="700">Payment</text>
      <rect x="318" y="104" width="96" height="56" rx="10" fill={D} /><rect x="328" y="138" width="50" height="6" rx="3" fill={W} opacity=".7" /><circle cx="400" cy="118" r="7" fill={G} />
      {[0, 1].map((i) => <rect key={i} x="318" y={172 + i * 30} width="96" height="22" rx="7" fill={W} stroke={L} />)}
      <rect x="318" y="282" width="96" height="26" rx="13" fill={G} />
      {/* selection handles */}
      <g fill={W} stroke={G} strokeWidth="1.5">{[[318, 282], [414, 282], [318, 308], [414, 308]].map(([x, y]) => <rect key={`${x}${y}`} x={x - 3} y={y - 3} width="6" height="6" />)}</g>
      <rect x="350" y="316" width="34" height="14" rx="4" fill={G} /><text x="367" y="326" fontSize="7.5" fontWeight="700" fill={INK} textAnchor="middle">96×26</text>
      {/* palette & type */}
      <rect x="448" y="88" width="104" height="96" rx="12" fill={W} stroke={L} />
      <text x="460" y="106" fontSize="8.5" fontWeight="700" fill={MUT}>Colours</text>
      {[D, G, "#bfe6cf", INK].map((c, i) => <circle key={c} cx={468 + i * 22} cy="126" r="9" fill={c} />)}
      <text x="460" y="168" fontSize="26" fontWeight="800" fill={INK}>Aa</text><text x="500" y="166" fontSize="8" fill={MUT}>Jakarta</text>
      <rect x="448" y="196" width="104" height="72" rx="12" fill={W} stroke={L} />
      <text x="460" y="214" fontSize="8.5" fontWeight="700" fill={MUT}>Buttons</text>
      <rect x="460" y="222" width="80" height="16" rx="8" fill={D} /><rect x="460" y="244" width="80" height="16" rx="8" fill={W} stroke={D} />
      {/* cursor */}
      <path d="M424 250 l0 26 l7 -7 l5 11 l5 -2 l-5 -11 l10 0 z" fill={INK} stroke={W} strokeWidth="1.5" />
      <rect x="440" y="282" width="60" height="18" rx="9" fill={G} /><text x="470" y="294" fontSize="8.5" fontWeight="700" fill={INK} textAnchor="middle">Designer</text>
    </Frame>
  );
}

/* 05 AI: an assistant chat answering from documents, with an automation flow */
function Ai() {
  return (
    <Frame id="ai">
      <g filter="url(#ai-sh)"><rect x="40" y="30" width="330" height="340" rx="18" fill={W} /></g>
      <path d="M40 48 a18 18 0 0 1 18 -18 h294 a18 18 0 0 1 18 18 v28 h-330 z" fill={D} />
      <circle cx="68" cy="53" r="12" fill={G} /><path d="M62 53 l4 -6 l4 6 l-4 6 z M70 53 l4 -6 l4 6 l-4 6z" fill={W} opacity=".9" transform="translate(-4 0)" />
      <text x="88" y="50" fontSize="11" fontWeight="800" fill={W}>Tervixo Assistant</text>
      <circle cx="91" cy="62" r="3" fill={G} /><text x="98" y="65" fontSize="8.5" fill="#bfe6cf">Online · connected to Drive & ERP</text>
      {/* user */}
      <rect x="148" y="92" width="206" height="40" rx="14" fill={D} />
      <text x="160" y="108" fontSize="9.5" fill={W}>Summarise last month&apos;s invoices</text>
      <text x="160" y="122" fontSize="9.5" fill={W}>and flag anything overdue.</text>
      {/* ai answer */}
      <rect x="56" y="146" width="250" height="150" rx="14" fill={M} />
      <text x="70" y="166" fontSize="9.5" fill={INK}>Found <tspan fontWeight="800">142 invoices</tspan> · ₹18.6L total.</text>
      <g>{[38, 62, 46, 80, 58, 92].map((h, i) => <rect key={i} x={72 + i * 26} y={240 - h} width="16" height={h} rx="4" fill={i === 5 ? D : G} opacity={i === 5 ? 1 : 0.55 + i * 0.06} />)}</g>
      <line x1="70" x2="290" y1="240" y2="240" stroke={L} />
      <rect x="70" y="252" width="222" height="32" rx="9" fill={W} />
      <circle cx="84" cy="268" r="6" fill="#f2a5a0" />
      <text x="96" y="265" fontSize="8.5" fontWeight="700" fill={INK}>3 overdue · ₹1.2L</text>
      <text x="96" y="277" fontSize="8" fill={MUT}>Reminders drafted for review</text>
      {/* typing + input */}
      <g fill={G}><circle cx="70" cy="314" r="3.5" /><circle cx="82" cy="314" r="3.5" opacity=".6" /><circle cx="94" cy="314" r="3.5" opacity=".3" /></g>
      <rect x="56" y="328" width="298" height="30" rx="15" fill={W} stroke={L} />
      <text x="72" y="347" fontSize="9" fill={MUT}>Ask anything about your business…</text>
      <circle cx="338" cy="343" r="11" fill={G} /><path d="M333 343 h9 m-4 -4 l4 4 l-4 4" stroke={INK} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* automation flow */}
      {[["Invoice PDF", "Upload", 54], ["AI agent", "Extract · check", 164], ["Tally / ERP", "Auto-posted", 274]].map(([t, s, y], i) => (
        <g key={t as string}>
          <g filter="url(#ai-sh)"><rect x="404" y={y as number} width="160" height="70" rx="14" fill={i === 1 ? D : W} /></g>
          <rect x="418" y={(y as number) + 18} width="34" height="34" rx="10" fill={i === 1 ? G : M} />
          <text x="462" y={(y as number) + 32} fontSize="11" fontWeight="800" fill={i === 1 ? W : INK}>{t}</text>
          <text x="462" y={(y as number) + 47} fontSize="8.5" fill={i === 1 ? "#bfe6cf" : MUT}>{s}</text>
          {i < 2 && <path d={`M484 ${(y as number) + 72} v36`} stroke={G} strokeWidth="2.5" strokeDasharray="4 5" />}
        </g>
      ))}
      <path d="M429 77 h12 m-12 6 h9 m-9 6 h12" stroke={D} strokeWidth="2" strokeLinecap="round" />
      <circle cx="435" cy="199" r="7" fill="none" stroke={INK} strokeWidth="2.5" />
      <path d="M428 305 l6 6 l10 -12" stroke={D} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </Frame>
  );
}

/* 06 Custom software: a CRM pipeline with a booking calendar card */
function Custom() {
  const cols: [string, string, number][] = [["New leads", "12", 3], ["Quoted", "7", 2], ["Won", "5", 2]];
  return (
    <Frame id="code">
      <g filter="url(#code-sh)"><rect x="30" y="34" width="430" height="330" rx="16" fill={W} /></g>
      <rect x="30" y="34" width="430" height="44" rx="16" fill={M} /><rect x="30" y="60" width="430" height="18" fill={M} />
      <circle cx="52" cy="56" r="8" fill={D} /><text x="66" y="60" fontSize="11" fontWeight="800" fill={INK}>Sales pipeline</text>
      {["Board", "Table", "Reports"].map((t, i) => (
        <g key={t}><rect x={262 + i * 62} y="45" width="56" height="22" rx="11" fill={i === 0 ? D : W} /><text x={290 + i * 62} y="59" fontSize="9" fontWeight="700" fill={i === 0 ? W : MUT} textAnchor="middle">{t}</text></g>
      ))}
      {cols.map(([name, n, cards], c) => (
        <g key={name}>
          <rect x={44 + c * 138} y="92" width="128" height="258" rx="12" fill="#f7fbf9" />
          <circle cx={58 + c * 138} cy="110" r="4" fill={c === 2 ? G : c === 1 ? D : "#9cc9b0"} />
          <text x={68 + c * 138} y="113" fontSize="9.5" fontWeight="700" fill={INK}>{name}</text>
          <rect x={146 + c * 138} y="103" width="20" height="14" rx="7" fill={L} /><text x={156 + c * 138} y="113" fontSize="8" fontWeight="700" fill={D} textAnchor="middle">{n}</text>
          {Array.from({ length: cards }).map((_, r) => (
            <g key={r}>
              <rect x={52 + c * 138} y={126 + r * 72} width="112" height="62" rx="10" fill={W} stroke={L} />
              <rect x={62 + c * 138} y={137 + r * 72} width="62" height="6" rx="3" fill={INK} opacity=".75" />
              <rect x={62 + c * 138} y={149 + r * 72} width="44" height="5" rx="2.5" fill={L} />
              <text x={62 + c * 138} y={176 + r * 72} fontSize="9" fontWeight="800" fill={D}>{["₹2.4L", "₹85k", "₹1.1L", "₹60k", "₹3.2L", "₹48k", "₹1.6L"][(c * 3 + r) % 7]}</text>
              <circle cx={152 + c * 138} cy={173 + r * 72} r="7" fill={c === 2 ? G : M} />
            </g>
          ))}
        </g>
      ))}
      {/* booking calendar */}
      <g filter="url(#code-sh)"><rect x="386" y="150" width="190" height="190" rx="16" fill={W} /></g>
      <text x="402" y="174" fontSize="11" fontWeight="800" fill={INK}>Bookings</text><text x="560" y="174" fontSize="9" fill={MUT} textAnchor="end">June</text>
      {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <text key={i} x={410 + i * 24} y="196" fontSize="8" fill={MUT} textAnchor="middle">{d}</text>)}
      {Array.from({ length: 28 }).map((_, i) => {
        const x = 410 + (i % 7) * 24, y = 214 + Math.floor(i / 7) * 24;
        const on = [3, 9, 10, 16, 22].includes(i), today = i === 17;
        return (
          <g key={i}>
            {(on || today) && <circle cx={x} cy={y - 3} r="9" fill={today ? D : "#c9efd9"} />}
            <text x={x} y={y} fontSize="8" fill={today ? W : on ? D : INK} fontWeight={on || today ? 800 : 500} textAnchor="middle">{i + 1}</text>
          </g>
        );
      })}
      <rect x="402" y="300" width="158" height="26" rx="8" fill={M} />
      <circle cx="414" cy="313" r="4" fill={G} /><text x="424" y="316" fontSize="8.5" fontWeight="700" fill={INK}>Site visit · 11:30 AM</text>
    </Frame>
  );
}

export default function ServiceArt({ k }: { k: string }) {
  switch (k) {
    case "web": return <Web />;
    case "mob": return <Mobile />;
    case "saas": return <Saas />;
    case "ux": return <Ux />;
    case "ai": return <Ai />;
    default: return <Custom />;
  }
}
