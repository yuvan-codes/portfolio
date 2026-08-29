import { ACCENT, MUTED, INK, Reveal, Eyebrow, Section } from "./ui";

export default function About() {
  return (
    <Section id="about">
      <Reveal>
        <Eyebrow n="01">Who</Eyebrow>
      </Reveal>
      <Reveal delay={0.05}>
        <h3
          className="font-display font-semibold leading-tight tracking-tight max-w-3xl"
          style={{ color: INK, fontSize: "clamp(1.8rem, 4.4vw, 3.1rem)" }}
        >
          I like understanding how things work — then building them.
        </h3>
      </Reveal>
      <Reveal delay={0.12}>
        <p className="text-[17px] leading-relaxed max-w-xl mt-7" style={{ color: MUTED }}>
          I&apos;m a Computer Science graduate specializing in AI and Machine
          Learning, with experience spanning AI engineering, backend systems
          and quantitative analysis. I&apos;ve worked on LLM-driven NLP
          pipelines, production backends and financial analytics — and
          I&apos;m most interested in the point where a model has to become a
          reliable, usable system.
        </p>
      </Reveal>
      <Reveal delay={0.18}>
        <div className="flex flex-wrap gap-x-10 gap-y-3 mt-10 font-mono text-[13px]" style={{ color: MUTED }}>
          <span>B.TECH — COMPUTER SCIENCE (AI &amp; ML)</span>
          <span style={{ color: ACCENT }}>CGPA 8.72 / 10</span>
          <span>VELLORE INSTITUTE OF TECHNOLOGY, CHENNAI</span>
          <span>CLASS OF 2026</span>
        </div>
      </Reveal>
    </Section>
  );
}
