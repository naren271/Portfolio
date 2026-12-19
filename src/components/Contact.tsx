"use client";

import { useState } from "react";
import { ArrowIcon, socialIcons } from "./Icons";
import { site } from "@/data/site";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [emailDraft, setEmailDraft] = useState("");
  const emailLink = `mailto:${site.email}`;

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get("name") ?? "").trim();
    const email = String(fields.get("email") ?? "").trim();
    const message = String(fields.get("message") ?? "").trim();
    if (!name || !email || !message || fields.get("company")) {
      setStatus("error");
      return;
    }

    const subject = `Portfolio enquiry from ${name}`;
    setEmailDraft(`${emailLink}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\n${name}\n${email}`)}`);
    fields.delete("company");
    fields.set("name", name);
    fields.set("email", email);
    fields.set("message", message);
    fields.set("access_key", site.formKey);
    fields.set("subject", subject);
    fields.set("from_name", `${site.fullName} Portfolio`);
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(15000),
        body: fields,
      });
      const result = await response.json();
      if (!response.ok || result?.success !== true) throw new Error("Submission failed");
      form.reset();
      setEmailDraft("");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="sec contact" aria-labelledby="contact-title">
      <div className="sec-inner sec-head">
        <h2 id="contact-title">Contact</h2>
        <p className="sec-lead">Have a project in mind, or a role to fill? Send me a message.</p>
      </div>
      <div className="sec-inner contact-grid">
        <div className="contact-copy">
          <h3>Contact details</h3>
          <a className="contact-email" href={emailLink}>{site.email} <ArrowIcon /></a>
          <p>{site.location}</p>
          <p>{site.availability}</p>
          <div className="socials">
            {site.socials.map((social) => {
              const Icon = socialIcons[social.label];
              return (
                <a key={social.label} href={social.href} aria-label={social.label} target="_blank" rel="noopener noreferrer">
                  {Icon ? <Icon /> : social.label[0]}
                </a>
              );
            })}
          </div>
        </div>
        {site.formKey && (
          <form method="post" onSubmit={onSubmit} aria-label="Send a message" aria-busy={status === "sending"}>
            <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <label>
              Name
              <input name="name" required autoComplete="name" />
            </label>
            <label>
              Email
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              Message
              <textarea name="message" required />
            </label>
            <button className="btn send" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message"} <ArrowIcon />
            </button>
            <div role="alert">
              {status === "error" && (
                <p className="form-status error">
                  The form couldn’t confirm your message. Your text is still here. Try again or{" "}
                  <a href={emailDraft || emailLink}>open an email draft</a>.
                </p>
              )}
            </div>
            <div role="status">
              {status === "sent" && <p className="form-status sent">Message received by the form.</p>}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
