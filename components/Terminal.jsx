"use client";

import { useEffect, useRef, useState } from "react";
import { ACCENT, LINE, MUTED, INK, BG_SURFACE, bgA } from "./ui";
import { PROFILE, EXPERIENCE, PROJECTS, CERTIFICATIONS } from "@/lib/portfolioData";
import { TECH } from "@/lib/techStack";
import { useMode } from "@/lib/ModeContext";

const HELP = [
  "available commands:",
  "  help        show this list",
  "  about       who is yuvan",
  "  experience  work history",
  "  projects    things I've built",
  "  skills      technical stack",
  "  certs       certifications",
  "  contact     get in touch",
  "  github      open github",
  "  resume      open resume",
  "  recruiter   switch to recruiter view",
  "  engineer    switch to engineer view",
  "  clear       clear the screen",
];

function runCommand(cmd, { setMode }) {
  const c = cmd.trim().toLowerCase();
  switch (c) {
    case "help":
      return HELP;
    case "about":
      return [`${PROFILE.name}`, PROFILE.role, PROFILE.location];
    case "experience":
      return EXPERIENCE.flatMap((e) => [`${e.role} — ${e.org} (${e.period})`, ...e.bullets.map((b) => `  · ${b}`)]);
    case "projects":
      return PROJECTS.map((p) => `${p.name} — ${p.oneLine}`);
    case "skills":
      return [Object.values(TECH).map((t) => t.name).join(", ")];
    case "certs":
    case "certifications":
      return CERTIFICATIONS.map((c) => `${c.title} — ${c.issuer} (${c.year})`);
    case "contact":
      return [`email: ${PROFILE.email}`, `github: ${PROFILE.github}`, `linkedin: ${PROFILE.linkedin}`];
    case "github":
      window.open(PROFILE.github, "_blank");
      return ["opening github ..."];
    case "resume":
      if (PROFILE.resumeUrl) {
        window.open(PROFILE.resumeUrl, "_blank");
        return ["opening resume ..."];
      }
      return ["resume link not set yet — see lib/portfolioData.js"];
    case "recruiter":
      setMode("recruiter");
      return ["switched to recruiter view"];
    case "engineer":
      setMode("engineer");
      return ["switched to engineer view"];
    case "clear":
      return null;
    case "":
      return [];
    default:
      return [`command not found: ${c} — try "help"`];
  }
}

export default function Terminal() {
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState([
    "yuvan-shankar terminal v1.0 — type 'help' to get started",
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const { setMode } = useMode();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [history, open]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 10);
  }, [open]);

  function submit(e) {
    e.preventDefault();
    const out = runCommand(input, { setMode });
    if (out === null) {
      setHistory([]);
    } else {
      setHistory((h) => [...h, `$ ${input}`, ...out]);
    }
    setInput("");
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 font-mono text-xs rounded px-3 py-2 hidden sm:block"
        style={{ border: `1px solid ${LINE}`, color: MUTED, background: bgA(0.6), backdropFilter: "blur(6px)" }}
      >
        $ ./yuvan
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center px-4 pb-4 sm:pb-0"
          style={{ background: bgA(0.75) }}
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-md overflow-hidden font-mono text-[13px]"
            style={{ background: BG_SURFACE, border: `1px solid ${LINE}` }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-2.5" style={{ borderBottom: `1px solid ${LINE}`, color: MUTED }}>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ background: ACCENT }} />
                yuvan@portfolio: ~
              </span>
              <button onClick={() => setOpen(false)} className="text-xs">
                CLOSE ✕
              </button>
            </div>
            <div className="px-4 py-3 overflow-y-auto" style={{ maxHeight: "50vh" }}>
              {history.map((line, i) => (
                <div key={i} style={{ color: line.startsWith("$") ? ACCENT : MUTED, whiteSpace: "pre-wrap" }} className="py-[1px]">
                  {line}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>
            <form onSubmit={submit} className="flex items-center gap-2 px-4 py-3" style={{ borderTop: `1px solid ${LINE}` }}>
              <span style={{ color: ACCENT }}>$</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent outline-none"
                style={{ color: INK }}
                placeholder="type a command..."
                autoComplete="off"
              />
            </form>
          </div>
        </div>
      )}
    </>
  );
}
