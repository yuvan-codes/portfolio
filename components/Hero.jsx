"use client";

import { useCallback, useEffect, useState } from "react";
import { ACCENT, LINE, MUTED, INK, Reveal, useReadout } from "./ui";

function Row({ label, value, accent }) {
  return (
    <div className="flex justify-between items-center mt-1">
      <span>{label}</span>
      <span style={{ color: accent ? ACCENT : INK }}>{value}</span>
    </div>
  );
}

export default function Hero() {
  const readout = useReadout();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = useCallback((e) => {
    const { innerWidth: w, innerHeight: h } = window;
    setTilt({ x: (e.clientX / w - 0.5) * 2, y: (e.clientY / h - 0.5) * 2 });
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [onMove]);

  return (
    <section
      id="top"
      className="relative flex flex-col justify-center overflow-hidden px-7"
      style={{ minHeight: "100svh", paddingTop: 120, paddingBottom: 60 }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(237,237,234,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(237,237,234,0.035) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse 80% 60% at 60% 30%, black 40%, transparent 100%)",
        }}
      />

      <div
        className="absolute hidden md:block font-mono text-[11px] rounded p-4"
        style={{
          top: 110,
          right: 40,
          minWidth: 190,
          color: MUTED,
          border: `1px solid ${LINE}`,
          background: "rgba(255,255,255,0.015)",
          transform: `translate(${tilt.x * 6}px, ${tilt.y * 6}px)`,
          transition: "transform 0.3s ease-out",
        }}
      >
        <div style={{ color: ACCENT }} className="tracking-[2px] mb-2">
          SYSTEM.STATUS
        </div>
        <Row label="SIGNAL" value={`${readout.sig > 0 ? "+" : ""}${readout.sig}`} />
        <Row label="VOL" value={`${readout.vol}%`} />
        <Row label="LATENCY" value={`${readout.lat}ms`} />
        <Row label="STATE" value="ACTIVE" accent />
      </div>

      <div className="max-w-3xl">
        <Reveal>
          <div className="font-mono text-xs tracking-[3px] mb-6" style={{ color: MUTED }}>
            COMPUTER SCIENCE — AI/ML · SOFTWARE ENGINEERING · QUANT SYSTEMS
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h1
            className="font-display font-bold leading-[0.98] tracking-tight"
            style={{ color: INK, fontSize: "clamp(2.6rem, 8vw, 6.2rem)" }}
          >
            Yuvan Shankar
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <h2
            className="font-display font-medium mt-3 tracking-tight"
            style={{ color: MUTED, fontSize: "clamp(1.3rem, 3.4vw, 2.1rem)" }}
          >
            I build systems that turn data into decisions.
          </h2>
        </Reveal>
        <Reveal delay={0.24}>
          <p className="text-base leading-relaxed mt-5 max-w-md" style={{ color: MUTED }}>
            A 2026 CS graduate working across AI engineering, full-stack
            software and quantitative finance — moving ideas from model to
            running system.
          </p>
        </Reveal>
        <Reveal delay={0.32}>
          <div className="flex flex-wrap gap-4 mt-9 font-mono text-[13px] tracking-wide">
            <a
              href="#work"
              className="px-6 py-3 rounded font-medium"
              style={{ background: ACCENT, color: "#151107" }}
            >
              EXPLORE THE WORK →
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded"
              style={{ border: `1px solid ${LINE}`, color: INK }}
            >
              RÉSUMÉ ↓
            </a>
          </div>
        </Reveal>
      </div>

      <div className="absolute bottom-8 left-7 hidden md:flex items-center gap-2 font-mono text-[11px]" style={{ color: MUTED }}>
        <span className="w-5 h-px" style={{ background: MUTED }} />
        SCROLL
      </div>
    </section>
  );
}
