"use client";

import { useState } from "react";
import { ACCENT, LINE, MUTED, INK, accentA, Reveal, Eyebrow, Section } from "./ui";
import { useTheme } from "@/lib/ThemeContext";

/* Icons load from the Simple Icons CDN, recolored to match the current
   theme so they read as a clean, unified icon set rather than a wall of
   clashing brand colors. A broken/unknown slug falls back to a plain
   monogram chip instead of a broken image. */
const ICON_HEX = {
  dark: { idle: "8A8A8E", hover: "F2A93C" },
  light: { idle: "8A8580", hover: "B9791E" },
};

const CATEGORIES = [
  {
    title: "Languages",
    items: [
      { name: "Python", slug: "python" },
      { name: "JavaScript", slug: "javascript" },
      { name: "Java", slug: "openjdk" },
      { name: "C / C++", slug: "cplusplus" },
      { name: "SQL", slug: "postgresql" },
    ],
  },

  {
    title: "Frameworks & Libraries",
    items: [
      { name: "FastAPI", slug: "fastapi" },
      { name: "Django", slug: "django" },
      { name: "React", slug: "react" },
      { name: "Node.js", slug: "nodedotjs" },
      { name: "PyTorch", slug: "pytorch" },
      { name: "TensorFlow", slug: "tensorflow" },
      { name: "Socket.IO", slug: "socketdotio" },
      { name: "Streamlit", slug: "streamlit" },
    ],
  },

  {
    title: "Databases",
    items: [
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "MongoDB", slug: "mongodb" },
      { name: "Redis", slug: "redis" },
    ],
  },

  {
    title: "Cloud & DevOps",
    items: [
      { name: "AWS", slug: "amazonaws" },
      { name: "Docker", slug: "docker" },
      { name: "Kubernetes", slug: "kubernetes" },
      { name: "GitHub Actions", slug: "githubactions" },
      { name: "Git", slug: "git" },
      { name: "Linux", slug: "linux" },
    ],
  },

  {
    title: "AI & LLM Platforms",
    items: [
      { name: "OpenAI", slug: "openai" },
      { name: "Gemini", slug: "googlegemini" },
      { name: "Anthropic", slug: "anthropic" },
      { name: "Mistral", slug: "mistralai" },
      { name: "DeepSeek", slug: "deepseek" },
      { name: "Ollama", slug: null },
    ],
  },

  {
    title: "AI Engineering",
    items: [
      { name: "RAG", slug: null },
      { name: "Agentic AI", slug: null },
      { name: "LangGraph", slug: null },
      { name: "Fine-Tuning", slug: null },
      { name: "Prompt Engineering", slug: null },
      { name: "Vector Search", slug: null },
      { name: "MLOps", slug: null },
    ],
  },

  {
    title: "Software Engineering",
    items: [
      { name: "REST APIs", slug: null },
      { name: "WebSockets", slug: null },
      { name: "System Design", slug: null },
      { name: "Microservices", slug: null },
      { name: "Distributed Systems", slug: null },
    ],
  },
];

function TechIcon({ slug, name, hex }) {
  const [broken, setBroken] = useState(!slug);

  if (broken) {
    return (
      <span
        className="w-4 h-4 rounded-[3px] flex items-center justify-center font-mono text-[9px] shrink-0"
        style={{ border: `1px solid ${LINE}`, color: MUTED }}
      >
        {name.charAt(0)}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://cdn.simpleicons.org/${slug}/${hex}`}
      alt=""
      width={16}
      height={16}
      className="w-4 h-4 shrink-0"
      onError={() => setBroken(true)}
    />
  );
}

function TechChip({ name, slug }) {
  const [hovered, setHovered] = useState(false);
  const { theme } = useTheme();
  const palette = theme === "light" ? ICON_HEX.light : ICON_HEX.dark;
  const hex = hovered ? palette.hover : palette.idle;

  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex items-center gap-2 text-sm rounded px-3.5 py-2"
      style={{
        color: hovered ? ACCENT : INK,
        border: `1px solid ${LINE}`,
        background: hovered ? accentA(0.06) : "transparent",
      }}
    >
      <TechIcon slug={slug} name={name} hex={hex} />
      {name}
    </span>
  );
}

export default function Stack() {
  return (
    <Section id="stack" raised>
      <Reveal>
        <Eyebrow n="06">What I know</Eyebrow>
      </Reveal>
      <Reveal delay={0.05}>
        <h3 className="font-display font-semibold mb-11" style={{ color: INK, fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}>
          The tools I think in.
        </h3>
      </Reveal>
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-10">
        {CATEGORIES.map((cat, i) => (
          <Reveal key={cat.title} delay={0.05 * (i + 1)}>
            <div>
              <div className="font-mono text-[11px] tracking-[2px] mb-3.5" style={{ color: ACCENT }}>
                {cat.title.toUpperCase()}
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((it) => (
                  <TechChip key={it.name} name={it.name} slug={it.slug} />
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
