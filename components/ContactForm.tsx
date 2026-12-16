"use client";

import { useState } from "react";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

const packages = [
  "Landing page",
  "Business website",
  "Android app / MVP",
  "Something else",
];

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [viaEmail, setViaEmail] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const pkg = String(fd.get("package") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    if (!name || !email || !message) return;

    if (site.formspreeId) {
      setStatus("sending");
      try {
        const res = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ name, email, package: pkg, message }),
        });
        if (!res.ok) throw new Error("request failed");
        setViaEmail(false);
        setStatus("sent");
        form.reset();
      } catch {
        setStatus("error");
      }
    } else {
      const subject = encodeURIComponent(
        `Project enquiry — ${pkg || "New project"}`,
      );
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nLooking for: ${pkg}\n\n${message}`,
      );
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setViaEmail(true);
      setStatus("sent");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex h-full flex-col justify-center border-t border-paper/15 pt-10">
        <span className="label text-accent">Thanks</span>
        <p className="mt-4 font-display text-4xl leading-tight text-paper">
          {viaEmail ? "Your email app is ready." : "Message sent."}
        </p>
        <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-paper/65">
          {viaEmail
            ? `Hit send in your mail app and it lands in my inbox. If nothing opened, email me directly at ${site.email}.`
            : "I'll reply within 24 hours, usually sooner — with a clear answer and a price."}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="label mt-8 w-fit text-paper/60 underline-offset-4 hover:text-paper hover:underline"
        >
          Send another →
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <label className="block">
          <span className="label text-paper/50">Your name</span>
          <input
            name="name"
            required
            autoComplete="name"
            className="field mt-1"
            placeholder="Your name"
          />
        </label>
        <label className="block">
          <span className="label text-paper/50">Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="field mt-1"
            placeholder="you@company.com"
          />
        </label>
      </div>

      <label className="block">
        <span className="label text-paper/50">What do you need?</span>
        <select name="package" className="field mt-1" defaultValue="Landing page">
          {packages.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="label text-paper/50">Tell me about the project</span>
        <textarea
          name="message"
          required
          rows={4}
          className="field mt-1 resize-none"
          placeholder="What it's for, when you need it, anything you already have…"
        />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="group inline-flex w-full items-center justify-between rounded-full bg-paper px-7 py-4 text-sm font-medium text-ink transition-colors hover:bg-accent hover:text-paper disabled:opacity-60"
      >
        <span>{status === "sending" ? "Sending…" : "Send message"}</span>
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </button>

      <p className="text-xs leading-relaxed text-paper/40">
        {site.formspreeId
          ? "No spam, no newsletter — your details go straight to my inbox."
          : "This opens your email app with the message pre-filled — just hit send."}
      </p>

      {status === "error" && (
        <p
          role="alert"
          className="rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-paper"
        >
          Something went wrong sending the form. Email me directly at{" "}
          <a className="underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
