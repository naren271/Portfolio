"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import { socialIcons } from "./Icons";
import { site } from "@/data/site";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  // Sends the message straight to Naren's inbox through Web3Forms (no server of our own needed)
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    if (f.get("company")) return; // spam bot honeypot
    const name = String(f.get("name"));
    const subject = `Portfolio enquiry from ${name}`;

    if (!site.formKey) {
      // No form key yet: fall back to opening the visitor's email app
      const body = `${f.get("message")}\n\n— ${name} (${f.get("email")})`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: site.formKey,
          subject,
          from_name: `${site.fullName} Portfolio`,
          name,
          email: f.get("email"), // Naren can reply straight to the visitor
          message: f.get("message"),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="sec contact">
      <div className="topline" />
      <div className="ember-blur" />
      <div className="sec-inner">
        <Reveal className="head">
          <div className="eyebrow">Get in touch</div>
          <h2>Let&apos;s Create Something Extraordinary</h2>
          <p className="sec-lead">Have a project in mind or want to collaborate? Send a message and let&apos;s talk.</p>
        </Reveal>

        <div className="contact-grid">
          <Reveal className="panel">
            <h3>Contact Details</h3>
            <div className="detail">
              <div className="ico">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 6-10 7L2 6" />
                </svg>
              </div>
              <div>
                <small>Email</small>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
            </div>
            <div className="detail">
              <div className="ico">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 22s8-7 8-13a8 8 0 0 0-16 0c0 6 8 13 8 13z" />
                  <circle cx="12" cy="9" r="3" />
                </svg>
              </div>
              <div>
                <small>Location</small>
                <span>{site.location}</span>
              </div>
            </div>
            <div className="detail">
              <div className="ico ok">
                <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                  <circle cx="5" cy="5" r="5" fill="currentColor" />
                </svg>
              </div>
              <div>
                <small>Availability</small>
                <span className="ok-text">{site.availability}</span>
              </div>
            </div>
            <div className="connect">
              <small>CONNECT</small>
              <div className="socials">
                {site.socials.map((s) => {
                  const Icon = socialIcons[s.label];
                  return (
                    <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer">
                      {Icon ? <Icon /> : s.label[0]}
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal className="panel">
            <form onSubmit={onSubmit} onInput={() => status !== "sending" && status !== "idle" && setStatus("idle")}>
              <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <label>
                Name
                <input name="name" required placeholder="Your name" autoComplete="name" />
              </label>
              <label>
                Email
                <input name="email" type="email" required placeholder="you@email.com" autoComplete="email" />
              </label>
              <label>
                Message
                <textarea name="message" required placeholder="Tell me about your project..." />
              </label>
              <Magnetic strength={0.15}>
                <button className="btn send" type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : status === "sent" ? "Message Sent ✓" : "Send Message"}
                </button>
              </Magnetic>
              <p className={`form-status ${status}`} role="status" aria-live="polite">
                {status === "sent" && "Thanks! Your message is on its way — I'll get back to you soon."}
                {status === "error" && (
                  <>
                    Sorry, that didn&apos;t send. Please try again or email me at{" "}
                    <a href={`mailto:${site.email}`}>{site.email}</a>.
                  </>
                )}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
