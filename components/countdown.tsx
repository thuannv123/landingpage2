"use client";

import { useEffect, useState } from "react";
import { cn } from "./ui";

/** Milliseconds until the next 24:00 in Vietnam time (UTC+7, no DST). */
function msToMidnightVN(now = Date.now()) {
  const VN_OFFSET = 7 * 3600_000;
  const local = now + VN_OFFSET;
  const nextMidnight = Math.floor(local / 86_400_000 + 1) * 86_400_000;
  return nextMidnight - local;
}

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, "0"));
}

/**
 * Daily countdown to 24:00 (Vietnam time); restarts automatically the next day (brief S02).
 * Renders "--" on the server and before hydration to avoid a mismatch.
 */
export function Countdown({ variant = "inline", className }: { variant?: "inline" | "blocks"; className?: string }) {
  const [ms, setMs] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setMs(msToMidnightVN());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const [h, m, s] = ms === null ? ["--", "--", "--"] : parts(ms);

  if (variant === "inline") {
    return (
      <span className={cn("font-mono tabular-nums", className)} aria-label={`Còn ${h} giờ ${m} phút ${s} giây`}>
        {h}:{m}:{s}
      </span>
    );
  }

  return (
    <div className={cn("flex items-center gap-2", className)} role="timer" aria-label={`Còn ${h} giờ ${m} phút ${s} giây`}>
      {[
        [h, "Giờ"],
        [m, "Phút"],
        [s, "Giây"],
      ].map(([v, label], i) => (
        <div key={label} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden className="text-2xl font-bold text-white/40">:</span>}
          <div className="min-w-16 rounded-xl bg-white/10 px-3 py-2 text-center ring-1 ring-white/15">
            <span className="block font-mono text-3xl font-bold tabular-nums">{v}</span>
            <span className="text-[0.6875rem] uppercase tracking-[0.12em] text-white/60">{label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
