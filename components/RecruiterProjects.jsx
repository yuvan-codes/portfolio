import { ACCENT, LINE, MUTED, INK } from "./ui";
import { PROJECTS } from "@/lib/portfolioData";
import { resolveTech } from "@/lib/techStack";
import { useMode } from "@/lib/ModeContext";

function ProjectCard({ p, onExplore }) {
  const tech = resolveTech(p.techRefs);
  const isExternal = p.href?.startsWith("http");

  return (
    <div className="rounded-[4px] p-6" style={{ border: `1px solid ${LINE}` }}>
      <div className="font-mono text-[10px] tracking-[2px] mb-2" style={{ color: ACCENT }}>
        {p.tag.toUpperCase()}
      </div>
      <div className="font-display font-semibold text-lg mb-3" style={{ color: INK }}>
        {p.name}
      </div>
      <p className="text-sm leading-relaxed" style={{ color: MUTED }}>
        <span style={{ color: INK }}>Problem — </span>
        {p.problem}
      </p>
      <p className="text-sm leading-relaxed mt-2" style={{ color: MUTED }}>
        <span style={{ color: INK }}>Result — </span>
        {p.result}
      </p>
      {tech.length > 0 && (
        <div className="font-mono text-xs mt-4" style={{ color: MUTED }}>
          {tech.map((t) => t.name).join(" · ")}
        </div>
      )}
      <button
        onClick={() => onExplore(p.href)}
        className="font-mono text-xs tracking-wide mt-4 inline-block"
        style={{ color: ACCENT }}
      >
        {isExternal ? "OPEN LIVE →" : "EXPLORE PROJECT →"}
      </button>
    </div>
  );
}

export default function RecruiterProjects() {
  const { setMode } = useMode();

  function explore(href) {
    if (href.startsWith("http")) {
      window.open(href, "_blank", "noopener,noreferrer");
      return;
    }
    setMode("engineer");
    const id = href.replace("#", "");
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 60);
  }

  return (
    <div>
      <div className="font-mono text-xs tracking-[2px] mb-5" style={{ color: ACCENT }}>
        SELECTED PROJECTS
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.name} p={p} onExplore={explore} />
        ))}
      </div>
    </div>
  );
}
