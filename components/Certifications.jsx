"use client";

import { useState } from "react";
import { ACCENT, LINE, MUTED, INK, BG_SURFACE, Reveal, Eyebrow, Section } from "./ui";
import { CERTIFICATIONS } from "@/lib/portfolioData";

function CertCard({ c }) {
  const [broken, setBroken] = useState(false);

  return (
    <div className="rounded-md overflow-hidden" style={{ border: `1px solid ${LINE}` }}>
      <div
        className="aspect-[4/3] flex items-center justify-center"
        style={{ background: BG_SURFACE }}
      >
        {!broken ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={c.image}
            alt={c.title}
            onError={() => setBroken(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="font-mono text-[11px] tracking-wide text-center px-4" style={{ color: MUTED }}>
            THUMBNAIL PENDING
            <div className="mt-1 opacity-60">{c.image}</div>
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="font-display font-semibold text-[15px]" style={{ color: INK }}>
          {c.title}
        </div>
        <div className="text-sm mt-1" style={{ color: MUTED }}>
          {c.issuer} · {c.year}
        </div>
        <div className="mt-4 font-mono text-xs">
          {c.verifyUrl ? (
            <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" style={{ color: ACCENT }}>
              VERIFY →
            </a>
          ) : (
            <span style={{ color: MUTED }}>VERIFY LINK — COMING SOON</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Certifications() {
  return (
    <Section id="certifications">
      <Reveal>
        <Eyebrow n="07">Certifications</Eyebrow>
      </Reveal>
      <Reveal delay={0.05}>
        <h3 className="font-display font-semibold mb-11" style={{ color: INK, fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}>
          What I've earned along the way.
        </h3>
      </Reveal>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {CERTIFICATIONS.map((c, i) => (
          <Reveal key={c.title} delay={0.06 * (i + 1)}>
            <CertCard c={c} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
