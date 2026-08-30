import { ACCENT, LINE, MUTED, INK } from "./ui";

const POINTS = [
  {
    title: "AI → Product",
    text: "I focus on turning models into usable systems rather than treating the model itself as the product.",
  },
  {
    title: "Software → Systems",
    text: "I care about APIs, data flow, reliability, deployment and architecture — not just feature code.",
  },
  {
    title: "Data → Decisions",
    text: "My background also includes quantitative analytics work on real financial datasets.",
  },
];

export default function RecruiterWhy() {
  return (
    <div>
      <div className="font-mono text-xs tracking-[2px] mb-5" style={{ color: ACCENT }}>
        WHAT I BRING
      </div>
      <div className="grid sm:grid-cols-3 gap-6">
        {POINTS.map((p) => (
          <div key={p.title} className="pt-4" style={{ borderTop: `2px solid ${LINE}` }}>
            <div className="font-display font-semibold text-sm mb-2" style={{ color: INK }}>
              {p.title}
            </div>
            <div className="text-sm leading-relaxed" style={{ color: MUTED }}>
              {p.text}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
