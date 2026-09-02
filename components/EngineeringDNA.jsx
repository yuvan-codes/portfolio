"use client";

import { useState } from "react";
import { ACCENT, LINE, MUTED, INK, accentA, Reveal, Eyebrow, Section } from "./ui";

const DNA_NODES = [
  {
    id: "software",
    label: "SOFTWARE",
    items: ["Backend architecture", "REST APIs", "Microservices", "System design"],
  },
  {
    id: "ai",
    label: "AI",
    items: ["LLM integration", "RAG & agentic workflows", "Vector retrieval & embeddings", "Fine-tuning & evaluation"],
  },
  {
    id: "ml",
    label: "ML",
    items: ["Deep learning (PyTorch, TensorFlow)", "NLP", "Model evaluation & benchmarking", "Inference optimization"],
  },
  {
    id: "data",
    label: "DATA",
    items: ["SQL & data pipelines", "PL/SQL optimization", "Financial time-series data", "Document & OCR processing"],
  },
];

export default function EngineeringDNA() {
  const [active, setActive] = useState("ai");
  const node = DNA_NODES.find((n) => n.id === active);

  return (
    <Section id="dna" raised>
      <Reveal>
        <Eyebrow n="02">How I think</Eyebrow>
      </Reveal>
      <Reveal delay={0.05}>
        <h3
          className="font-display font-semibold mb-12"
          style={{ color: INK, fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}
        >
          Four disciplines, one system.
        </h3>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-10 items-start">
        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 gap-4">
            {DNA_NODES.map((n) => {
              const isActive = active === n.id;
              return (
                <button
                  key={n.id}
                  onClick={() => setActive(n.id)}
                  className="font-display font-semibold text-lg text-left rounded-md px-4 py-6 transition-all"
                  style={{
                    border: `1px solid ${isActive ? ACCENT : LINE}`,
                    background: isActive ? accentA(0.08) : "transparent",
                    color: isActive ? ACCENT : INK,
                  }}
                >
                  {n.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.16}>
          <div className="rounded-md p-7 font-mono" style={{ border: `1px solid ${LINE}`, minHeight: 220 }}>
            <div className="text-xs tracking-[2px] mb-4" style={{ color: MUTED }}>
              {node.label}.CAPABILITIES
            </div>
            {node.items.map((it, i) => (
              <div
                key={it}
                className="flex items-center gap-2 text-[15px] py-3"
                style={{ color: INK, borderTop: i === 0 ? "none" : `1px solid ${LINE}` }}
              >
                <span style={{ color: ACCENT }}>›</span> {it}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
