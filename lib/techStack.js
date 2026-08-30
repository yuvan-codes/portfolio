/* ────────────────────────────────────────────────────────────────
   CANONICAL TECHNOLOGY MODEL
   Every technology mentioned anywhere on the site (Stack, Recruiter
   View, Experience, Projects) resolves through this file by id.
   No component should hardcode a technology name as a bare string
   for anything beyond a one-off label.

   `level` is an honesty marker, not a proficiency score:
     "production" — shipped in a real deployed system with a result
     "project"     — built and used in a named personal/academic project
     "working"     — familiar, but no flagship evidence on this site
   ──────────────────────────────────────────────────────────────── */

export const CATEGORY_ORDER = [
  "Languages",
  "Frameworks & Libraries",
  "Databases",
  "Cloud & DevOps",
  "AI & LLM Platforms",
  "AI Engineering",
  "Software Engineering",
];

export const TECH = {
  // ── Languages ──────────────────────────────────────────────
  python: {
    name: "Python", category: "Languages", slug: "python", level: "production",
    description: "Primary language across backend services, data pipelines and ML systems.",
  },
  javascript: {
    name: "JavaScript", category: "Languages", slug: "javascript", level: "project",
    description: "Used across TaskFlow's full-stack real-time architecture.",
  },
  java: {
    name: "Java", category: "Languages", slug: "openjdk", level: "working",
    description: "Coursework and general-purpose programming background.",
  },
  cpp: {
    name: "C / C++", category: "Languages", slug: "cplusplus", level: "working",
    description: "Systems-level programming background from coursework and research.",
  },
  sql: {
    name: "SQL", category: "Languages", slug: "postgresql", level: "production",
    description: "PL/SQL reporting pipelines over live market datasets at Futures First.",
  },

  // ── Frameworks & Libraries ─────────────────────────────────
  fastapi: {
    name: "FastAPI", category: "Frameworks & Libraries", slug: "fastapi", level: "production",
    description: "50+ REST APIs at Red Augment — OCR, LLM inference, auth, workflow orchestration.",
  },
  django: {
    name: "Django", category: "Frameworks & Libraries", slug: "django", level: "project",
    description: "REST inference APIs serving the from-scratch GPT-2 transformer.",
  },
  react: {
    name: "React", category: "Frameworks & Libraries", slug: "react", level: "project",
    description: "Frontend for TaskFlow's real-time collaborative interface.",
  },
  nodejs: {
    name: "Node.js", category: "Frameworks & Libraries", slug: "nodedotjs", level: "project",
    description: "Backend runtime for TaskFlow, alongside Socket.IO and Redis.",
  },
  pytorch: {
    name: "PyTorch", category: "Frameworks & Libraries", slug: "pytorch", level: "project",
    description: "GPT-2 decoder implemented from first principles — attention, masking, decoding.",
  },
  tensorflow: {
    name: "TensorFlow", category: "Frameworks & Libraries", slug: "tensorflow", level: "project",
    description: "CNN training for the published leukemia-detection research.",
  },
  socketio: {
    name: "Socket.IO", category: "Frameworks & Libraries", slug: "socketdotio", level: "project",
    description: "Live presence, cursor sync and task updates across TaskFlow clients.",
  },
  streamlit: {
    name: "Streamlit", category: "Frameworks & Libraries", slug: "streamlit", level: "project",
    description: "Interactive demo interface for the GPT-2 inference pipeline.",
  },

  // ── Databases ──────────────────────────────────────────────
  postgresql: {
    name: "PostgreSQL", category: "Databases", slug: "postgresql", level: "production",
    description: "Primary datastore behind Red Augment's production APIs and Resume Ranker.",
  },
  mongodb: {
    name: "MongoDB", category: "Databases", slug: "mongodb", level: "project",
    description: "Document store for TaskFlow, with compound indexing for latency.",
  },
  redis: {
    name: "Redis", category: "Databases", slug: "redis", level: "production",
    description: "Caching and task-queue backing for Celery pipelines and TaskFlow's real-time state.",
  },

  // ── Cloud & DevOps ─────────────────────────────────────────
  docker: {
    name: "Docker", category: "Cloud & DevOps", slug: "docker", level: "production",
    description: "Containerized backend services across 10+ production AI systems at Red Augment.",
  },
  githubactions: {
    name: "GitHub Actions", category: "Cloud & DevOps", slug: "githubactions", level: "production",
    description: "CI/CD pipelines cutting deployment turnaround by ~70% at Red Augment.",
  },
  git: {
    name: "Git", category: "Cloud & DevOps", slug: "git", level: "production",
    description: "Version control across every production and personal project on this site.",
  },
  kubernetes: {
    name: "Kubernetes", category: "Cloud & DevOps", slug: "kubernetes", level: "working",
    description: "Orchestration experience from coursework and self-directed study.",
  },
  aws: {
    name: "AWS", category: "Cloud & DevOps", slug: "amazonaws", level: "working",
    description: "EC2 and S3 — infrastructure familiarity outside a flagship production deployment.",
  },
  linux: {
    name: "Linux", category: "Cloud & DevOps", slug: "linux", level: "working",
    description: "Daily development and deployment environment.",
  },

  // ── AI & LLM Platforms ─────────────────────────────────────
  openai: {
    name: "OpenAI", category: "AI & LLM Platforms", slug: "openai", level: "project",
    description: "One of the model providers used to generate the NIMHANS doctor/patient training conversations.",
  },
  gemini: {
    name: "Gemini", category: "AI & LLM Platforms", slug: "googlegemini", level: "project",
    description: "Used alongside OpenAI and open-source models for the NIMHANS persona dataset.",
  },
  anthropic: {
    name: "Anthropic", category: "AI & LLM Platforms", slug: "anthropic", level: "working",
    description: "Claude models used for engineering workflows.",
  },
  mistral: {
    name: "Mistral", category: "AI & LLM Platforms", slug: "mistralai", level: "project",
    description: "Open-source model used in the NIMHANS Good/Bad Doctor persona training mix.",
  },
  deepseek: {
    name: "DeepSeek", category: "AI & LLM Platforms", slug: "deepseek", level: "project",
    description: "Open-source model used in the NIMHANS persona training mix.",
  },
  ollama: {
    name: "Ollama", category: "AI & LLM Platforms", slug: null, level: "working",
    description: "Local inference runtime for open-source model experimentation.",
  },

  // ── AI Engineering ─────────────────────────────────────────
  rag: {
    name: "RAG", category: "AI Engineering", slug: null, level: "production",
    description: "Retrieval-augmented generation powering Resume Ranker's document evaluation.",
  },
  langgraph: {
    name: "LangGraph", category: "AI Engineering", slug: null, level: "production",
    description: "Agentic workflow orchestration behind Resume Ranker's evaluation pipeline.",
  },
  agenticai: {
    name: "Agentic AI", category: "AI Engineering", slug: null, level: "production",
    description: "Multi-step agent workflows in Resume Ranker's OCR → RAG → LLM pipeline.",
  },
  finetuning: {
    name: "Fine-Tuning", category: "AI Engineering", slug: null, level: "production",
    description: "End-to-end pipeline producing 10+ fine-tuned healthcare conversational models.",
  },
  promptengineering: {
    name: "Prompt Engineering", category: "AI Engineering", slug: null, level: "production",
    description: "Prompt optimization as part of the LLM benchmarking and fine-tuning pipelines.",
  },
  vectorsearch: {
    name: "Vector Search", category: "AI Engineering", slug: null, level: "project",
    description: "FAISS / Pinecone / ChromaDB for embedding retrieval in RAG pipelines.",
  },
  mlops: {
    name: "MLOps", category: "AI Engineering", slug: null, level: "production",
    description: "Model versioning, evaluation and deployment pipelines across 10+ AI systems.",
  },

  // ── Software Engineering ───────────────────────────────────
  restapis: {
    name: "REST APIs", category: "Software Engineering", slug: null, level: "production",
    description: "50+ production endpoints at Red Augment maintaining sub-250ms latency.",
  },
  websockets: {
    name: "WebSockets", category: "Software Engineering", slug: null, level: "project",
    description: "Real-time synchronization layer behind TaskFlow's live collaboration.",
  },
  microservices: {
    name: "Microservices", category: "Software Engineering", slug: null, level: "production",
    description: "Modular architecture across 12+ independently deployable backend services.",
  },
  systemdesign: {
    name: "System Design", category: "Software Engineering", slug: null, level: "project",
    description: "Architecture decisions behind TaskFlow and Red Augment's service boundaries.",
  },
  distributedsystems: {
    name: "Distributed Systems", category: "Software Engineering", slug: null, level: "working",
    description: "Coursework and applied exposure through microservice and MLOps work.",
  },
};

export const LEVEL_LABEL = {
  production: "Production use",
  project: "Project use",
  working: "Working knowledge",
};

export function techByCategory() {
  const grouped = {};
  for (const id in TECH) {
    const item = TECH[id];
    grouped[item.category] ??= [];
    grouped[item.category].push({ id, ...item });
  }
  return CATEGORY_ORDER.map((title) => ({ title, items: grouped[title] || [] }));
}

export function resolveTech(ids = []) {
  return ids.map((id) => ({ id, ...TECH[id] })).filter((t) => t.name);
}
