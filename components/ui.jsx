"use client";

import { useEffect, useRef, useState } from "react";

/* ────────────────────────────────────────────────────────────
   Theme-aware color tokens. Every value below resolves through
   a CSS custom property (see app/globals.css), so switching the
   `.light` class on <html> re-themes every component that
   imports these — no per-component edits needed.
   ──────────────────────────────────────────────────────────── */
export const BG = "rgb(var(--bg))";
export const BG_RAISED = "rgb(var(--bg-raised))";
export const BG_SURFACE = "rgb(var(--bg-surface))";
export const INK = "rgb(var(--ink))";
export const MUTED = "rgb(var(--muted))";
export const ACCENT = "rgb(var(--accent))";
export const ACCENT_2 = "rgb(var(--accent-2))";
export const ACCENT_3 = "rgb(var(--accent-3))";
export const LINE = "rgb(var(--line) / var(--line-alpha))";

export const bgA = (a) => `rgb(var(--bg) / ${a})`;
export const surfaceA = (a) => `rgb(var(--bg-surface) / ${a})`;
export const inkA = (a) => `rgb(var(--ink) / ${a})`;
export const accentA = (a) => `rgb(var(--accent) / ${a})`;

/* live-updating instrument readout — purely decorative, client-only */
export function useReadout() {
  const [vals, setVals] = useState({ sig: 42.7, vol: 14.82, lat: 8 });
  useEffect(() => {
    const id = setInterval(() => {
      setVals((v) => ({
        sig: +(v.sig + (Math.random() - 0.5) * 1.4).toFixed(1),
        vol: +Math.max(6, v.vol + (Math.random() - 0.5) * 0.9).toFixed(2),
        lat: Math.max(3, Math.round(v.lat + (Math.random() - 0.5) * 3)),
      }));
    }, 1800);
    return () => clearInterval(id);
  }, []);
  return vals;
}

export function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setShown(true),
      { threshold: 0.18 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, shown];
}

export function Reveal({ children, delay = 0, className = "" }) {
  const [ref, shown] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        transform: shown ? "translateY(0)" : "translateY(18px)",
        opacity: shown ? 1 : 0,
        transition: `opacity 0.7s cubic-bezier(.16,1,.3,1) ${delay}s, transform 0.7s cubic-bezier(.16,1,.3,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export function Eyebrow({ n, children }) {
  return (
    <div className="flex items-center gap-3 mb-6 font-mono">
      <span style={{ color: ACCENT }} className="text-xs tracking-[2px]">
        {n}
      </span>
      <span style={{ background: LINE }} className="w-7 h-px" />
      <span style={{ color: MUTED }} className="text-xs tracking-[3px]">
        {String(children).toUpperCase()}
      </span>
    </div>
  );
}

export function Section({ id, children, raised = false }) {
  return (
    <section
      id={id}
      className="border-t px-7 py-28 md:py-32 relative"
      style={{ borderColor: LINE, background: raised ? BG_RAISED : "transparent" }}
    >
      <div className="max-w-5xl mx-auto">{children}</div>
    </section>
  );
}
