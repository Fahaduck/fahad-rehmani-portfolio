"use client";
import { useState } from "react";

export default function AuditForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("failed");
      try {
        const prev = JSON.parse(localStorage.getItem("nexflow_leads") || "[]");
        prev.push({ ...payload, at: new Date().toISOString() });
        localStorage.setItem("nexflow_leads", JSON.stringify(prev));
      } catch {}
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }
  const input =
    "w-full border border-[#0F1F3D]/25 bg-white px-4 py-3 text-[#0F1F3D] placeholder:text-[#0F1F3D]/40 focus:outline-none focus:ring-2 focus:ring-[#2563EB]";
  if (status === "done")
    return (
      <div className="bg-[#0F1F3D] p-6 text-[#FAF7F2]">
        <p className="text-lg font-semibold">Request received.</p>
        <p className="mt-2 text-sm opacity-80">
          We will review your business and reply from fahad@fahadrehmani.com. Want a faster
          start? Book the intro call directly.
        </p>
        <a
          href="https://cal.com/fahad-rehmani-6dcwr8/intro-call"
          className="mt-4 inline-block bg-[#C9A227] px-5 py-3 font-semibold text-[#0F1F3D]"
        >
          Book intro call
        </a>
      </div>
    );
  return (
    <form onSubmit={onSubmit} className="grid gap-4" aria-label="Request a free audit">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-semibold">
          Your name
          <input name="name" required autoComplete="name" placeholder="Jane Cooper" className={input} />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Business name
          <input name="business" required autoComplete="organization" placeholder="Cooper Plumbing" className={input} />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm font-semibold">
        Work email
        <input name="email" type="email" required autoComplete="email" placeholder="jane@cooperplumbing.com" className={input} />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">
        <span>Website <span className="font-normal opacity-60">(optional)</span></span>
        <input name="website" autoComplete="url" placeholder="cooperplumbing.com" className={input} />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">
        Where does work get stuck today?
        <textarea
          name="pain"
          required
          rows={4}
          placeholder="Leads, quotes, follow ups, scheduling, invoicing. Tell it plainly."
          className={input}
        />
      </label>
      <button
        disabled={status === "sending"}
        className="bg-[#2563EB] px-6 py-3.5 font-semibold text-white transition hover:bg-[#1D4FD1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227] disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Request free audit"}
      </button>
      {status === "error" && (
        <p className="text-sm text-red-700">
          Something failed. Email fahad@fahadrehmani.com instead.
        </p>
      )}
    </form>
  );
}
