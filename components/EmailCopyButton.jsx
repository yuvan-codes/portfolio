"use client";

import { useRef, useState } from "react";
import { ACCENT, LINE, BG_SURFACE } from "./ui";

export default function EmailCopyButton({ email, label = "EMAIL", className, style, onColor, offColor }) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        // clipboard unavailable — silently ignore, button still works as a no-op
      }
      document.body.removeChild(ta);
    }
    setCopied(true);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCopied(false), 1600);
  }

  return (
    <span className="relative inline-block">
      <button
        type="button"
        onClick={handleCopy}
        className={className}
        style={style}
        onMouseEnter={(e) => {
          if (onColor) {
            e.currentTarget.style.borderColor = onColor;
            e.currentTarget.style.color = onColor;
          }
        }}
        onMouseLeave={(e) => {
          if (offColor) {
            e.currentTarget.style.borderColor = LINE;
            e.currentTarget.style.color = offColor;
          }
        }}
      >
        {copied ? "COPIED ✓" : label}
      </button>
      {copied && (
        <span
          role="status"
          className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded px-2.5 py-1 font-mono text-[11px] pointer-events-none"
          style={{
            bottom: "calc(100% + 8px)",
            background: BG_SURFACE,
            border: `1px solid ${LINE}`,
            color: ACCENT,
          }}
        >
          Email copied ✓
        </span>
      )}
    </span>
  );
}
