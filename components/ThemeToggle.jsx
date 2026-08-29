"use client";

import { useTheme } from "@/lib/ThemeContext";
import { LINE, MUTED } from "./ui";

const HEX = {
  dark: { muted: "7A7A7E", accent: "F2A93C" },
  light: { muted: "6B6860", accent: "B9791E" },
};

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const lit = theme === "light";
  const c = lit ? HEX.light.accent : HEX.dark.muted;

  return (
    <button
      onClick={toggleTheme}
      aria-label={lit ? "Switch to dark mode" : "Switch to light mode"}
      title={lit ? "Switch to dark mode" : "Switch to light mode"}
      className="relative w-9 h-9 flex items-center justify-center rounded-full active:scale-90 transition-transform"
      style={{
        border: `1px solid ${LINE}`,
        boxShadow: lit
          ? `0 0 10px rgba(242,169,60,0.55), 0 0 22px rgba(242,169,60,0.28)`
          : "none",
      }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2.5a6.5 6.5 0 0 0-3.7 11.8c.65.46 1.05 1.15 1.05 1.9V17h5.3v-.8c0-.75.4-1.44 1.05-1.9A6.5 6.5 0 0 0 12 2.5Z"
          stroke={`#${c}`}
          strokeWidth="1.4"
          fill={lit ? `#${c}` : "none"}
          fillOpacity={lit ? 0.22 : 0}
        />
        <path d="M9.6 20h4.8M10.1 22h3.8" stroke={`#${lit ? HEX.light.muted : HEX.dark.muted}`} strokeWidth="1.4" strokeLinecap="round" />
        {lit && (
          <path d="M12 7v3.4M10.4 8.7h3.2" stroke={`#${c}`} strokeWidth="1" strokeLinecap="round" opacity="0.75" />
        )}
      </svg>
    </button>
  );
}
