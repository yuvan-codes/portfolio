"use client";

import { useEffect, useRef, useState } from "react";
import { ACCENT, LINE, MUTED, INK, bgA } from "./ui";
import { useMode } from "@/lib/ModeContext";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { label: "Work", id: "work" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Stack", id: "stack" },
  { label: "Certs", id: "certifications" },
  { label: "Contact", id: "contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const ticking = useRef(false);
  const { mode, setMode } = useMode();
  const recruiter = mode === "recruiter";

  useEffect(() => {
    function onScroll() {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        setCompact(window.scrollY > 48);
        ticking.current = false;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-7 transition-all"
        style={{
          paddingTop: compact ? 12 : 20,
          paddingBottom: compact ? 12 : 20,
          backdropFilter: compact ? "blur(14px)" : "blur(10px)",
          background: compact
            ? bgA(0.92)
            : `linear-gradient(to bottom, ${bgA(0.85)}, ${bgA(0)})`,
          borderBottom: compact ? `1px solid ${LINE}` : "1px solid transparent",
        }}
      >
        <a href="#top" className="font-display font-bold text-[15px] tracking-wide" style={{ color: INK }}>
          YS<span style={{ color: ACCENT }}>_</span>
        </a>

        <div className="hidden md:flex items-center gap-5 font-mono text-xs tracking-wider">
          {!recruiter &&
            LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                style={{ color: MUTED }}
                className="hover:!text-[rgb(var(--ink))] transition-colors"
              >
                {l.label.toUpperCase()}
              </a>
            ))}

          <button
            onClick={() => setMode(recruiter ? "engineer" : "recruiter")}
            className="rounded-full px-3 py-1 flex items-center gap-1.5"
            style={{ border: `1px solid ${LINE}`, color: recruiter ? ACCENT : MUTED }}
            title="Toggle recruiter / engineer view"
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: recruiter ? ACCENT : MUTED }} />
            {recruiter ? "RECRUITER VIEW" : "ENGINEER MODE"}
          </button>

          <span className="hidden lg:flex items-center gap-1" style={{ color: MUTED }}>
            ⌘K
          </span>

          <ThemeToggle />
        </div>

        <div className="md:hidden flex items-center gap-3">
          <ThemeToggle />
          <button className="font-mono text-sm" style={{ color: INK }} onClick={() => setOpen((o) => !o)}>
            {open ? "CLOSE" : "MENU"}
          </button>
        </div>
      </nav>

      {open && (
        <div
          className="fixed inset-0 z-30 md:hidden flex flex-col items-center justify-center gap-7"
          style={{ background: bgA(0.98) }}
        >
          {!recruiter &&
            LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="font-display text-3xl"
                style={{ color: INK }}
              >
                {l.label}
              </a>
            ))}
          <button
            onClick={() => {
              setMode(recruiter ? "engineer" : "recruiter");
              setOpen(false);
            }}
            className="font-mono text-sm rounded-full px-4 py-2 mt-2"
            style={{ border: `1px solid ${LINE}`, color: recruiter ? ACCENT : MUTED }}
          >
            {recruiter ? "SWITCH TO ENGINEER MODE" : "SWITCH TO RECRUITER VIEW"}
          </button>
        </div>
      )}
    </>
  );
}
