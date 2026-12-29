"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { ArrowIcon } from "./Icons";

/** Name, email and a line about the project. Send opens the visitor's own mail app with everything filled in,
 *  so the site needs no server and stores nothing. */
export default function ContactForm() {
  const [opened, setOpened] = useState(false);

  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const [name, email, message] = ["name", "email", "message"].map((key) => String(data.get(key) ?? "").trim());
    const body = [`Hi ${site.heroName},`, message, `${name}\n${email}`].filter(Boolean).join("\n\n").replace(/\n/g, "\r\n");
    const link = document.createElement("a");
    link.href = `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry from ${name}`)}&body=${encodeURIComponent(body)}`;
    link.click();
    setOpened(true);
  };

  return (
    <form className="contact-form" onSubmit={send}>
      <input name="name" type="text" autoComplete="name" required pattern=".*\S.*" title="Your name" placeholder="Name" aria-label="Your name" />
      <input name="email" type="email" autoComplete="email" required placeholder="Email" aria-label="Your email" />
      <div>
        <input name="message" type="text" placeholder="Your project" aria-label="Your project, in a line" />
        <button type="submit" className="btn btn-main">Send <ArrowIcon /></button>
      </div>
      <p role="status">{opened ? "Your mail app has the message ready. Press send there." : ""}</p>
    </form>
  );
}
