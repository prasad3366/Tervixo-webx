export const CONTACT = {
  email: "tervixowebx@gmail.com",
  phone: "+916281692667",
  phoneLabel: "+91 62816 92667",
  whatsapp: "916281692667",
  linkedin: "https://www.linkedin.com/in/tervixo-webx-523a81455",
  linkedinLabel: "linkedin.com/in/tervixo-webx-523a81455",
  instagram: "https://www.instagram.com/tervixowebx",
  instagramLabel: "@tervixowebx",
};

export const TECH = [
  "Next.js", "React", "TypeScript", "Three.js", "Tailwind CSS", "Framer Motion", "Node.js", ".NET",
  "PostgreSQL", "Supabase", "Flutter", "React Native", "OpenAI and Claude APIs", "AWS", "Google Cloud", "Vercel",
];

export type Service = { k: string; kicker: string; title: string; em: string; body: string; tags: string[]; spec: string };
export const SERVICES: Service[] = [
  { k: "web", kicker: "Websites & web apps", title: "Web", em: "development", body: "Marketing sites and complex web apps built on Next.js, with real SEO, sub-second loads and a CMS your team can use.", tags: ["Next.js", "Headless CMS", "SEO"], spec: "1–5 weeks" },
  { k: "mob", kicker: "Android & iOS", title: "Mobile app", em: "development", body: "Android and iOS apps from one codebase, with native feel, offline support, payments and push notifications.", tags: ["Flutter", "React Native", "Play & App Store"], spec: "8–14 weeks" },
  { k: "saas", kicker: "Products that scale", title: "SaaS", em: "development", body: "Multi-tenant products with auth, subscriptions, admin consoles and analytics, architected to scale from day one.", tags: ["Billing", "Multi-tenant", "Analytics"], spec: "8–14 weeks" },
  { k: "ux", kicker: "Research to pixels", title: "UI/UX", em: "design", body: "Research, flows, design systems and pixel-precise interfaces in Figma, tested with real users before a line of code.", tags: ["Figma", "Design systems", "Prototypes"], spec: "2–3 weeks · in every package" },
  { k: "ai", kicker: "Intelligence, applied", title: "AI", em: "solutions", body: "Chat assistants, document intelligence, AI agents and workflow automation that plug into your existing tools.", tags: ["LLMs", "RAG", "Agents"], spec: "2–6 weeks" },
  { k: "code", kicker: "Shaped around you", title: "Custom", em: "software", body: "ERPs, CRMs, booking engines and internal tools shaped around how your business actually works.", tags: [".NET", "Node.js", "Integrations"], spec: "Scoped per project · fixed quote" },
];

export const STEPS = [
  { h: "Discovery", p: "Goals, users, constraints and success metrics.", w: "Week 1" },
  { h: "Strategy", p: "Scope, architecture, milestones and a fixed quote.", w: "Week 1" },
  { h: "Design", p: "Wireframes, visual design and a clickable prototype.", w: "Weeks 2–3" },
  { h: "Development", p: "Two-week sprints with a live demo every Friday.", w: "Weeks 3–10" },
  { h: "Testing", p: "Automated tests, device checks and a security pass.", w: "Ongoing" },
  { h: "Launch", p: "Deployment, analytics, store listings and handover.", w: "Launch day" },
  { h: "Support", p: "Monitoring, fixes and new features on a Care plan.", w: "Always" },
];

export const WHY = [
  { h: "Quality", p: "Code reviews, typed codebases and automated tests on every project, not just the large ones." },
  { h: "Innovation", p: "We bring AI and modern tooling where it pays for itself, and say no where it does not." },
  { h: "Transparency", p: "Fixed quotes, a shared project board and weekly demos. You see progress, not promises." },
  { h: "Performance", p: "Fast by default: optimised images, edge hosting and a 95+ Lighthouse target." },
  { h: "Scalable solutions", p: "Clean architecture that grows from your first hundred users to your first million." },
];

export const STATS = [
  { n: 48, suffix: " hrs", label: "to a written proposal after the discovery call" },
  { n: 100, suffix: "%", label: "code and design ownership transferred to you" },
  { n: 30, suffix: " days", label: "of free fixes and support after every launch" },
  { n: 95, suffix: "+", label: "Lighthouse performance target on every website" },
];

export type Plan = { n: string; f: string; inr: string; usd: string; t: string; ft?: boolean; l: string[] };
export const PLANS: Plan[] = [
  { n: "Launch", f: "For new businesses that need to look credible fast.", inr: "₹24,999 – 49,999", usd: "$600 – 1,200", t: "1–2 weeks", l: ["Premium landing page or 5-page site", "Mobile-first responsive design", "Contact form, WhatsApp and maps", "On-page SEO and Google Analytics", "Hosting and domain setup"] },
  { n: "Business", f: "For growing companies ready to win clients online.", inr: "₹60,000 – 1.5 lakh", usd: "$1,500 – 3,500", t: "3–5 weeks", ft: true, l: ["Up to 12 custom-designed pages", "Headless CMS your team can edit", "Animations and micro-interactions", "Technical SEO and speed tuning", "Blog, lead capture and CRM hook-up", "30 days of post-launch support"] },
  { n: "Product", f: "For web apps, SaaS MVPs and mobile apps.", inr: "From ₹3 lakh", usd: "From $8,000", t: "8–14 weeks", l: ["Product discovery and UX prototype", "Web app or Android and iOS app", "Auth, payments, admin dashboard", "Cloud infrastructure and CI/CD", "QA, store submission and launch", "Source code and docs handed over"] },
];

export const ADDONS = [
  { n: "E-commerce store", p: "Catalogue, UPI and card checkout, inventory, order tracking.", inr: "₹1.2 – 3 lakh", usd: "$3,000 – 8,000" },
  { n: "AI and automation", p: "Chatbots, document AI, WhatsApp and CRM workflows.", inr: "From ₹40,000", usd: "From $1,000" },
  { n: "Care plan", p: "Hosting, updates, backups, monitoring and small changes.", inr: "₹4,999 – 19,999 /mo", usd: "$150 – 600 /mo" },
];

export const NEEDS = ["Website", "Web app", "Mobile app", "E-commerce", "SaaS", "UI/UX design", "AI / automation", "Maintenance"];
export const BUDGETS = ["Under ₹50,000", "₹50,000 – ₹1.5 lakh", "₹1.5 – 3 lakh", "₹3 – 10 lakh", "₹10 lakh+", "Not sure yet"];

/** Live client sites shown in the Work lookbook. Each frame links out to the real site.
 *  preview: embed a scaled live preview of the site (set false while a site is down). */
export type Work = { id: string; kicker: string; title: string; url: string; domain: string; body?: string; preview: boolean; accent: string };
export const WORK: Work[] = [
  // kattankampany.com currently returns a Cloudflare 525 (SSL handshake failed), so it shows a branded cover instead of a live preview.
  { id: "01", kicker: "Live website", title: "Kattan Kampany", url: "https://kattankampany.com", domain: "kattankampany.com", preview: false, accent: "#0b4d2f" },
  { id: "02", kicker: "Live website", title: "HireVaani", url: "https://hirevaani.com", domain: "hirevaani.com", preview: true, accent: "#32108e" },
  { id: "03", kicker: "Live website", title: "Insightigo", url: "https://insightigo.com", domain: "insightigo.com", preview: true, accent: "#0b4d2f" },
  { id: "04", kicker: "Learner resource hub · Belgium", title: "You Can Drive", url: "https://youcandrive.be", domain: "youcandrive.be", preview: true, accent: "#0b4d2f", body: "A multilingual (EN / NL / FR) guide to the Belgian B driving licence, with exam guides, lesson booking and a community forum." },
  // gethirenova.com sends X-Frame-Options: SAMEORIGIN, so it cannot be embedded; it shows a branded cover.
  { id: "05", kicker: "AI resume tool", title: "HireNova AI", url: "https://www.gethirenova.com/", domain: "gethirenova.com", preview: false, accent: "#0b4d2f", body: "Free ATS resume scoring, plus one-click conversion to an ATS-friendly resume with an instant PDF download." },
  { id: "06", kicker: "Fashion e-commerce", title: "Vasanti Atelier", url: "https://botique-rust.vercel.app/", domain: "botique-rust.vercel.app", preview: true, accent: "#0b4d2f", body: "An online boutique for Indian fashion: designer sarees, bridal lehengas, anarkalis and contemporary ethnic wear." },
];
