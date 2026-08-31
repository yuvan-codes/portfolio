"use client";

import { ACCENT, LINE, MUTED, INK } from "./ui";
import { PROFILE, EDUCATION, CERTIFICATIONS } from "@/lib/portfolioData";
import { techByCategory } from "@/lib/techStack";
import RecruiterHeader from "./RecruiterHeader";
import RecruiterWhy from "./RecruiterWhy";
import RecruiterSignals from "./RecruiterSignals";
import RecruiterExperience from "./RecruiterExperience";
import RecruiterProjects from "./RecruiterProjects";
import TechConstellation from "./TechConstellation";
import EmailCopyButton from "./EmailCopyButton";

const JUMPS = [
  { label: "Experience", id: "r-experience" },
  { label: "Projects", id: "r-projects" },
  { label: "Stack", id: "r-stack" },
];

function Block({ id, title, children }) {
  return (
    <div id={id} className="py-10" style={{ borderTop: `1px solid ${LINE}` }}>
      {title && (
        <div className="font-mono text-xs tracking-[2px] mb-5" style={{ color: ACCENT }}>
          {title.toUpperCase()}
        </div>
      )}
      {children}
    </div>
  );
}

export default function RecruiterView() {
  const categories = techByCategory();

  function jump(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main className="px-7 max-w-3xl mx-auto" style={{ paddingTop: 130, paddingBottom: 100 }}>
      <RecruiterHeader />

      <div className="flex flex-wrap gap-2 mt-6 font-mono text-[11px] tracking-wide">
        {JUMPS.map((j) => (
          <button
            key={j.id}
            onClick={() => jump(j.id)}
            className="rounded-full px-3 py-1"
            style={{ border: `1px solid ${LINE}`, color: MUTED }}
          >
            JUMP TO {j.label.toUpperCase()} ↓
          </button>
        ))}
      </div>

      <div style={{ marginTop: 44 }}>
        <p className="font-mono text-[11px] tracking-[2px] mb-3" style={{ color: ACCENT }}>
          30-SECOND SUMMARY
        </p>
        <p className="text-[17px] leading-relaxed max-w-2xl" style={{ color: INK }}>
          {PROFILE.summary}
        </p>
      </div>

      <Block>
        <RecruiterWhy />
      </Block>

      <Block>
        <RecruiterSignals />
      </Block>

      <Block id="r-experience">
        <RecruiterExperience />
      </Block>

      <Block id="r-projects">
        <RecruiterProjects />
      </Block>

      <Block id="r-stack" title="Technical Stack">
        <TechConstellation categories={categories} />
      </Block>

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

      <Block title="Let's Build">
        <p className="text-sm leading-relaxed mb-5" style={{ color: MUTED }}>
          {PROFILE.status}.
        </p>
        <div className="flex flex-wrap gap-3 font-mono text-xs tracking-wide">
          <EmailCopyButton
            email={PROFILE.email}
            label="EMAIL"
            className="rounded-[4px] px-4 py-2.5"
            style={{ border: `1px solid ${LINE}`, color: INK }}
          />
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-[4px] px-4 py-2.5" style={{ border: `1px solid ${LINE}`, color: INK }}>
            LINKEDIN
          </a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="rounded-[4px] px-4 py-2.5" style={{ border: `1px solid ${LINE}`, color: INK }}>
            GITHUB
          </a>
        </div>
      </Block>
    </main>
  );
}
