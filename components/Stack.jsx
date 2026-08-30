import { INK, Reveal, Eyebrow, Section } from "./ui";
import { techByCategory } from "@/lib/techStack";
import TechConstellation from "./TechConstellation";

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
    </Section>
  );
}
