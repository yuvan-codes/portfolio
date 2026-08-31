import { ACCENT, LINE, MUTED, INK } from "./ui";
import { PROFILE } from "@/lib/portfolioData";
import EmailCopyButton from "./EmailCopyButton";

export default function RecruiterHeader() {
  return (
    <header>
      <div className="flex items-center gap-2 font-mono text-[11px] tracking-wide mb-6" style={{ color: ACCENT }}>
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: ACCENT }} />
        {PROFILE.status.toUpperCase()}
      </div>

      <h1 className="font-display font-bold leading-none" style={{ color: INK, fontSize: "clamp(2.2rem, 5.4vw, 3.4rem)" }}>
        {PROFILE.name}
      </h1>
      <p className="font-display font-medium mt-2" style={{ color: MUTED, fontSize: "clamp(1.05rem, 2.2vw, 1.3rem)" }}>
        Computer Science Engineer
      </p>
      <p className="font-mono text-xs tracking-wide mt-1.5" style={{ color: MUTED }}>
        AI/ML · SOFTWARE ENGINEERING · QUANTITATIVE SYSTEMS — {PROFILE.location}
      </p>

      <div className="flex flex-wrap gap-3 mt-7 font-mono text-xs tracking-wide">
        <a
          href={PROFILE.resumeUrl || undefined}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={!PROFILE.resumeUrl}
          className="rounded-[4px] px-5 py-2.5 font-medium"
          style={
            PROFILE.resumeUrl
              ? { background: ACCENT, color: "#151107" }
              : { border: `1px solid ${LINE}`, color: MUTED, pointerEvents: "none" }
          }
        >
          {PROFILE.resumeUrl ? "VIEW RÉSUMÉ →" : "RÉSUMÉ LINK NOT SET"}
        </a>
        <EmailCopyButton
          email={PROFILE.email}
          label="EMAIL"
          className="rounded-[4px] px-4 py-2.5"
          style={{ border: `1px solid ${LINE}`, color: INK }}
        />
        <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-[4px] px-4 py-2.5" style={{ border: `1px solid ${LINE}`, color: INK }}>
          LINKEDIN
        </a>
        <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="rounded-[4px] px-4 py-2.5" style={{ border: `1px solid ${LINE}`, color: INK }}>
          GITHUB
        </a>
      </div>
    </header>
  );
}
