import { ACCENT, LINE, INK, Reveal, Eyebrow, Section } from "./ui";
import { techByCategory } from "@/lib/techStack";
import TechConstellation from "./TechConstellation";
import Capabilities from "./Capabilities";

export default function Stack() {
  const categories = techByCategory();

  return (
    <Section id="stack" raised>
      <Reveal>
        <Eyebrow n="06">What I work with</Eyebrow>
      </Reveal>
      <Reveal delay={0.05}>
        <h3 className="font-display font-semibold mb-3" style={{ color: INK, fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}>
          The tools I actually build with.
        </h3>
      </Reveal>
      <Reveal delay={0.08}>
        <TechConstellation categories={categories} />
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-16 pt-10" style={{ borderTop: `1px solid ${LINE}` }}>
          <div className="font-mono text-xs tracking-[2px] mb-2" style={{ color: ACCENT }}>
            CAPABILITIES
          </div>
          <p className="text-sm mb-7" style={{ color: INK, opacity: 0.7 }}>
            Concepts and engineering practices — not tied to a single tool.
          </p>
          <Capabilities />
        </div>
      </Reveal>
    </Section>
  );
}
