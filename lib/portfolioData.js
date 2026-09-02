export const PROFILE = {
  name: "Yuvan Shankar S A",
  role: "Computer Science Engineer — AI/ML · Software · Quant Systems",
  location: "Chennai, Tamil Nadu",
  email: "yuvanshankar.sa@gmail.com",
  github: "https://github.com/yuvan-codes",
  linkedin: "https://www.linkedin.com/in/yuvan-shankar-s-a-bb65132a4/",
  resumeUrl: "https://drive.google.com/file/d/1obHEDyRBLRM9l28jAHEncjdomq9aWAK-/view?usp=sharing",
  status: "Open to software, AI/ML and quant-adjacent roles",
  summary:
    "Computer Science engineer specializing in AI/ML and backend systems, with experience building LLM applications, production APIs, data pipelines and quantitative analytics systems.",
};

export const EDUCATION = {
  school: "Vellore Institute of Technology, Chennai",
  degree: "B.Tech. Computer Science & Engineering (AI & ML)",
  detail: "CGPA 8.72 / 10 · 2022 – 2026",
};

export const EXPERIENCE = [
    {
    role: "Quant Analyst Intern",
    org: "Futures First",
    period: "Jan 2026 – Jun 2026",
    year: "2026",
    bullets: [
      "Built a Python analytics platform automating post-trade reconciliation & P&L across 500+ trades",
      "Designed an object-oriented analytics engine — 40+ reusable classes, pytest-validated",
      "Optimized SQL/PL-SQL pipelines — 35% faster report generation, 50% faster queries",
    ],
    techRefs: ["python", "sql", "plsql", "Financial Markets", "Time Series Analysis", "Backtesting"],
  },
  {
    role: "Associate AI Engineer",
    org: "Red Augment",
    period: "Feb 2025 – Dec 2025",
    year: "2025",
    bullets: [
      "Built an LLM fine-tuning pipeline shipping 10+ healthcare conversational AI models",
      "Led backend for Resume Ranker — OCR, RAG, and LangGraph agentic workflows evaluating 200+ candidates in under 30 minutes",
      "Benchmarked 20+ LLMs across accuracy, latency, and cost to cut model-selection time by ~30%",
      "Shipped MLOps pipelines (Docker, GitHub Actions CI/CD) across 10+ production services",
    ],
    techRefs: ["python", "django", "fastapi", "mongodb", "postgresql", "langchain", "langgraph", "docker", "githubactions"],
  },

  {
    role: "Software Developer Intern",
    org: "Skillmate.ai",
    period: "May 2024 & Jul 2024",
    year: "2024",
    bullets: [
      "Built features for a mentor-mentee networking platform using Next.js, TypeScript, React, and Redux",
      "Contributed to AWS-based deployments and application monitoring",
    ],
    techRefs: ["nextjs", "typescript", "react", "redux", "tailwindcss", "aws"],
  },
];

export const PROJECTS = [
  {
    name: "Market Engine",
    tag: "Quant Finance",
    oneLine: "Yield-curve analytics & strategy backtesting over 15+ years of SOFR / Fed Funds data.",
    problem: "Yield-curve data has no signal until it's structured, cleaned and compared across tenors and regimes.",
    approach: "Python research platform processing 15+ years of SOFR / Fed Funds data — yield curve analytics, spread analysis, macro event tracking.",
    result: "Backtested 10+ strategies across market regimes, cutting evaluation time ~60% vs. manual spreadsheet analysis, with automated performance attribution reporting.",
    techStack: ["Python", "SQL", "PL/SQL"],
    href: "#work",
  },
  {
    name: "TaskFlow",
    tag: "Full-Stack Product",
    oneLine: "Real-time collaborative task management — React, Node.js, Express.js, MongoDB, Redis, Socket.IO.",
    problem: "Team task tracking needs deterministic state and live sync across concurrent users, not just a shared list.",
    approach: "Backend-enforced state transitions, multi-assignee tracking, WebSocket-synced presence and updates across connected clients.",
    result: "40+ REST APIs supporting 500+ concurrent users, ~45% lower API latency via Redis caching and compound MongoDB indexing.",
    techStack: ["React", "Node.js", "Express.js", "MongoDB", "Redis", "Socket.IO", "Docker"],
    href: "https://taskflow-hq.vercel.app/",
  },
  {
    name: "Resume Ranker",
    tag: "AI / Product",
    oneLine: "Multimodal recruitment platform — OCR, RAG, LangGraph agents, 10,000+ assessments.",
    problem: "Manual resume/audio/video screening doesn't scale and is inconsistent across reviewers.",
    approach: "OCR + RAG + LangGraph agentic pipeline evaluating resumes, audio and video asynchronously across async task queues.",
    result: "Supported 10+ concurrentassessments; 200+ resumes processed in under 30 minutes across 50+ REST APIs and 8+ production microservices.",
    techStack: ["Python", "FastAPI", "PostgreSQL", "Redis", "Celery", "LangGraph", "OpenAI", "Llama", "Azure AI Foundry"],
    href: "#projects",
  },
  {
    name: "Good Doctor / Bad Doctor / Patient LLMs",
    tag: "Healthcare AI",
    oneLine: "Good-Doctor, Bad-Doctor & Patient LLMs for NIMHANS medical students — 10,000+ training conversations.",
    problem: "NIMHANS needed a safe way for medical students to practice clinical communication before real patients.",
    approach: "Three role-conditioned personas trained on 10,000+ conversations (2,000+ per category) across a mix of open- and closed-source models.",
    result: "DeepEval-validated persona consistency and behavioural fidelity across Good Doctor, Bad Doctor and Patient behaviors.",
    techStack: ["OpenAI", "Gemini", "Mistral", "DeepSeek", "Med-LLaMA", "DeepEval"],
    href: "#projects",
  },
  {
    name: "GPT-2 Transformer from Scratch",
    tag: "AI / Systems",
    oneLine: "GPT-2 decoder reimplemented in PyTorch, served via Django REST APIs.",
    problem: "Understanding transformer internals requires building one, not just calling an API.",
    approach: "Attention, causal masking and autoregressive decoding implemented from first principles in PyTorch over a 10M+ token corpus.",
    result: "Sub-2s inference over Django REST APIs supporting 50+ concurrent requests, with a Streamlit demo and DeepEval-based evaluation.",
    techStack: ["Python", "PyTorch", "Django", "Streamlit", "DeepEval"],
    href: "#projects",
  },
  {
    name: "Parallelized Leukemia Detection",
    tag: "Research",
    oneLine: "Published ICAC 2024 book chapter — CNN-based leukemia detection at 95%+ accuracy, parallelized with Open MPI for 3× faster inference.",
    problem: "Manual microscopic blood-smear review for leukemia detection is slow and doesn't scale to high-throughput screening.",
    approach: "CNN-based classification of microscopic blood smear images, with inference parallelized across processes using Open MPI.",
    result: "95%+ classification accuracy with a 3× reduction in inference latency; co-authored ICAC 2024 book chapter.",
    techStack: ["TensorFlow", "Open MPI", "Python", "C++"],
    href: "#projects",
  },
  {
    name: "Secure Embedded Device Management Platform",
    tag: "Embedded / Systems",
    oneLine: "Windows-based platform for discovering, configuring, monitoring, diagnosing and managing firmware on embedded security devices.",
    problem: "Embedded security devices need a reliable Windows-side tool for discovery, configuration, diagnostics and firmware management.",
    approach: "Windows desktop application over Serial and TCP/IP device communication, with CRC-validated firmware management and failure recovery.",
    result: "Completed platform covering device discovery, configuration, monitoring, diagnostics and firmware management, validated with GoogleTest.",
    techStack: ["C++", "C", "C#", ".NET", "WPF", "Win32", "Serial Communication", "TCP/IP", "GoogleTest"],
    href: "#projects",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "Stanford Online / DeepLearning.AI",
    year: "Jul 2024",
    image: "/certs/ml-supervised.png",
    verifyUrl: "https://coursera.org/verify/3SEUH2U4TY7L",
  },
  {
    title: "Advanced Learning Algorithms",
    issuer: "Stanford Online / DeepLearning.AI",
    year: "Aug 2024",
    image: "/certs/ml-advanced-algorithms.png",
    verifyUrl: "https://coursera.org/verify/JTLHSWGHD8QI",
  },
  {
    title: "Unsupervised Learning, Recommenders, Reinforcement Learning",
    issuer: "Stanford Online / DeepLearning.AI",
    year: "Aug 2024",
    image: "/certs/ml-unsupervised.png",
    verifyUrl: "https://coursera.org/verify/XP2KTZWC4KBT",
  },
  {
    title: "Azure AI Fundamentals (AI-900)",
    issuer: "Microsoft",
    year: "2024",
    image: "/certs/azure-ai-900.png",
    verifyUrl: "",
  },
  {
    title: "AI Foundations Associate",
    issuer: "Oracle",
    year: "2024",
    image: "/certs/oracle-ai-foundations.png",
    verifyUrl: "",
  },
];
