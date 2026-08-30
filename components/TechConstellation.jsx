"use client";

import { useState } from "react";
import { ACCENT, LINE, MUTED, INK, accentA } from "./ui";
import { useTheme } from "@/lib/ThemeContext";
import { LEVEL_LABEL } from "@/lib/techStack";

const ICON_HEX = {
  dark: { idle: "8A8A8E", active: "F2A93C" },
  light: { idle: "8A8580", active: "B9791E" },
};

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

function CategoryBlock({ title, items, delay }) {
  const [active, setActive] = useState(null);
  const [pinned, setPinned] = useState(false);
  const { theme } = useTheme();
  const palette = theme === "light" ? ICON_HEX.light : ICON_HEX.dark;

  function show(item) {
    setActive(item);
  }
  function hide() {
    if (!pinned) setActive(null);
  }
  function tap(item) {
    if (pinned && active?.id === item.id) {
      setPinned(false);
      setActive(null);
    } else {
      setPinned(true);
      setActive(item);
    }
  }

  return (
    <div style={{ animationDelay: `${delay}s` }}>
      <div className="font-mono text-[11px] tracking-[2px] mb-3.5" style={{ color: ACCENT }}>
        {title.toUpperCase()}
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((it) => {
          const isActive = active?.id === it.id;
          const hex = isActive ? palette.active : palette.idle;
          return (
            <button
              key={it.id}
              type="button"
              onMouseEnter={() => show(it)}
              onMouseLeave={hide}
              onFocus={() => show(it)}
              onBlur={hide}
              onClick={() => tap(it)}
              className="flex items-center gap-2 text-sm rounded-[4px] px-3.5 py-2"
              style={{
                color: isActive ? ACCENT : INK,
                border: `1px solid ${LINE}`,
                background: isActive ? accentA(0.06) : "transparent",
              }}
            >
              <TechIcon slug={it.slug} name={it.name} hex={hex} />
              {it.name}
            </button>
          );
        })}
      </div>
      <div
        className="mt-3 font-mono text-xs leading-relaxed"
        style={{ color: MUTED, minHeight: 34 }}
      >
        {active ? (
          <>
            <span style={{ color: ACCENT }}>{LEVEL_LABEL[active.level]?.toUpperCase()}</span>
            {" — "}
            {active.description}
          </>
        ) : (
          "Hover, focus, or tap a technology for context."
        )}
      </div>
    </div>
  );
}

export default function TechConstellation({ categories }) {
  return (
    <div className="grid sm:grid-cols-2 gap-x-8 gap-y-10">
      {categories.map((cat, i) => (
        <CategoryBlock key={cat.title} title={cat.title} items={cat.items} delay={0.05 * (i + 1)} />
      ))}
    </div>
  );
}
