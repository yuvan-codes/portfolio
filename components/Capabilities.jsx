import { ACCENT, MUTED, INK } from "./ui";
import { CAPABILITIES } from "@/lib/techStack";

export default function Capabilities() {
  return (
    <div className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
      {Object.entries(CAPABILITIES).map(([category, items]) => (
        <div key={category}>
          <div className="font-mono text-[11px] tracking-[2px] mb-2.5" style={{ color: ACCENT }}>
            {category.toUpperCase()}
          </div>
          <p className="text-sm leading-relaxed" style={{ color: MUTED }}>
            {items.map((it, i) => (
              <span key={it}>
                <span style={{ color: INK }}>{it}</span>
                {i < items.length - 1 ? " · " : ""}
              </span>
            ))}
          </p>
        </div>
      ))}
    </div>
  );
}
