"use client";

import { useActionState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { sendContactMessage, type ContactState } from "@/app/actions/contact";

const initialState: ContactState = { status: "idle", message: "" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContactMessage, initialState);
  return (
    <form action={action} className="contact-form">
      <div className="form-row">
        <label>
          <span>Your name</span>
          <input autoComplete="name" maxLength={100} name="name" placeholder="Name" required />
        </label>
        <label>
          <span>Your email</span>
          <input autoComplete="email" maxLength={254} name="email" placeholder="you@example.com" required type="email" />
        </label>
      </div>
      <label>
        <span>What would you like to discuss?</span>
        <textarea maxLength={4000} name="message" placeholder="A project, a role, or a question…" required rows={5} />
      </label>
      <label className="contact-honeypot" aria-hidden="true">
        Company
        <input autoComplete="off" name="company" tabIndex={-1} />
      </label>
      <div className="contact-form-bottom">
        <p aria-live="polite" className={"form-message " + state.status}>{state.message}</p>
        <button className="button button-primary" disabled={pending} type="submit">
          {pending ? "Sending…" : "Send message"} <Send aria-hidden="true" size={15} />
        </button>
      </div>
      <p className="form-fallback">
        Prefer email? <a href="mailto:dishadhingra2003@gmail.com">Write to Disha <ArrowUpRight aria-hidden="true" size={13} /></a>
      </p>
    </form>
  );
}
