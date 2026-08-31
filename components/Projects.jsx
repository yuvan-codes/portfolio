import { ACCENT, LINE, MUTED, INK, Reveal, Eyebrow, Section } from "./ui";

/* ────────────────────────────────────────────────────────────
   TASKFLOW — live + repo links
   ──────────────────────────────────────────────────────────── */
const TASKFLOW_LIVE_URL = "https://taskflow-hq.vercel.app/";
const TASKFLOW_GITHUB_FRONTEND = "https://github.com/yuvan-codes/taskflow-frontend";
const TASKFLOW_GITHUB_BACKEND = "https://github.com/yuvan-codes/taskflow-backend";

/* ────────────────────────────────────────────────────────────
   RESUME RANKER — live + repo link
   Leave RESUME_RANKER_LIVE_URL empty to hide the Live Demo button.
   ──────────────────────────────────────────────────────────── */
const RESUME_RANKER_LIVE_URL = "";
const RESUME_RANKER_GITHUB_URL = "";

const OTHER_PROJECTS = [
  {
    title: "GPT-2 Transformer from Scratch",
    tag: "AI / SYSTEMS",
    desc: "GPT-2 decoder reimplemented in PyTorch — multi-head self-attention, causal masking and autoregressive decoding, served through Django REST APIs with sub-2s inference.",
    stack: "Python · PyTorch · Django · Streamlit · DeepEval",
  },
  {
    title: "Parallelized Leukemia Detection",
    tag: "RESEARCH",
    desc: "Published ICAC 2024 book chapter — CNN-based leukemia detection at 95%+ accuracy, parallelized with Open-MPI for 3× faster inference.",
    stack: "TensorFlow · Open MPI · Python · C++",
  },
];

function TagRow({ tags }) {
  return (
    <div className="flex flex-wrap gap-2 mt-5">
      {tags.map((t) => (
        <span
          key={t}
          className="font-mono text-[10px] tracking-wide rounded px-2 py-1"
          style={{ color: MUTED, border: `1px solid ${LINE}` }}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

function LinkButton({ href, label, primary, comingSoon }) {
  if (comingSoon) {
    return (
      <span className="rounded px-5 py-2.5" style={{ border: `1px solid ${LINE}`, color: MUTED }}>
        {label} — COMING SOON
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="rounded px-5 py-2.5"
      style={primary ? { background: ACCENT, color: "#151107" } : { border: `1px solid ${LINE}`, color: INK }}
    >
      {label}
    </a>
  );
}

function TaskFlowCard() {
  return (
    <div className="rounded-md p-8" style={{ border: `1px solid ${LINE}` }}>
      <div className="font-mono text-[11px] tracking-[2px] mb-3" style={{ color: ACCENT }}>
        FULL-STACK PRODUCT
      </div>
      <h4 className="font-display font-semibold text-2xl" style={{ color: INK }}>
        TaskFlow
      </h4>
      <p className="text-[15px] leading-relaxed mt-4 max-w-lg" style={{ color: MUTED }}>
        A real-time collaborative task management platform — backend-enforced
        state transitions, multi-assignee tracking, live presence and
        WebSocket-synced updates across connected clients.
      </p>
      <TagRow tags={["REACT", "NODE.JS", "EXPRESS.JS", "MONGODB", "REDIS", "SOCKET.IO", "DOCKER"]} />
      <div className="flex flex-wrap gap-4 mt-6 font-mono text-[13px] tracking-wide">
        <LinkButton href={TASKFLOW_LIVE_URL} label="LIVE DEMO →" primary comingSoon={!TASKFLOW_LIVE_URL} />
        <LinkButton href={TASKFLOW_GITHUB_FRONTEND} label="FRONTEND →" />
        <LinkButton href={TASKFLOW_GITHUB_BACKEND} label="BACKEND →" />
      </div>
    </div>
  );
}

function ResumeRankerCard() {
  return (
    <div className="rounded-md p-8" style={{ border: `1px solid ${LINE}` }}>
      <div className="font-mono text-[11px] tracking-[2px] mb-3" style={{ color: ACCENT }}>
        AI / PRODUCT
      </div>
      <h4 className="font-display font-semibold text-2xl" style={{ color: INK }}>
        Resume Ranker
      </h4>
      <p className="text-[15px] leading-relaxed mt-4 max-w-lg" style={{ color: MUTED }}>
        A multimodal AI recruitment platform combining OCR, Retrieval-Augmented
        Generation and LangGraph agentic workflows — automating candidate
        evaluation across resumes, audio and video, supporting 10,000+
        assessments with async pipelines processing 300+ resumes in under 30
        minutes.
      </p>
      <TagRow tags={["PYTHON", "FASTAPI", "POSTGRESQL", "REDIS", "CELERY", "LANGGRAPH", "OPENAI", "LLAMA", "AZURE AI FOUNDRY"]} />
      <div className="flex flex-wrap gap-4 mt-6 font-mono text-[13px] tracking-wide">
        <LinkButton href={RESUME_RANKER_LIVE_URL} label="LIVE DEMO →" primary comingSoon={!RESUME_RANKER_LIVE_URL} />
        <LinkButton href={RESUME_RANKER_GITHUB_URL} label="GITHUB →" comingSoon={!RESUME_RANKER_GITHUB_URL} />
      </div>
    </div>
  );
}

function NimhansCard() {
  return (
    <div className="rounded-md p-8" style={{ border: `1px solid ${LINE}` }}>
      <div className="font-mono text-[11px] tracking-[2px] mb-3" style={{ color: ACCENT }}>
        HEALTHCARE AI — RED AUGMENT × NIMHANS
      </div>
      <h4 className="font-display font-semibold text-2xl" style={{ color: INK }}>
        Good Doctor / Bad Doctor / Patient LLMs
      </h4>
      <p className="text-[15px] leading-relaxed mt-4 max-w-2xl" style={{ color: MUTED }}>
        Built for NIMHANS to teach clinical communication: three role-conditioned
        LLM personas — a Good Doctor, a Bad Doctor, and a Patient — let medical
        students practise being the doctor against the Patient LLM, with the
        Good/Bad personas as contrasting behavioural references. Trained on
        10,000+ conversations (2,000+ per category) generated across a mix of
        open- and closed-source models, with DeepEval used to validate persona
        consistency and behavioural fidelity.
      </p>
      <TagRow tags={["OPENAI", "GEMINI", "MISTRAL", "DEEPSEEK", "MED-LLAMA", "DEEPEVAL"]} />
      <div className="flex flex-wrap gap-x-8 gap-y-4 mt-6 font-mono text-xs" style={{ color: MUTED }}>
        <div>
          <div style={{ color: ACCENT }}>PERSONAS</div>
          <div className="mt-1" style={{ color: INK }}>
            Good Doctor · Bad Doctor · Patient
          </div>
        </div>
        <div>
          <div style={{ color: ACCENT }}>TRAINING DATA</div>
          <div className="mt-1" style={{ color: INK }}>
            10,000+ conversations
          </div>
        </div>
        <div>
          <div style={{ color: ACCENT }}>EVALUATION</div>
          <div className="mt-1" style={{ color: INK }}>
            DeepEval behavioural validation
          </div>
        </div>
      </div>
    </div>
  );
}

function SecureEmbeddedCard() {
  return (
    <div className="rounded-md p-8" style={{ border: `1px solid ${LINE}` }}>
      <div className="font-mono text-[11px] tracking-[2px] mb-3" style={{ color: ACCENT }}>
        EMBEDDED / SYSTEMS
      </div>
      <h4 className="font-display font-semibold text-2xl" style={{ color: INK }}>
        Secure Embedded Device Management Platform
      </h4>
      <p className="text-[15px] leading-relaxed mt-4 max-w-2xl" style={{ color: MUTED }}>
        A Windows-based device management platform for discovering,
        configuring, monitoring, diagnosing and managing firmware on embedded
        security devices — communicating over Serial and TCP/IP, with
        CRC-validated firmware updates and failure recovery built in.
      </p>
      <TagRow tags={["C++", "C", "C#", ".NET", "WPF", "WIN32", "SERIAL COMMUNICATION", "TCP/IP", "GOOGLETEST"]} />
      <div className="flex flex-wrap gap-x-8 gap-y-4 mt-6 font-mono text-xs" style={{ color: MUTED }}>
        <div>
          <div style={{ color: ACCENT }}>DOMAIN</div>
          <div className="mt-1" style={{ color: INK }}>
            Embedded / Systems
          </div>
        </div>
        <div>
          <div style={{ color: ACCENT }}>STATUS</div>
          <div className="mt-1" style={{ color: INK }}>
            Completed
          </div>
        </div>
        <div>
          <div style={{ color: ACCENT }}>VALIDATION</div>
          <div className="mt-1" style={{ color: INK }}>
            GoogleTest, CRC validation
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniCard({ p }) {
  return (
    <div className="rounded-md p-7 h-full" style={{ border: `1px solid ${LINE}` }}>
      <div className="font-mono text-[10px] tracking-[2px] mb-3" style={{ color: ACCENT }}>
        {p.tag}
      </div>
      <h5 className="font-display font-semibold text-lg" style={{ color: INK }}>
        {p.title}
      </h5>
      <p className="text-sm leading-relaxed mt-3" style={{ color: MUTED }}>
        {p.desc}
      </p>
      <div className="font-mono text-[11px] mt-4" style={{ color: MUTED }}>
        {p.stack}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <Section id="projects">
      <Reveal>
        <Eyebrow n="05">More systems</Eyebrow>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-6">
        <Reveal delay={0.06}>
          <TaskFlowCard />
        </Reveal>
        <Reveal delay={0.1}>
          <ResumeRankerCard />
        </Reveal>
      </div>

      <div className="mt-6">
        <Reveal delay={0.14}>
          <NimhansCard />
        </Reveal>
      </div>

      <div className="mt-6">
        <Reveal delay={0.16}>
          <SecureEmbeddedCard />
        </Reveal>
      </div>

      <div className="grid md:grid-cols-2 gap-5 mt-6">
        {OTHER_PROJECTS.map((p, i) => (
          <Reveal key={p.title} delay={0.08 * (i + 1)}>
            <MiniCard p={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
