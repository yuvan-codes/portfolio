import { ACCENT, LINE, MUTED, INK } from "./ui";
import { EXPERIENCE } from "@/lib/portfolioData";
import { resolveTech } from "@/lib/techStack";

export default function RecruiterExperience() {
  return (
    <div>
      <div className="font-mono text-xs tracking-[2px] mb-6" style={{ color: ACCENT }}>
        EXPERIENCE
      </div>
      <div className="relative pl-6">
        <div className="absolute left-0 top-1 bottom-1 w-px" style={{ background: LINE }} />
        <div className="flex flex-col gap-10">
          {EXPERIENCE.map((e) => {
            const tech = resolveTech(e.techRefs);
            return (
              <div key={e.org} className="relative">
                <div
                  className="absolute -left-[27px] top-1.5 w-2 h-2 rounded-full"
                  style={{ background: ACCENT }}
                />
                <div className="font-mono text-xs tracking-wide mb-1" style={{ color: ACCENT }}>
                  {e.year}
                </div>
                <div className="flex items-baseline justify-between flex-wrap gap-x-3">
                  <div className="font-display font-semibold text-lg" style={{ color: INK }}>
                    {e.role} — {e.org}
                  </div>
                  <div className="font-mono text-xs" style={{ color: MUTED }}>
                    {e.period}
                  </div>
                </div>
                <div className="font-mono text-[10px] tracking-[2px] mt-3 mb-1.5" style={{ color: MUTED }}>
                  IMPACT
                </div>
                <ul className="space-y-1.5">
                  {e.bullets.map((b) => (
                    <li key={b} className="text-sm leading-relaxed flex gap-2" style={{ color: MUTED }}>
                      <span style={{ color: ACCENT }}>›</span>
                      {b}
                    </li>
                  ))}
                </ul>
                {tech.length > 0 && (
                  <div className="font-mono text-xs mt-3" style={{ color: MUTED }}>
                    <span style={{ color: ACCENT }}>STACK </span>
                    {tech.map((t) => t.name).join(" · ")}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
