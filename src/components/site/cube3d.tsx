"use client";
import { useEffect, useRef } from "react";

/* Lightweight CSS 3D: rotating NexFlow cube with leak-flow orbit.
   No three.js. Mouse tilts it, it idles on its own, reduced motion
   gets a static angled cube. Decorative, aria-hidden. */
export default function Cube3D() {
  const wrap = useRef<HTMLDivElement>(null);
  const cube = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cube.current;
    const host = wrap.current;
    if (!el || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.transform = "rotateX(-18deg) rotateY(32deg)";
      return;
    }
    let rx = -18, ry = 32, trx = -18, try_ = 32, idle = 0, raf = 0, last = performance.now();
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      try_ = 32 + dx * 70;
      trx = -18 - dy * 46;
      idle = 0;
    };
    const tick = (now: number) => {
      const dt = Math.min(50, now - last); last = now;
      idle += dt;
      if (idle > 2600) try_ += dt * 0.018; // slow idle spin
      rx += (trx - rx) * 0.06;
      ry += (try_ - ry) * 0.06;
      el.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", onMove); };
  }, []);

  const face = "cube-face";
  return (
    <div ref={wrap} aria-hidden="true" className="cube-stage">
      <div className="cube-orbit"><span className="cube-dot" /><span className="cube-dot d-2" /><span className="cube-dot d-3" /></div>
      <div ref={cube} className="cube">
        <div className={`${face} f-front`}><span className="cube-n">N</span><span className="cube-word">NEXFLOW</span></div>
        <div className={`${face} f-back`}><span className="cube-word big">AUDIT</span></div>
        <div className={`${face} f-right`}><span className="cube-word big">BUILD</span></div>
        <div className={`${face} f-left`}><span className="cube-word big">SYSTEMS</span></div>
        <div className={`${face} f-top`}><span className="cube-leak" /></div>
        <div className={`${face} f-bottom`}><span className="cube-word">NO LEAKS</span></div>
      </div>
      <p className="cube-caption">AUDIT. BUILD. SYSTEMS.</p>
    </div>
  );
}
