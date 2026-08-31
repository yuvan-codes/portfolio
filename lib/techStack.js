/* ────────────────────────────────────────────────────────────────
   CANONICAL TECHNOLOGY MODEL
   Final approved inventory. Every technology chip anywhere on the
   site (Stack, Recruiter Signals, Recruiter Experience/Projects,
   terminal) resolves through this file by id.

   Concepts and engineering practices (RAG, microservices, fine-
   tuning, SOFR, etc.) are intentionally NOT modeled here — they
   live in CAPABILITIES below and are never rendered as tech chips.
   ──────────────────────────────────────────────────────────────── */

export const CATEGORY_ORDER = [
  "Programming Languages",
  "AI / Machine Learning",
  "AI Platforms / Model Technologies",
  "Backend",
  "Frontend / Application Development",
  "Databases / Data Technologies",
  "Cloud / Infrastructure",
  "DevOps / Version Control",
  "Testing",
  "Systems / Distributed Computing",
  "Embedded / Device Technologies",
];

export const TECH = {
  // ── Programming Languages ──────────────────────────────────
  python: {
    name: "Python", category: "Programming Languages", slug: "python",
    description: "Backend engineering, AI/ML, automation, and quantitative analytics. Used for FastAPI services, Resume Ranker AI workflows, GPT-2 implementation, and quantitative systems at Futures First.",
  },
  java: {
    name: "Java", category: "Programming Languages", slug: "openjdk",
    description: "Backend engineering and production application development. Used for building production services and business logic at Red Augment.",
  },
  cpp: {
    name: "C++", category: "Programming Languages", slug: "cplusplus",
    description: "Systems programming, embedded development, and parallel computing. Used for the Secure Embedded Device Management Platform and distributed CNN inference research.",
  },
  c: {
    name: "C", category: "Programming Languages", slug: "c",
    description: "Low-level programming and systems-oriented development. Used as part of systems and embedded programming work.",
  },
  csharp: {
    name: "C#", category: "Programming Languages", slug: "csharp",
    description: "Windows desktop application and embedded device management development. Used to build the Windows-side application for the Secure Embedded Device Management Platform.",
  },
  javascript: {
    name: "JavaScript", category: "Programming Languages", slug: "javascript",
    description: "Full-stack web application development. Used with React, Node.js, and Express.js to build full-stack and real-time applications including TaskFlow.",
  },
  sql: {
    name: "SQL", category: "Programming Languages", slug: "postgresql",
    description: "Relational data querying and analytics. Used across production software systems and quantitative analytics workflows.",
  },
  plsql: {
    name: "PL/SQL", category: "Programming Languages", slug: null,
    description: "Database programming and quantitative data processing. Used at Futures First for financial data analysis, reporting, and query optimization.",
  },

  // ── AI / Machine Learning ──────────────────────────────────
  pytorch: {
    name: "PyTorch", category: "AI / Machine Learning", slug: "pytorch",
    description: "Deep learning and transformer architecture implementation. Used to implement GPT-2 from first principles, including self-attention, causal masking, autoregressive decoding, and inference optimization.",
  },
  tensorflow: {
    name: "TensorFlow", category: "AI / Machine Learning", slug: "tensorflow",
    description: "Deep learning and computer vision experimentation. Used for neural-network-based machine learning and image classification work.",
  },
  langgraph: {
    name: "LangGraph", category: "AI / Machine Learning", slug: null,
    description: "AI workflow orchestration. Used to build structured multi-step AI workflows for the Resume Ranker, connecting retrieval, LLM inference, processing, and decision stages.",
  },
  deepeval: {
    name: "DeepEval", category: "AI / Machine Learning", slug: null,
    description: "LLM evaluation and AI quality measurement. Used to evaluate model outputs and measure the quality of AI-generated responses.",
  },

  // ── AI Platforms / Model Technologies ──────────────────────
  openai: {
    name: "OpenAI", category: "AI Platforms / Model Technologies", slug: "openai",
    description: "LLM-powered application development. Used for Resume Ranker inference, candidate analysis, and AI-powered application workflows.",
  },
  azureaifoundry: {
    name: "Azure AI Foundry", category: "AI Platforms / Model Technologies", slug: "microsoftazure",
    description: "Enterprise AI model experimentation and evaluation. Used to work with and benchmark AI models for production-oriented AI applications.",
  },
  llama: {
    name: "Llama", category: "AI Platforms / Model Technologies", slug: null,
    description: "Open-weight LLM experimentation and benchmarking. Used alongside other language models when evaluating model suitability for AI application workflows.",
  },

  // ── Backend ─────────────────────────────────────────────────
  fastapi: {
    name: "FastAPI", category: "Backend", slug: "fastapi",
    description: "Production Python backend and API development. Used to build backend services and APIs for the Resume Ranker and AI processing workflows.",
  },
  django: {
    name: "Django", category: "Backend", slug: "django",
    description: "Python web application development. Used for application and inference-facing components in the GPT-2 project.",
  },
  springboot: {
    name: "Spring Boot", category: "Backend", slug: "springboot",
    description: "Production Java backend development. Used at Red Augment for backend services, APIs, and business logic.",
  },
  nodejs: {
    name: "Node.js", category: "Backend", slug: "nodedotjs",
    description: "JavaScript backend and server-side application development. Used to build the TaskFlow backend and real-time application services.",
  },
  expressjs: {
    name: "Express.js", category: "Backend", slug: "express",
    description: "REST API and backend development. Used with Node.js to implement TaskFlow's backend APIs and application services.",
  },

  // ── Frontend / Application Development ─────────────────────
  react: {
    name: "React", category: "Frontend / Application Development", slug: "react",
    description: "Modern frontend and full-stack application development. Used to build the TaskFlow collaborative task management interface.",
  },
  streamlit: {
    name: "Streamlit", category: "Frontend / Application Development", slug: "streamlit",
    description: "Rapid ML application and model demonstration interfaces. Used to create an interactive interface for the GPT-2 project and model experimentation.",
  },
  dotnet: {
    name: ".NET", category: "Frontend / Application Development", slug: "dotnet",
    description: "Windows application and systems integration. Used as the application framework for the Secure Embedded Device Management Platform.",
  },
  wpf: {
    name: "WPF", category: "Frontend / Application Development", slug: null,
    description: "Windows desktop UI development. Used to build the graphical interface for device discovery, configuration, monitoring, diagnostics, and firmware management.",
  },
  win32: {
    name: "Win32", category: "Frontend / Application Development", slug: "windows",
    description: "Windows-level application and device integration. Used for low-level Windows functionality and interaction with embedded device components.",
  },

  // ── Databases / Data Technologies ──────────────────────────
  postgresql: {
    name: "PostgreSQL", category: "Databases / Data Technologies", slug: "postgresql",
    description: "Production relational data storage. Used by backend systems including the Resume Ranker to store structured application and candidate data.",
  },
  mongodb: {
    name: "MongoDB", category: "Databases / Data Technologies", slug: "mongodb",
    description: "NoSQL application data storage. Used as the primary database technology for the TaskFlow full-stack application.",
  },
  mysql: {
    name: "MySQL", category: "Databases / Data Technologies", slug: "mysql",
    description: "Relational database development and querying. Used for structured application and data-management workloads.",
  },
  redis: {
    name: "Redis", category: "Databases / Data Technologies", slug: "redis",
    description: "High-performance caching and distributed application state. Used in production backend systems and asynchronous workflows.",
  },
  faiss: {
    name: "FAISS", category: "Databases / Data Technologies", slug: null,
    description: "Vector similarity search for AI applications. Used for embedding-based retrieval and semantic search workflows.",
  },
  pinecone: {
    name: "Pinecone", category: "Databases / Data Technologies", slug: "pinecone",
    description: "Managed vector database technology. Used for storing and retrieving embeddings in AI/RAG workflows.",
  },
  chromadb: {
    name: "ChromaDB", category: "Databases / Data Technologies", slug: null,
    description: "Vector storage and semantic retrieval. Used for experimentation with embedding-based AI retrieval workflows.",
  },

  // ── Cloud / Infrastructure ──────────────────────────────────
  aws: {
    name: "AWS", category: "Cloud / Infrastructure", slug: "amazonaws",
    description: "Cloud infrastructure and application deployment. Used for deploying and operating production-oriented software services.",
  },
  ec2: {
    name: "Amazon EC2", category: "Cloud / Infrastructure", slug: "amazonec2",
    description: "Cloud compute infrastructure. Used for running application and backend workloads in AWS environments.",
  },
  s3: {
    name: "Amazon S3", category: "Cloud / Infrastructure", slug: "amazons3",
    description: "Cloud object storage. Used for storing application assets and data in cloud-based workflows.",
  },
  docker: {
    name: "Docker", category: "Cloud / Infrastructure", slug: "docker",
    description: "Application containerization and deployment. Used to containerize backend services and create reproducible production environments.",
  },
  kubernetes: {
    name: "Kubernetes", category: "Cloud / Infrastructure", slug: "kubernetes",
    description: "Container orchestration and deployment. Used for managing containerized application workloads.",
  },
  linux: {
    name: "Linux", category: "Cloud / Infrastructure", slug: "linux",
    description: "Development, server, and systems environment. Used across backend development, deployment, AI experimentation, and systems programming.",
  },

  // ── DevOps / Version Control ────────────────────────────────
  git: {
    name: "Git", category: "DevOps / Version Control", slug: "git",
    description: "Version control and collaborative software development. Used across all major software projects and professional engineering work.",
  },
  github: {
    name: "GitHub", category: "DevOps / Version Control", slug: "github",
    description: "Source-code management and engineering collaboration. Used for project repositories, collaboration, and software development workflows.",
  },
  githubactions: {
    name: "GitHub Actions", category: "DevOps / Version Control", slug: "githubactions",
    description: "CI/CD automation. Used to automate testing, builds, and deployment workflows, contributing to significantly faster software delivery.",
  },

  // ── Testing ──────────────────────────────────────────────────
  pytest: {
    name: "pytest", category: "Testing", slug: "pytest",
    description: "Python testing and quality assurance. Used for automated unit and integration testing across backend and quantitative software.",
  },
  junit: {
    name: "JUnit", category: "Testing", slug: "junit5",
    description: "Java application testing. Used for testing Java backend components and production application logic.",
  },
  googletest: {
    name: "GoogleTest", category: "Testing", slug: null,
    description: "C++ unit testing. Used to validate components of the Secure Embedded Device Management Platform.",
  },

  // ── Systems / Distributed Computing ────────────────────────
  openmpi: {
    name: "Open MPI", category: "Systems / Distributed Computing", slug: null,
    description: "Distributed and parallel computing. Used for distributed CNN inference in published research, achieving approximately 3× inference latency reduction.",
  },

  // ── Embedded / Device Technologies ─────────────────────────
  serialcommunication: {
    name: "Serial Communication", category: "Embedded / Device Technologies", slug: null,
    description: "Embedded device communication. Used to communicate between the Windows management application and connected embedded security devices.",
  },
  tcpip: {
    name: "TCP/IP", category: "Embedded / Device Technologies", slug: null,
    description: "Network-based device communication. Used for communication between software components and supported embedded devices.",
  },
};

/* ────────────────────────────────────────────────────────────────
   CAPABILITIES — concepts and engineering practices, shown
   separately from the technology inventory and never as tech
   chips with logos.
   ──────────────────────────────────────────────────────────────── */
export const CAPABILITIES = {
  "Software Engineering": [
    "Backend Engineering", "API Design", "REST API Development", "Microservices",
    "Distributed Systems", "System Design", "Object-Oriented Design", "Design Patterns",
    "Multithreading", "Concurrency", "Asynchronous Programming", "Event-Driven Architecture",
    "Caching", "Message / Task Queues", "Performance Optimization", "Fault-Tolerant Workflows",
    "Authentication", "Authorization", "RBAC", "Automated Testing", "Integration Testing",
  ],
  "AI / ML Engineering": [
    "Artificial Intelligence", "Machine Learning", "Deep Learning", "NLP", "Computer Vision",
    "Generative AI", "LLM Engineering", "RAG", "Vector Retrieval", "Agentic AI",
    "Agentic Workflows", "Function / Tool Calling", "Prompt Engineering", "Prompt Optimization",
    "Fine-Tuning", "Model Evaluation", "LLM Benchmarking", "Inference Optimization",
    "Multimodal AI", "OCR", "Recommendation Systems",
  ],
  "Systems / Embedded": [
    "Systems Programming", "Embedded Systems", "Firmware Development", "Firmware Management",
    "Sensor Integration", "Actuator Control", "GPIO", "Timers", "Interrupts",
    "Device Communication", "Protocol Design", "Hardware/Software Integration",
    "Real-Time Control", "Failure Recovery", "CRC Validation",
  ],
  "Quantitative Engineering": [
    "Quantitative Research", "Quantitative Finance", "Interest Rate Derivatives", "SOFR",
    "Fed Funds Futures", "Yield Curve Analysis", "Spread Analysis", "Portfolio Analytics",
    "P&L Analytics", "Trade Reconciliation", "Risk Analysis", "Strategy Backtesting",
    "Financial Data Analysis",
  ],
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
