"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ACCENT, LINE, MUTED, INK, BG_SURFACE, bgA, accentA } from "./ui";
import { PROFILE } from "@/lib/portfolioData";
import { useMode } from "@/lib/ModeContext";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);
  const { setMode } = useMode();

  const commands = useMemo(
    () => [
      { label: "Go to Work", action: () => scrollTo("work") },
      { label: "Go to Experience", action: () => scrollTo("experience") },
      { label: "Go to Projects", action: () => scrollTo("projects") },
      { label: "Go to Stack", action: () => scrollTo("stack") },
      { label: "Go to Certifications", action: () => scrollTo("certifications") },
      { label: "Go to Contact", action: () => scrollTo("contact") },
      { label: "Switch to Recruiter View", action: () => setMode("recruiter") },
      { label: "Switch to Engineer View", action: () => setMode("engineer") },
      { label: "Open GitHub", action: () => window.open(PROFILE.github, "_blank") },
      { label: "Open LinkedIn", action: () => window.open(PROFILE.linkedin, "_blank") },
      { label: "Copy Email", action: () => navigator.clipboard?.writeText(PROFILE.email) },
    ],
    [setMode]
  );

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    function onKey(e) {
      const isMeta = e.metaKey || e.ctrlKey;
      if (isMeta && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  function onInputKey(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const cmd = filtered[index];
      if (cmd) {
        cmd.action();
        setOpen(false);
      }
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center px-4"
      style={{ background: bgA(0.7), paddingTop: "14vh" }}
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg rounded-md overflow-hidden"
        style={{ background: BG_SURFACE, border: `1px solid ${LINE}` }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5" style={{ borderBottom: `1px solid ${LINE}` }}>
          <span className="font-mono text-sm" style={{ color: ACCENT }}>
            ›
          </span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKey}
            placeholder="Search portfolio..."
            className="flex-1 bg-transparent outline-none font-mono text-sm"
            style={{ color: INK }}
          />
          <span className="font-mono text-[10px]" style={{ color: MUTED }}>
            ESC
          </span>
        </div>
        <div className="max-h-72 overflow-y-auto py-1.5">
          {filtered.length === 0 && (
            <div className="px-4 py-4 font-mono text-sm" style={{ color: MUTED }}>
              No matching command.
            </div>
          )}
          {filtered.map((c, i) => (
            <button
              key={c.label}
              onMouseEnter={() => setIndex(i)}
              onClick={() => {
                c.action();
                setOpen(false);
              }}
              className="w-full text-left px-4 py-2.5 font-mono text-sm flex items-center justify-between"
              style={{
                color: i === index ? ACCENT : INK,
                background: i === index ? accentA(0.08) : "transparent",
              }}
            >
              {c.label}
              {i === index && <span>↵</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
