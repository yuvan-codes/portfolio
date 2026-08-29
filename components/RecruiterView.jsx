"use client";

import { ACCENT, LINE, MUTED, INK } from "./ui";
import { PROFILE, EDUCATION, EXPERIENCE, PROJECTS, SKILLS, CERTIFICATIONS } from "@/lib/portfolioData";
import { useMode } from "@/lib/ModeContext";

function Block({ title, children }) {
  return (
    <div className="mb-14">
      <div className="font-mono text-xs tracking-[2px] mb-5" style={{ color: ACCENT }}>
        {title.toUpperCase()}
      </div>
      {children}
    </div>
  );
}

export default function RecruiterView() {
  const { setMode } = useMode();

  function goToProject(href) {
    setMode("engineer");
    const id = href.replace("#", "");
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 60);
  }

  return (
    <main className="px-7 max-w-3xl mx-auto" style={{ paddingTop: 130, paddingBottom: 100 }}>
      <h1 className="font-display font-bold" style={{ color: INK, fontSize: "clamp(2rem, 5vw, 3rem)" }}>
        {PROFILE.name}
      </h1>
      <p className="text-base mt-2" style={{ color: MUTED }}>
        {PROFILE.role}
      </p>
      <p className="font-mono text-xs mt-1" style={{ color: MUTED }}>
        {PROFILE.location}
      </p>

      <div className="flex flex-wrap gap-3 mt-6 font-mono text-xs">
        <a href={`mailto:${PROFILE.email}`} className="rounded px-4 py-2" style={{ border: `1px solid ${LINE}`, color: INK }}>
          EMAIL
        </a>
        <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="rounded px-4 py-2" style={{ border: `1px solid ${LINE}`, color: INK }}>
          LINKEDIN
        </a>
        <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="rounded px-4 py-2" style={{ border: `1px solid ${LINE}`, color: INK }}>
          GITHUB
        </a>
        {PROFILE.resumeUrl ? (
          <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="rounded px-4 py-2" style={{ background: ACCENT, color: "#151107" }}>
            DOWNLOAD RÉSUMÉ
          </a>
        ) : (
          <span className="rounded px-4 py-2" style={{ border: `1px solid ${LINE}`, color: MUTED }}>
            RÉSUMÉ LINK NOT SET
          </span>
        )}
      </div>

      <div style={{ marginTop: 56 }}>
        <Block title="Education">
          <div className="font-display font-semibold text-lg" style={{ color: INK }}>
            {EDUCATION.school}
          </div>
          <div className="text-sm mt-1" style={{ color: MUTED }}>
            {EDUCATION.degree}
          </div>
          <div className="font-mono text-xs mt-1" style={{ color: MUTED }}>
            {EDUCATION.detail}
          </div>
        </Block>

        <Block title="Experience">
          <div className="flex flex-col gap-8">
            {EXPERIENCE.map((e) => (
              <div key={e.org}>
                <div className="flex items-baseline justify-between flex-wrap gap-x-3">
                  <div className="font-display font-semibold text-lg" style={{ color: INK }}>
                    {e.role} — {e.org}
                  </div>
                  <div className="font-mono text-xs" style={{ color: MUTED }}>
                    {e.period}
                  </div>
                </div>
                <ul className="mt-2.5 space-y-1.5">
                  {e.bullets.map((b) => (
                    <li key={b} className="text-sm leading-relaxed flex gap-2" style={{ color: MUTED }}>
                      <span style={{ color: ACCENT }}>›</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Top Projects">
          <div className="grid sm:grid-cols-2 gap-4">
            {PROJECTS.map((p) => (
              <button
                key={p.name}
                onClick={() => goToProject(p.href)}
                className="rounded-md px-5 py-4 block text-left"
                style={{ border: `1px solid ${LINE}` }}
              >
                <div className="font-mono text-[10px] tracking-wide mb-1.5" style={{ color: ACCENT }}>
                  {p.tag.toUpperCase()}
                </div>
                <div className="font-display font-semibold text-[15px]" style={{ color: INK }}>
                  {p.name}
                </div>
                <div className="text-sm mt-1.5 leading-snug" style={{ color: MUTED }}>
                  {p.oneLine}
                </div>
              </button>
            ))}
          </div>
        </Block>

        <Block title="Technical Skills">
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((s) => (
              <span key={s} className="text-sm rounded px-3 py-1.5" style={{ color: INK, border: `1px solid ${LINE}` }}>
                {s}
              </span>
            ))}
          </div>
        </Block>

        <Block title="Certifications">
          <ul className="space-y-1.5">
            {CERTIFICATIONS.map((c) => (
              <li key={c.title} className="text-sm flex gap-2" style={{ color: MUTED }}>
                <span style={{ color: ACCENT }}>›</span>
                {c.title} — {c.issuer} ({c.year})
              </li>
            ))}
          </ul>
        </Block>
      </div>
    </main>
  );
}
