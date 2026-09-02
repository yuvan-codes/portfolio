import { ACCENT, LINE, MUTED, INK, Reveal, Eyebrow, Section } from "./ui";

const EXPERIENCE = [
  {
    role: "Quant Analyst Intern",
    org: "Futures First",
    period: "Jan 2026 – Jun 2026",
    tags: ["SOFR / FED FUNDS", "PYTHON", "PL/SQL"],
    desc:
      "Built a modular Python analytics platform automating FIFO reconciliation and P&L computation across 500+ trades, plus SQL pipelines that cut report generation time by 35%.",
  },
  {
    role: "Associate AI Engineer",
    org: "Red Augment",
    period: "Feb 2025 – Dec 2025",
    tags: ["LLM FINE-TUNING", "RAG / AGENTS", "MLOPS", "FASTAPI"],
    desc:
      "Owned backend AI systems end-to-end — an LLM fine-tuning pipeline shipping 10+ healthcare conversational models, Resume Ranker (OCR + RAG + LangGraph), and MLOps pipelines across 10+ production services.",
  },
  {
    role: "Software Developer Intern",
    org: "Skillmate.ai",
    period: "May 2024 & Jul 2024",
    tags: ["nextjs", "typescript", "react", "redux", "tailwindcss", "aws"],
    desc:
      "Built features for a mentor-mentee networking platform using Next.js, TypeScript, React, and Redux and contributed to AWS-based deployments and application monitoring.",
  },
];

export default function Experience() {
  return (
    <Section id="experience">
      <Reveal>
        <Eyebrow n="03">Where I&apos;ve worked</Eyebrow>
      </Reveal>
      <div className="grid md:grid-cols-2 gap-6 mt-2">
        {EXPERIENCE.map((e, i) => (
          <Reveal key={e.org} delay={0.06 * (i + 1)}>
            <div className="rounded-md px-7 py-8 h-full" style={{ border: `1px solid ${LINE}` }}>
              <div className="font-mono text-[11px] tracking-[2px] mb-3" style={{ color: ACCENT }}>
                {e.period.toUpperCase()}
              </div>
              <h4 className="font-display font-semibold text-[22px]" style={{ color: INK }}>
                {e.role}
              </h4>
              <div className="text-sm mt-1" style={{ color: MUTED }}>
                {e.org}
              </div>
              <p className="text-[15px] leading-relaxed mt-4" style={{ color: MUTED }}>
                {e.desc}
              </p>
              <div className="flex flex-wrap gap-2 mt-5">
                {e.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] tracking-wide rounded px-2 py-1"
                    style={{ color: MUTED, border: `1px solid ${LINE}` }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
