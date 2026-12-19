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
      <div className="sec-inner">
        <Reveal>
          <h2>Let&apos;s talk</h2>
          <p className="sec-lead">Have a project in mind, or a role to fill? Send me a message.</p>
        </Reveal>

        <div className="contact-grid">
          <Reveal>
            <div className="detail">
              <div>
                <small>Email</small>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
            </div>
            <div className="detail">
              <div>
                <small>Location</small>
                <span>{site.location}</span>
              </div>
            </div>
            <div className="detail">
              <div>
                <small>Availability</small>
                <span>{site.availability}</span>
              </div>
            </div>
            <div className="connect">
              <small>Connect</small>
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

          <Reveal>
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
                  {status === "sending" ? "Sending…" : status === "sent" ? "Message sent" : "Send message"}
                </button>
              </Magnetic>
              <p className={`form-status ${status}`} role="status" aria-live="polite">
                {status === "sent" && "Thanks! Your message is on its way. I'll get back to you soon."}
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
