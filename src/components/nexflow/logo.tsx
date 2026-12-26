export function NexFlowMark({ className = "h-12 w-12" }: { className?: string; ink?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="NexFlow logo">
      <rect width="64" height="64" fill="#111110" />
      <path d="M14 14v36M14 14l24 36M38 14v36" stroke="#FAF7F2" strokeWidth="7" fill="none" />
      <path d="M46 14v22M46 50v-8" stroke="#E85D04" strokeWidth="7" />
      <circle cx="46" cy="43" r="4" fill="#E85D04" />
    </svg>
  );
}
export function NexFlowLogo({ large = false }: { dark?: boolean; large?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3">
      <NexFlowMark className={large ? "h-14 w-14" : "h-11 w-11 sm:h-[52px] sm:w-[52px]"} />
      <span>
        <span className={`block font-black leading-none tracking-[-0.04em] ${large ? "text-4xl" : "text-[25px] sm:text-[30px]"}`}>Nex<span className="text-orange">Flow</span></span>
        <span className="mt-1 hidden whitespace-nowrap font-mono text-[10px] tracking-[0.16em] min-[430px]:block">AUDIT. BUILD. SYSTEMS.</span>
      </span>
    </span>
  );
}
export function FahadLogo() {
  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3.5">
      <NexFlowMark className="h-11 w-11 sm:h-[52px] sm:w-[52px]" />
      <span className="text-[27px] font-black sm:text-[30px] leading-none tracking-[-0.04em]">Fahad<span className="text-orange">.</span></span>
    </span>
  );
}
