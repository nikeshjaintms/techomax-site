export interface CareerPosition {
  id: string;
  title: string;
  category: "AI & ML" | "Full Stack";
  location: string;
  experience: string;
  shortDescription: string;
  fullDescription: string[];
  responsibilities: string[];
  techStack: string[];
  iconKey: "code" | "terminal" | "database" | "sparkles" | "brain" | "layers";
  iconBg: string;
  iconColor: string;
}

export const OPEN_POSITIONS: CareerPosition[] = [
  {
    id: "ai-ml-developer",
    title: "AI / ML Developer",
    category: "AI & ML",
    location: "Bharuch, Gujarat, India",
    experience: "1-2 Years",
    shortDescription:
      "Design, train, and deploy production machine learning models, Generative AI workflows, RAG pipelines, and intelligent automation systems using Python.",
    fullDescription: [
      "We are seeking a skilled AI / ML Developer to engineer intelligent enterprise solutions, custom LLM/RAG applications, and scalable machine learning pipelines.",
      "You will collaborate closely with full-stack engineers and product architects to turn cutting-edge AI capabilities into reliable, production-grade software for global clients.",
    ],
    responsibilities: [
      "Design, fine-tune, and deploy ML/DL and Generative AI models using Python, PyTorch, and TensorFlow.",
      "Build production RAG pipelines, autonomous AI agents, and semantic search workflows with LangChain and vector databases.",
      "Expose scalable AI inference services via high-performance FastAPI / REST microservices.",
      "Evaluate model accuracy, latency, and safety guardrails while optimizing inference costs.",
      "Containerize and deploy AI workloads using Docker and cloud services (AWS / GCP / Azure).",
      "Collaborate with cross-functional teams in code reviews, architecture planning, and MLOps automation.",
    ],
    techStack: ["Python", "PyTorch / TensorFlow", "LangChain", "RAG / LLMs", "FastAPI", "Docker"],
    iconKey: "brain",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    id: "full-stack-developer",
    title: "Full Stack Developer",
    category: "Full Stack",
    location: "Bharuch, Gujarat, India",
    experience: "1-2 Years",
    shortDescription:
      "Architect and build scalable end-to-end web applications combining modern React / Next.js frontends with robust Node.js, Laravel, or Python backend APIs.",
    fullDescription: [
      "We are looking for an experienced Full Stack Developer to design and deliver high-performance SaaS platforms, enterprise portals, and custom web applications.",
      "You will own features end-to-end across responsive frontend UIs, RESTful/GraphQL backend services, database architecture, and cloud deployment.",
    ],
    responsibilities: [
      "Architect and build responsive frontend interfaces using React.js, Next.js, TypeScript, and Tailwind CSS.",
      "Design secure, scalable backend APIs and business logic with Node.js, Laravel, or Python.",
      "Model efficient relational and NoSQL database schemas in PostgreSQL, MySQL, and MongoDB.",
      "Implement authentication, role-based access control (RBAC), caching, and API performance tuning.",
      "Collaborate with UI/UX designers, AI engineers, and QA teams in agile delivery cycles.",
      "Maintain clean code standards, automated tests, and CI/CD deployment workflows.",
    ],
    techStack: ["React / Next.js", "TypeScript", "Node.js", "Laravel / Python", "PostgreSQL / MySQL", "REST API"],
    iconKey: "layers",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
];
