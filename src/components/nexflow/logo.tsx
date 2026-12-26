export function NexFlowMark({
  className = "h-9 w-9",
  ink = "#FAF7F2",
}: {
  className?: string;
  ink?: string;
}) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="NexFlow logo" fill="none">
      {/* two work channels in: leads and jobs, thick enough to read at 16px */}
      <path d="M2 13h14" stroke={ink} strokeWidth="7" strokeLinecap="round" />
      <path d="M2 35h14" stroke={ink} strokeWidth="7" strokeLinecap="round" opacity="0.45" />
      {/* the leak channel, gold, runs through the audit gate */}
      <path d="M2 24h20" stroke="#C9A227" strokeWidth="7" strokeLinecap="round" />
      {/* audit gate: bold chevron the work must pass */}
      <path d="M24 6l14 18-14 18" stroke={ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      {/* one clean line out */}
      <path d="M38 24h8" stroke="#C9A227" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

export function NexFlowLogo({ dark = false, large = false }: { dark?: boolean; large?: boolean }) {
  const ink = dark ? "#0F1F3D" : "#FAF7F2";
  return (
    <span className="inline-flex items-center gap-2.5">
      <NexFlowMark ink={ink} className={large ? "h-12 w-12" : "h-9 w-9"} />
      <span
        className={`font-heading font-bold leading-none tracking-tight ${large ? "text-4xl" : "text-[26px]"}`}
        style={{ color: ink }}
      >
        Nex<span className="text-[#C9A227]">Flow</span>
      </span>
    </span>
  );
}
