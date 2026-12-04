"use client";

import { useId, useState, type FormEvent } from "react";
import { OPTIN_CONSENT_TEXT, OPTIN_THANKS, type OptInSource } from "@/lib/staff/newsletter/optin-copy";

type Status = "idle" | "sending" | "done" | "error";

/**
 * "Get my updates" (PLAT-871): the public sign-up, mirroring Business Rocket's lead form. Email
 * and an optional first name. Nothing is pre-ticked: the consent text sits under the button and
 * pressing the button is the consent. The button is off while a sign-up is on its way (no double
 * submit); the hidden `company` field is the honeypot. After it goes through the form is replaced
 * by a thank-you. Posts to /api/newsletter/optin on this site only.
 */
export function UpdatesSignup({ source, heading = "Get my updates" }: { source: OptInSource; heading?: string }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setMessage("");
    const company = String(new FormData(event.currentTarget).get("company") || "");
    try {
      const res = await fetch("/api/newsletter/optin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, firstName, source, page: window.location.pathname, company }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; message?: string; error?: string } | null;
      if (!res.ok || !data?.ok) {
        setStatus("error");
        setMessage(data?.error || "I could not save that. Try again in a minute.");
        return;
      }
      setStatus("done");
      setMessage(data.message || OPTIN_THANKS);
    } catch {
      setStatus("error");
      setMessage("I could not save that. Check your connection and try again.");
    }
  }

  return (
    <section className="signup" aria-labelledby={`${id}-h`} data-signup={source}>
      <h2 className="signup-heading" id={`${id}-h`}>
        {heading}
      </h2>
      {status === "done" ? (
        <p className="signup-thanks" role="status">
          {message}
        </p>
      ) : (
        <form className="signup-form" onSubmit={onSubmit} noValidate={false}>
          <p className="signup-lede">New guides and what I learn doing AI training and UGC project work, by email.</p>
          <div className="signup-fields">
            <label className="signup-field" htmlFor={`${id}-email`}>
              <span>Email</span>
              <input id={`${id}-email`} type="email" name="email" required autoComplete="email" inputMode="email" maxLength={254} placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label className="signup-field" htmlFor={`${id}-name`}>
              <span>First name (optional)</span>
              <input id={`${id}-name`} type="text" name="firstName" autoComplete="given-name" maxLength={60} value={firstName} onChange={(e) => setFirstName(e.target.value)} />
            </label>
            {/* Honeypot: hidden from people and from assistive tech. A filled one stores nothing. */}
            <div className="signup-hp" aria-hidden="true">
              <label htmlFor={`${id}-company`}>Company</label>
              <input id={`${id}-company`} type="text" name="company" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>
            <button type="submit" className="button signup-button" disabled={status === "sending"}>
              {status === "sending" ? "Signing you up…" : "Get my updates"}
            </button>
          </div>
          {status === "error" ? (
            <p className="signup-error" role="alert">
              {message}
            </p>
          ) : null}
          <p className="signup-consent">{OPTIN_CONSENT_TEXT}</p>
        </form>
      )}
    </section>
  );
}
