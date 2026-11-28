"use client";

import { useState, type FormEvent } from "react";
import { PROPERTY_TYPES, SERVICES, waHref } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

type State = { kind: "idle" } | { kind: "sending" } | { kind: "error"; msg: string } | { kind: "done"; wa: string; name: string };

export default function ContactForm() {
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please call or WhatsApp us.");
      const msg = [
        "Hello Sawariya Home Decor, I'd like a free site visit.",
        "",
        `Name: ${data.name}`,
        `Mobile: ${data.phone}`,
        data.area && `Area: ${data.area}`,
        `Service: ${data.service}`,
        `Property: ${data.property}`,
        data.message && `Message: ${data.message}`,
      ].filter(Boolean).join("\n");
      setState({ kind: "done", wa: waHref(msg), name: data.name.split(" ")[0] });
      form.reset();
    } catch (err) {
      setState({ kind: "error", msg: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  if (state.kind === "done") {
    return (
      <div className="form form--done" role="status">
        <div className="form__tick" aria-hidden="true" />
        <h3>Thank you, {state.name}!</h3>
        <p>We have received your enquiry. Our team will call you shortly to fix a time for the site visit.</p>
        <p className="form__small">Want a faster reply? Send the same details on WhatsApp:</p>
        <a className="btn btn--wa btn--block" href={state.wa} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> Send on WhatsApp
        </a>
        <button type="button" className="form__again" onClick={() => setState({ kind: "idle" })}>Submit another enquiry</button>
      </div>
    );
  }

  const sending = state.kind === "sending";
  return (
    <form className="form" onSubmit={onSubmit}>
      <h3>Enquiry Form</h3>
      <div className="form__row">
        <label>Name *<input name="name" required minLength={2} maxLength={80} autoComplete="name" /></label>
        <label>Mobile *<input name="phone" type="tel" required inputMode="tel" autoComplete="tel" pattern="[0-9+ \-]{10,16}" title="10-digit mobile number" /></label>
      </div>
      <label>Area / Locality<input name="area" maxLength={120} placeholder="e.g. Hatwas, Pipariya" /></label>
      <label>Service required
        <select name="service" defaultValue={SERVICES[0].name}>
          {SERVICES.map((s) => <option key={s.name}>{s.name}</option>)}
          <option>Other</option>
        </select>
      </label>
      <label>Property type
        <select name="property" defaultValue={PROPERTY_TYPES[0]}>
          {PROPERTY_TYPES.map((p) => <option key={p}>{p}</option>)}
        </select>
      </label>
      <label>Message<textarea name="message" rows={3} maxLength={1500} placeholder="Rooms, size, preferred date for site visit…" /></label>
      {/* Honeypot – hidden from people, bots fill it in */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      {state.kind === "error" && <p className="form__error" role="alert">{state.msg}</p>}
      <button className="btn btn--gold btn--block" type="submit" disabled={sending}>
        {sending ? "Sending…" : "Book Free Site Visit"}
      </button>
      <p className="form__small">We&apos;ll only use your number to contact you about this enquiry.</p>
    </form>
  );
}
