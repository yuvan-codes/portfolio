import { ACCENT, LINE, MUTED, INK } from "./ui";
import { TECH } from "@/lib/techStack";

const SIGNALS = [
  { label: "AI / ML", ids: ["pytorch", "tensorflow", "langgraph", "deepeval"], extra: "RAG · Fine-tuning" },
  { label: "Backend", ids: ["fastapi", "django", "nodejs"], extra: "REST APIs · Microservices" },
  { label: "Data", ids: ["postgresql", "mongodb", "redis", "faiss", "pinecone"] },
  { label: "DevOps", ids: ["docker", "githubactions", "git"] },
  { label: "Quant", ids: ["python", "sql"], extra: "SOFR · Fed Funds Futures" },
];

function names(ids) {
  return ids.map((id) => TECH[id]?.name).filter(Boolean).join(" · ");
}

export default function RecruiterSignals() {
  return (
    <div>
      <div className="font-mono text-xs tracking-[2px] mb-5" style={{ color: ACCENT }}>
        ENGINEERING SIGNALS
      </div>
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
        {SIGNALS.map((s) => (
          <div key={s.label} className="flex gap-3 pb-4" style={{ borderBottom: `1px solid ${LINE}` }}>
            <div className="font-display font-semibold text-sm w-24 shrink-0" style={{ color: INK }}>
              {s.label}
            </div>
            <div className="text-sm leading-relaxed" style={{ color: MUTED }}>
              {names(s.ids)}
              {s.extra ? ` · ${s.extra}` : ""}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
