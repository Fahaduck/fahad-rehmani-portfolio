const columns = [
  {
    name: "Leads in",
    tickets: [
      { title: "Bathroom refit", meta: "form · replied 4 min", state: "ok" },
      { title: "Boiler repair", meta: "call · visit booked", state: "ok" },
      { title: "Kitchen quote", meta: "message · no reply", state: "leak" },
    ],
  },
  {
    name: "Quotes out",
    tickets: [
      { title: "Quote 118", meta: "follow up due today", state: "ok" },
      { title: "Quote 121", meta: "approved · schedule it", state: "ok" },
      { title: "Quote 109", meta: "6 days · never chased", state: "leak" },
    ],
  },
  {
    name: "Jobs running",
    tickets: [
      { title: "Job 204", meta: "assigned · confirmed", state: "ok" },
      { title: "Job 207", meta: "materials ordered", state: "ok" },
      { title: "Job 198", meta: "won · nobody assigned", state: "leak" },
    ],
  },
] as const;

export default function AuditDashboard() {
  return (
    <figure
      className="overflow-hidden border border-[#0F1F3D]/15 bg-white "
      aria-label="Example audit dashboard showing leads, quotes and jobs, with stalled items flagged"
    >
      <div className="flex items-center justify-between border-b border-[#0F1F3D]/10 px-5 py-3">
        <span className="text-sm font-semibold text-[#0F1F3D]">
          Audit view, where work stalls
        </span>
        <span className="bg-[#C9A227]/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#7A5E10]">
          example
        </span>
      </div>
      <div className="grid sm:grid-cols-3">
        {columns.map((col, i) => (
          <div
            key={col.name}
            className={`px-4 py-4 ${i > 0 ? "border-t border-[#0F1F3D]/10 sm:border-l sm:border-t-0" : ""}`}
          >
            <h3 className="text-[13px] font-semibold text-[#0F1F3D]/55">
              {col.name}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {col.tickets.map((t) => (
                <li
                  key={t.title}
                  className={
                    t.state === "leak"
                      ? "border border-[#B42318]/35 bg-[#B42318]/[0.05] px-3 py-2.5"
                      : "border border-[#0F1F3D]/10 bg-[#FAF7F2] px-3 py-2.5"
                  }
                >
                  <p className="text-[13px] font-semibold leading-snug text-[#0F1F3D]">{t.title}</p>
                  <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px] leading-snug text-[#0F1F3D]/60">
                    {t.state === "leak" && (
                      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full bg-[#B42318] opacity-60 motion-safe:animate-ping" />
                        <span className="relative inline-flex h-2 w-2 bg-[#B42318]" />
                      </span>
                    )}
                    {t.meta}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <figcaption className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#0F1F3D]/10 bg-[#0F1F3D] px-5 py-3 text-[13px] text-[#FAF7F2]">
        <span className="text-[13px] font-semibold text-[#C9A227]">
          Finding
        </span>
        <span>Three leaks share one cause. Nobody owns the next step, and that is fixable.</span>
      </figcaption>
    </figure>
  );
}
