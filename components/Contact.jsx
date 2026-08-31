"use client";

import { ACCENT, LINE, MUTED, INK, Reveal, Section } from "./ui";
import { PROFILE } from "@/lib/portfolioData";
import EmailCopyButton from "./EmailCopyButton";

const LINKS = [
  { label: "LINKEDIN →", href: "https://www.linkedin.com/in/yuvan-shankar-s-a-bb65132a4/" },
  { label: "GITHUB →", href: "https://github.com/yuvan-codes" },
  { label: "RESUME →", href: "https://drive.google.com/file/d/1obHEDyRBLRM9l28jAHEncjdomq9aWAK-/view?usp=sharing" },
];

const LINK_CLASS = "rounded px-5 py-3 transition-colors";
const LINK_STYLE = { color: INK, border: `1px solid ${LINE}` };

export default function Contact() {
  return (
    <Section id="contact">
      <Reveal>
        <div className="font-mono text-xs tracking-[2px] mb-5" style={{ color: MUTED }}>
          08 / LET&apos;S BUILD
        </div>
        <h3
          className="font-display font-bold leading-tight tracking-tight max-w-2xl"
          style={{ color: INK, fontSize: "clamp(2rem, 6vw, 4rem)" }}
        >
          Have something interesting to build?
        </h3>
        <p className="text-base mt-5 max-w-md" style={{ color: MUTED }}>
          Open to software engineering, AI/ML and quant-adjacent roles.
        </p>
        <div className="flex flex-wrap gap-4 mt-9 font-mono text-[13px] tracking-wide">
          <EmailCopyButton
            email={PROFILE.email}
            label="EMAIL →"
            className={LINK_CLASS}
            style={LINK_STYLE}
            onColor={ACCENT}
            offColor={INK}
          />
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className={LINK_CLASS}
              style={LINK_STYLE}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = ACCENT;
                e.currentTarget.style.color = ACCENT;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = LINE;
                e.currentTarget.style.color = INK;
              }}
            >
              {l.label}
            </a>
          ))}
        </div>
      </Reveal>

      <div
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 font-mono text-[11px] tracking-wide"
        style={{ marginTop: 100, paddingTop: 28, borderTop: `1px solid ${LINE}`, color: MUTED }}
      >
        <span>YUVAN SHANKAR — © 2026</span>
        <span style={{ color: ACCENT }}>BUILT WITH CURIOSITY. ENGINEERED WITH INTENT.</span>
      </div>
    </Section>
  );
}
