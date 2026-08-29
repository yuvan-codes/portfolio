export const PROFILE = {
  name: "Yuvan Shankar S A",
  role: "Computer Science Engineer - AI/ML · Software · Quant Systems",
  location: "Chennai, Tamil Nadu",
  email: "yuvanshankar.sa@gmail.com",
  github: "https://github.com/yuvan-codes",
  linkedin: "https://www.linkedin.com/in/yuvan-shankar-s-a-bb65132a4/",
  resumeUrl: "https://drive.google.com/file/d/1obHEDyRBLRM9l28jAHEncjdomq9aWAK-/view?usp=sharing",
};

export const EDUCATION = {
  school: "Vellore Institute of Technology, Chennai",
  degree: "B.Tech. Computer Science & Engineering (AI & ML)",
  detail: "CGPA 8.72 / 10 · 2022 – 2026",
};

export const EXPERIENCE = [
  {
    role: "Associate AI Engineer",
    org: "Red Augment",
    period: "Feb 2025 – Dec 2025",
    bullets: [
      "LLM fine-tuning pipeline shipping 10+ healthcare conversational models",
      "Led backend for Resume Ranker — OCR, RAG, LangGraph agentic workflows",
      "MLOps pipelines (Docker, GitHub Actions) across 10+ production services",
    ],
  },
  {
    role: "Quant Analyst Intern",
    org: "Futures First",
    period: "Jan 2026 – Jun 2026",
    bullets: [
      "Python analytics platform automating FIFO reconciliation & P&L across 500+ trades",
      "Object-oriented analytics engine, 40+ reusable classes, pytest-validated",
      "Optimized SQL/PL-SQL pipelines — 35% faster report generation",
    ],
  },
];

export const PROJECTS = [
  {
    name: "IR Futures Analytics Platform",
    tag: "Quant Finance",
    oneLine: "Yield-curve analytics & strategy backtesting over 15+ years of SOFR / Fed Funds data.",
    href: "#work",
  },
  {
    name: "TaskFlow",
    tag: "Full-Stack",
    oneLine: "Real-time collaborative task management — React, Node.js, MongoDB, Socket.IO.",
    href: "#projects",
  },
  {
    name: "GPT-2 from Scratch",
    tag: "AI / Systems",
    oneLine: "GPT-2 decoder reimplemented in PyTorch, served via Django REST APIs.",
    href: "#projects",
  },
  {
    name: "Resume Ranker",
    tag: "AI / Product",
    oneLine: "Multimodal recruitment platform — OCR, RAG, LangGraph agents, 10,000+ assessments.",
    href: "#projects",
  },
  {
    name: "Doctor / Patient LLM Simulator",
    tag: "Healthcare AI",
    oneLine: "Good-Doctor, Bad-Doctor & Patient LLMs for NIMHANS medical students — 10,000+ training conversations.",
    href: "#projects",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "Stanford Online / DeepLearning.AI",
    year: "Jul 2024",
    image: "/certs/ml-supervised.png", // TODO: add your PNG to public/certs/
    verifyUrl: "https://coursera.org/verify/3SEUH2U4TY7L",
  },
  {
    title: "Advanced Learning Algorithms",
    issuer: "Stanford Online / DeepLearning.AI",
    year: "Aug 2024",
    image: "/certs/ml-advanced-algorithms.png", // TODO: add your PNG to public/certs/
    verifyUrl: "https://coursera.org/verify/JTLHSWGHD8QI",
  },
  {
    title: "Unsupervised Learning, Recommenders, Reinforcement Learning",
    issuer: "Stanford Online / DeepLearning.AI",
    year: "Aug 2024",
    image: "/certs/ml-unsupervised.png", // TODO: add your PNG to public/certs/
    verifyUrl: "https://coursera.org/verify/XP2KTZWC4KBT",
  },
  {
    title: "Azure AI Fundamentals (AI-900)",
    issuer: "Microsoft",
    year: "2024",
    image: "/certs/azure-ai-900.png", // TODO: add your PNG to public/certs/
    verifyUrl: "", // TODO: paste verification URL
  },
  {
    title: "AI Foundations Associate",
    issuer: "Oracle",
    year: "2024",
    image: "/certs/oracle-ai-foundations.png", // TODO: add your PNG to public/certs/
    verifyUrl: "", // TODO: paste verification URL
  },
];

export const SKILLS = [
  "Python", "FastAPI", "PostgreSQL", "Redis", "Docker", "GitHub Actions",
  "PyTorch", "RAG / LangGraph", "React", "Node.js", "MongoDB", "Socket.IO",
  "Java", "C/C++", "Kubernetes", "AWS",
];
