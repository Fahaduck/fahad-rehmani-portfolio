"use client";
import { useState } from "react";
import { BOOKING, EMAIL } from "@/lib/site";

export default function AuditForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setStatus("sending");
    const payload = Object.fromEntries(new FormData(e.currentTarget).entries());
    const idempotencyKey = (globalThis.crypto?.randomUUID?.() || String(Date.now()));
    try {
      const res = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json", "Idempotency-Key": idempotencyKey }, body: JSON.stringify({ ...payload, idempotencyKey }) });
      if (!res.ok) throw new Error("failed");
      try {
        const prev = JSON.parse(localStorage.getItem("nexflow_leads") || "[]");
        prev.push({ ...payload, at: new Date().toISOString() });
        localStorage.setItem("nexflow_leads", JSON.stringify(prev));
      } catch {}
      setStatus("done");
    } catch { setStatus("error"); }
  }
  const input = "w-full border border-ink/30 bg-white px-4 py-3 text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-orange";
  if (status === "done") return (
    <div className="bg-ink p-6 text-bone">
      <p className="text-lg font-bold">Request received.</p>
      <p className="mt-2 text-sm opacity-80">We will review your business and reply from {EMAIL}. Want a faster start? Book the intro call directly.</p>
      <a href={BOOKING} className="mt-4 inline-flex min-h-[52px] w-full items-center justify-center bg-orange px-5 py-3 font-extrabold text-white sm:w-auto">Book intro call</a>
    </div>
  );
  return (
    <form onSubmit={onSubmit} className="grid gap-4" aria-label="Request a free audit">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-bold">Your name<input name="name" required autoComplete="name" placeholder="Jane Cooper" className={input} /></label>
        <label className="grid gap-1.5 text-sm font-bold">Business name<input name="business" required autoComplete="organization" placeholder="Cooper Plumbing" className={input} /></label>
      </div>
      <label className="grid gap-1.5 text-sm font-bold">Work email<input name="email" type="email" required autoComplete="email" placeholder="jane@cooperplumbing.com" className={input} /></label>
      <label className="grid gap-1.5 text-sm font-bold"><span>Website <span className="font-normal opacity-60">(optional)</span></span><input name="website" autoComplete="url" placeholder="cooperplumbing.com" className={input} /></label>
      <label className="grid gap-1.5 text-sm font-bold">Where does work get stuck today?
        <textarea name="pain" required rows={4} placeholder="Leads, quotes, follow ups, scheduling, invoicing. Tell it plainly." className={input} /></label>
      <input name="company_url" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button disabled={status === "sending"} className="min-h-[56px] w-full bg-ink px-6 py-4 text-lg font-extrabold text-bone hover:bg-orange hover:text-white disabled:opacity-60 sm:w-auto">
        {status === "sending" ? "Sending..." : "Request free audit"}
      </button>
      {status === "error" && <p className="text-sm font-semibold text-red-700">Something failed. Email {EMAIL} instead.</p>}
    </form>
  );
}
