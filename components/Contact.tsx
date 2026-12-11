"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { BUDGETS, CONTACT, NEEDS } from "@/lib/data";

export default function Contact() {
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");
  const [subject, setSubject] = useState("");
  // Direct delivery: sending → sent, or failed (then WhatsApp / Gmail are offered as fallbacks).
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState<[string, string][]>([]);
  const details = useRef<HTMLTextAreaElement>(null);
  const waRef = useRef<HTMLAnchorElement>(null);

  // Pricing "Discuss X" buttons prefill the message.
  useEffect(() => {
    const onPlan = (e: Event) => {
      const t = details.current;
      if (t && !t.value) t.value = `I'm interested in the ${(e as CustomEvent<string>).detail} package.`;
    };
    window.addEventListener("tw-plan", onPlan);
    return () => window.removeEventListener("tw-plan", onPlan);
  }, []);

  useEffect(() => { if (msg) waRef.current?.focus(); }, [msg]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const name = String(f.get("name") || "").trim();
    const contact = String(f.get("contact") || "").trim();
    if (!name || !contact) {
      setErr("Please add your name and a phone number or email so we can reply.");
      (form.elements.namedItem(name ? "contact" : "name") as HTMLInputElement).focus();
      return;
    }
    setErr("");
    const company = String(f.get("company") || "").trim() || "-";
    const needs = f.getAll("needs").join(", ") || "-";
    const budget = String(f.get("budget") || "");
    const details = String(f.get("msg") || "").trim() || "-";
    const subj = `Project inquiry from ${name}`;
    setMsg(`Hi Tervixo Webx, I'd like to discuss a project.\n\nName: ${name}\nCompany: ${company}\nContact: ${contact}\nNeeds: ${needs}\nBudget: ${budget}\n\n${details}`);
    setSubject(subj);

    // Send straight to our inbox via FormSubmit (no backend needed).
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          Name: name, Company: company, Contact: contact, Needs: needs, Budget: budget, Details: details,
          _subject: subj, _template: "table", _captcha: "false",
          ...(contact.includes("@") ? { _replyto: contact } : {}),
        }),
      });
      const data = await res.json().catch(() => ({}));
      // Keep the form filled after sending so the visitor still sees what they sent.
      if (res.ok && String(data.success) === "true") { setSent([["Name", name], ["Company", company], ["Contact", contact], ["Needs", needs], ["Budget", budget], ["Details", details]]); setStatus("sent"); }
      else { setStatus("failed"); setNote(String(data.message || "")); }
    } catch {
      setStatus("failed"); setNote("");
    }
  };

  // Gmail compose (main button) or the visitor's own mail app (link), both addressed to us.
  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT.email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;

  return (
    <section className="band" id="contact">
      <div className="wrap contact">
        <div>
          <span className="kicker" data-reveal>Begin</span>
          <h2 className="h2" data-split style={{ marginTop: 24 }}>Tell us what you want to <em>build.</em></h2>
          <p className="lead mut" data-reveal style={{ marginTop: 24 }}>Share a few details and we will reply within one working day with next steps and a time for a free 30-minute discovery call.</p>
          <div className="c-links" data-reveal>
            <a href={`tel:${CONTACT.phone}`}><div><span>Call or WhatsApp</span><b>{CONTACT.phoneLabel}</b></div>→</a>
            <a href={`mailto:${CONTACT.email}`}><div><span>Email</span><b>{CONTACT.email}</b></div>→</a>
            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer"><div><span>LinkedIn</span><b>{CONTACT.linkedinLabel}</b></div>→</a>
            <a href={CONTACT.instagram} target="_blank" rel="noreferrer"><div><span>Instagram</span><b>{CONTACT.instagramLabel}</b></div>→</a>
          </div>
        </div>

        <form className="form" onSubmit={submit} noValidate data-reveal>
          <div className="row">
            <label className="field"><span>Your name</span><input name="name" autoComplete="name" placeholder="Aarav Sharma" required /></label>
            <label className="field"><span>Company</span><input name="company" autoComplete="organization" placeholder="Optional" /></label>
          </div>
          <div className="row">
            <label className="field"><span>Phone or email</span><input name="contact" autoComplete="tel" placeholder="+91 or you@company.com" required /></label>
            <label className="field"><span>Budget</span>
              <select name="budget" defaultValue={BUDGETS[1]}>{BUDGETS.map((b) => <option key={b}>{b}</option>)}</select>
            </label>
          </div>
          <fieldset>
            <legend>What do you need?</legend>
            <div className="chips">
              {NEEDS.map((n) => <label key={n}><input type="checkbox" name="needs" value={n} /><span>{n}</span></label>)}
            </div>
          </fieldset>
          <label className="field"><span>Project details</span><textarea ref={details} name="msg" placeholder="What are you building, who is it for, and when do you want to launch?" /></label>
          {err && <p className="err" role="alert">{err}</p>}
          <button className="btn solid" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : <>Send inquiry <span className="arr">→</span></>}
          </button>
          {status === "sent" && (
            <div className="done" aria-live="polite">
              <p><b>Thank you, your inquiry has been sent.</b> We&apos;ll reply within one working day. Want a faster answer? Message us on WhatsApp too.</p>
              <dl className="sent-summary">
                {sent.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
              <div className="acts">
                <a ref={waRef} className="btn solid" href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
              </div>
            </div>
          )}
          {status === "failed" && msg && (
            <div className="done" aria-live="polite">
              <p>We couldn&apos;t send it automatically{note ? ` (${note})` : ""}. Please send it on WhatsApp or Gmail instead so it reaches us at {CONTACT.email}.</p>
              <div className="acts">
                <a ref={waRef} className="btn solid" href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noreferrer">Send on WhatsApp</a>
                <a className="btn" href={gmail} target="_blank" rel="noreferrer">Send with Gmail</a>
              </div>
              <p className="mail-alt">Prefer another email app? <a className="link-u" href={mailto}>Send by email</a></p>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
