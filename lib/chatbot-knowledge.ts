import { CONTACT_INFO, SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants";
import { SERVICES_DATA } from "@/data/services";
import { AI_SERVICES } from "@/data/ai-services";
import { INDUSTRIES } from "@/data/industries";
import { PORTFOLIO_ITEMS } from "@/data/portfolio";
import { FAQ_DATA } from "@/data/faq";
import { TECHNOLOGY_DATA } from "@/data/technology";
import { OPEN_POSITIONS } from "@/data/careers";

export const COMMON_QUESTIONS: string[] = [
  "What services does Techomax Solution offer?",
  "What job openings are currently available?",
  "What AI & ML solutions do you build?",
  "Which industries and projects have you delivered?",
  "What technologies and engagement models do you offer?",
  "How long does a project take and how can I contact you?",
  "How can I hire Techomax developers?",
  "What are your office locations?",
  "How do I request a project quotation?",
];

const MOU_PARTNERS = [
  "PPSU University",
  "UPL University",
  "Government Polytechnic, Waghai",
  "Shri K J Polytechnic, Bharuch",
  "Parul University",
  "Vidhyadeep University, Surat",
];

const ENGAGEMENT_MODELS = [
  {
    title: "Fixed Price Project",
    bestFor: "Well-defined projects with clear requirements and scope.",
  },
  {
    title: "Dedicated Team",
    bestFor: "Long-term projects requiring continuous development and scaling.",
  },
  {
    title: "Time & Material",
    bestFor: "Evolving projects where scope and requirements may change.",
  },
];

export const WEBSITE_KNOWLEDGE_SUMMARY = `
## COMPANY OVERVIEW
- Name: ${SITE_NAME} (founded in 2012, ISO 9001:2015 certified)
- Summary: ${SITE_DESCRIPTION}
- Founder & CEO: Himanshu Prajapati (15+ years of IT industry experience)
- Stats & Scale: 15+ years of experience, 540+ successful projects, 245+ trusted clients, 88+ IT professionals
- Offices:
${CONTACT_INFO.offices.map((o) => `  - ${o.country} (${o.role}): ${o.address}`).join("\n")}
- Contact: Email ${CONTACT_INFO.email} (Support: ${CONTACT_INFO.supportEmail}), Phone ${CONTACT_INFO.phone} / ${CONTACT_INFO.additionalPhone}
- Identifiers: D-U-N-S ${CONTACT_INFO.duns}, CIN ${CONTACT_INFO.cin}

## CORE SERVICES (/services)
${SERVICES_DATA.map((s) => `- **${s.title}** (/services/${s.slug}): ${s.description} Features: ${s.features.join(", ")}.`).join("\n")}
- Digital Transformation (/services/digital-transformation): Legacy system modernization, cloud migration (AWS & Azure), enterprise architecture, API/microservices, data strategy.

## AI SERVICES & STAFFING (/ai-services, /ai-staffing)
${AI_SERVICES.map((a) => `- **${a.title}** (/ai-services/${a.slug}): ${a.shortDescription} Tech: ${a.technologies.slice(0, 5).join(", ")}.`).join("\n")}
- **AI Staffing Agency (/ai-staffing)**: Hire pre-vetted Machine Learning Engineers, Data Scientists, Generative AI Developers, AI Prompt Engineers, Computer Vision Engineers, NLP Specialists, MLOps Engineers, and AI Product Managers (Hourly Rate, Full-Time Dedicated 160h/month, or Project-Based Delivery).

## OPEN JOB POSITIONS / CAREERS (/career)
${OPEN_POSITIONS.map((j) => `- **${j.title}** (${j.category}, ${j.experience}, ${j.location}): ${j.shortDescription} Stack: ${j.techStack.join(", ")}.`).join("\n")}

## INDUSTRIES WE SERVE (/industries)
${INDUSTRIES.map((i) => `- **${i.title}** (/industries/${i.slug}): ${i.shortDescription}`).join("\n")}

## FEATURED PORTFOLIO & CASE STUDIES (/case-studies)
${PORTFOLIO_ITEMS.map((p) => `- **${p.title}** (${p.industry}, ${p.category}): ${p.description}`).join("\n")}

## TECHNOLOGY STACK (/technology)
${TECHNOLOGY_DATA.map((c) => `- **${c.title}**: ${c.technologies.map((t) => t.name).join(", ")}`).join("\n")}

## ENGAGEMENT MODELS (/engagement-models)
${ENGAGEMENT_MODELS.map((m) => `- **${m.title}**: Best for ${m.bestFor}`).join("\n")}

## ACADEMIC MOU PARTNERSHIPS (/mou)
- Partner institutions across Gujarat, India: ${MOU_PARTNERS.join(", ")}.

## FREQUENTLY ASKED QUESTIONS (/faqs)
${FAQ_DATA.map((f) => `- Q: ${f.question}\n  A: ${f.answer}`).join("\n")}
`.trim();

const STOPWORDS = new Set([
  "the", "and", "for", "with", "that", "this", "from", "have", "has", "had",
  "are", "was", "were", "will", "can", "could", "would", "should", "does", "did",
  "you", "your", "yours", "our", "ours", "they", "their", "what", "when",
  "where", "which", "who", "whom", "how", "why", "about", "into", "tell",
  "give", "more", "some", "any", "all", "there", "here", "techomax", "solution",
  "offer", "offered", "provide", "provided", "build", "take", "currently", "available",
  "much", "many", "please", "plz", "pls", "want", "need", "know", "like", "just", "get", "make",
]);

const SHORT_DOMAIN_TOKENS = new Set([
  "ai", "ml", "ui", "ux", "qa", "it", "hr", "cv", "bi", "ar", "vr", "3d",
]);

const GENERIC_PROJECT_WORDS = new Set([
  "project", "projects", "system", "systems", "service", "services", "management",
  "mobile", "web", "website", "platform", "portal", "solution", "solutions",
  "software", "digital", "design", "company", "custom", "enterprise", "app", "apps",
  "application", "applications", "tracking", "delivery", "booking", "crm", "erp",
  "cloud", "data", "ecommerce", "store", "storefront", "selling", "travel", "food",
  "school", "hospitality", "real", "estate", "retail",
]);

const TOKEN_SYNONYMS: Record<string, string> = {
  // Casual typos & inflections -> canonical terms
  experince: "experience",
  experiance: "experience",
  exp: "experience",
  yrs: "year",
  years: "year",
  founded: "found",
  established: "found",
  started: "start",
  start: "start",
  history: "history",
  servies: "service",
  serivces: "service",
  services: "service",
  capabilties: "capability",
  technolgy: "technology",
  technologies: "technology",
  techs: "technology",
  compny: "company",
  offce: "office",
  offices: "office",
  locations: "location",
  addresses: "address",
  carear: "career",
  careers: "career",
  jobs: "job",
  openings: "opening",
  vacancies: "vacancy",
  positions: "position",
  roles: "role",
  projcts: "project",
  projects: "project",
  clints: "client",
  clients: "client",
  customers: "client",
  emploees: "employee",
  employees: "employee",
  developers: "developer",
  engineers: "engineer",
  staff: "team",
  industries: "industry",
  sectors: "industry",
  domains: "industry",
  models: "model",
  pricing: "price",
  costs: "cost",
  timelines: "timeline",
  frameworks: "framework",
  databases: "database",
  chatbots: "chatbot",
  agents: "agent",
  apps: "app",
  applications: "application",
  websites: "website",
  ecom: "ecommerce",
  modernise: "modernize",
  modernization: "modernize",
  refactor: "modernize",
  kusal: "khusal",
};

function stemToken(raw: string): string {
  let w = raw.toLowerCase();
  if (TOKEN_SYNONYMS[w]) return TOKEN_SYNONYMS[w];
  if (w.length > 4 && w.endsWith("ies")) {
    w = `${w.slice(0, -3)}y`;
  } else if (w.length > 4 && w.endsWith("s") && !w.endsWith("ss") && !w.endsWith("us") && !w.endsWith("is")) {
    w = w.slice(0, -1);
  }
  return TOKEN_SYNONYMS[w] || w;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+.#\s]/g, " ")
    .split(/\s+/)
    .filter((w) => (w.length > 2 || SHORT_DOMAIN_TOKENS.has(w)) && !STOPWORDS.has(w))
    .map(stemToken);
}

function damerauLevenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (a === b) return 0;
  if (Math.abs(m - n) > 2) return 3;

  const dp = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
      }
    }
  }
  return dp[m][n];
}

const SPELL_SHORTHAND_MAP: Record<string, string> = {
  // Typo & shorthand normalizations (keep canonical English words un-stemmed here for regex accuracy)
  exp: "experience",
  yrs: "years",
  servies: "services",
  serivces: "services",
  capabilties: "capabilities",
  technolgy: "technology",
  techs: "technologies",
  compny: "company",
  offce: "office",
  carear: "career",
  projcts: "projects",
  clints: "clients",
  emploees: "employees",
  ecom: "ecommerce",
  modernise: "modernize",
  kusal: "khusal",
  u: "you",
  ur: "your",
  r: "are",
  hw: "how",
  mny: "many",
  abt: "about",
  yr: "year",
  plz: "please",
  pls: "please",
  giv: "give",
  gv: "give",
  msg: "message",
  info: "information",
  cmpny: "company",
  cmpy: "company",
  techmax: "techomax",
  techomx: "techomax",
  tecomax: "techomax",
  chatboat: "chatbot",
  chatbt: "chatbot",
  thnx: "thanks",
  thnks: "thanks",
  tnx: "thanks",
  tx: "thanks",
  hlw: "hello",
  hlo: "hello",
  helo: "hello",
  hy: "hi",
  hyy: "hi",
  gd: "good",
  mrng: "morning",
  evng: "evening",
  aftrnoon: "afternoon",
  phn: "phone",
  phne: "phone",
  numbr: "number",
  nbr: "number",
  adrs: "address",
  adres: "address",
  addres: "address",
  emial: "email",
  emal: "email",
  gml: "email",
  loc: "location",
  locaton: "location",
  loction: "location",
  bharuc: "bharuch",
  dubia: "dubai",
  gujrat: "gujarat",
  fonder: "founder",
  foudner: "founder",
  ower: "owner",
  ownr: "owner",
  himansu: "himanshu",
  prajapti: "prajapati",
  exprince: "experience",
  exprience: "experience",
  expereince: "experience",
  experince: "experience",
  experiance: "experience",
  avaiable: "available",
  availble: "available",
  avalable: "available",
  vaccancy: "vacancy",
  vacency: "vacancy",
  opning: "opening",
  opnings: "openings",
  intership: "internship",
  resum: "resume",
  salery: "salary",
  devloper: "developer",
  devlopment: "development",
  servis: "service",
  serives: "services",
  websit: "website",
  webiste: "website",
  ecomerce: "ecommerce",
  ecommerse: "ecommerce",
  fluter: "flutter",
  mobl: "mobile",
  moblie: "mobile",
  mobil: "mobile",
  desing: "design",
  desgn: "design",
  testin: "testing",
  tsting: "testing",
  modrnize: "modernize",
  legasy: "legacy",
  artifical: "artificial",
  inteligence: "intelligence",
  machin: "machine",
  lerning: "learning",
  computr: "computer",
  vison: "vision",
  agnt: "agent",
  agnts: "agents",
  stafing: "staffing",
  stffng: "staffing",
  helthcare: "healthcare",
  healtcare: "healthcare",
  fintch: "fintech",
  logistcs: "logistics",
  sayona: "shayona",
  gaytri: "gayatri",
  kushal: "khusal",
  alekh: "aalekh",
  tanic: "taniic",
  pythn: "python",
  recat: "react",
  nexjs: "nextjs",
  lavel: "laravel",
  larvel: "laravel",
  stck: "stack",
  frntend: "frontend",
  bckend: "backend",
  datbase: "database",
  engagemnt: "engagement",
  pricng: "pricing",
  budjet: "budget",
  estimat: "estimate",
  timline: "timeline",
  proces: "process",
  founed: "founded",
  startd: "started",
  employes: "employees",
  securty: "security",
  suport: "support",
  suprt: "support",
  // Casual Hinglish intent cues
  kaha: "where",
  kahan: "where",
  kitna: "many",
  kitne: "many",
  kon: "who",
  kaun: "who",
  kya: "what",
  kaise: "how",
  chahiye: "need",
  banao: "build",
  bnana: "build",
};

const CORE_INTENT_VOCAB = [
  "techomax", "solution", "about", "company", "history", "founded", "started", "established",
  "experience", "years", "year", "since", "milestones", "track", "record", "clients", "projects",
  "employees", "developers", "engineers", "team", "ceo", "founder", "owner", "leadership",
  "himanshu", "prajapati", "contact", "reach", "email", "mail", "phone", "call", "number",
  "office", "offices", "location", "address", "headquarters", "bharuch", "dubai", "india",
  "gujarat", "texas", "seattle", "support", "help", "job", "jobs", "career", "careers",
  "hiring", "vacancy", "vacancies", "opening", "openings", "position", "positions", "apply",
  "internship", "fresher", "resume", "salary", "service", "services", "website", "websites",
  "mobile", "flutter", "android", "ecommerce", "design", "figma", "testing", "quality",
  "automation", "modernize", "legacy", "digital", "transformation", "migration", "cloud",
  "artificial", "intelligence", "machine", "learning", "generative", "agent", "agents",
  "agentic", "chatbot", "computer", "vision", "mlops", "staffing", "consulting", "strategy",
  "predictive", "analytics", "copilot", "industry", "industries", "healthcare", "fintech",
  "logistics", "property", "estate", "manufacturing", "shayona", "gayatri", "solar", "khusal",
  "aalekh", "taniic", "technology", "technologies", "stack", "frontend", "backend", "database",
  "framework", "frameworks", "python", "react", "nextjs", "laravel", "django", "fastapi",
  "nodejs", "typescript", "postgresql", "mysql", "mongodb", "docker", "kubernetes", "timeline",
  "duration", "weeks", "months", "process", "methodology", "discovery", "deliver", "engagement",
  "models", "pricing", "price", "cost", "budget", "quote", "dedicated", "fixed", "hourly",
  "security", "compliance", "gdpr", "maintenance", "startup", "startups", "enterprise",
  "where", "what", "when", "which", "how", "many", "who", "have", "your", "available",
  "offered", "offer", "provide", "build", "work", "with", "university", "college", "partnerships",
  "duns", "certified", "thanks", "thank", "hello", "morning", "afternoon", "evening",
];

const CANONICAL_VOCAB = Array.from(
  new Set([
    ...CORE_INTENT_VOCAB,
    ...SERVICES_DATA.flatMap((s) => s.title.toLowerCase().split(/\W+/)),
    ...AI_SERVICES.flatMap((a) => a.title.toLowerCase().split(/\W+/)),
    ...INDUSTRIES.flatMap((i) => i.title.toLowerCase().split(/\W+/)),
    ...PORTFOLIO_ITEMS.flatMap((p) => (p.client || "").toLowerCase().split(/\W+/)),
  ].filter((w) => w.length >= 3))
);

const OUT_OF_SCOPE_GUARD_WORDS = new Set([
  "weather", "cricket", "match", "soccer", "football", "movie", "music", "song",
  "recipe", "pasta", "pizza", "tokyo", "london", "paris", "yesterday", "tomorrow",
  "today", "cricket", "game", "score", "president", "minister", "capital",
]);

function correctSpellWord(rawWord: string): string {
  const w = rawWord.toLowerCase();
  if (SPELL_SHORTHAND_MAP[w]) return SPELL_SHORTHAND_MAP[w];
  if (OUT_OF_SCOPE_GUARD_WORDS.has(w)) return w;
  if (CANONICAL_VOCAB.includes(w) || STOPWORDS.has(w) || w.length < 4) return w;

  let bestMatch = w;
  let bestDist = Infinity;
  const maxAllowedDist = w.length >= 7 ? 2 : 1;

  for (const vocabWord of CANONICAL_VOCAB) {
    if (Math.abs(vocabWord.length - w.length) > maxAllowedDist) continue;
    const dist = damerauLevenshtein(w, vocabWord);
    if (dist <= maxAllowedDist && dist < bestDist) {
      // Guard short 4-5 char words so unrelated English words don't falsely drift
      if (w.length <= 5 && dist === 1 && w[0] !== vocabWord[0]) {
        const isSingleTransposition =
          w.length === vocabWord.length &&
          Array.from(w).filter((ch, idx) => ch !== vocabWord[idx]).length === 2;
        if (!isSingleTransposition) continue;
      }
      bestDist = dist;
      bestMatch = vocabWord;
      if (dist === 1 && w[0] === vocabWord[0]) break;
    }
  }

  return bestMatch;
}

export function normalizeUserQuery(query: string): string {
  return query
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9+.#\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map(correctSpellWord)
    .join(" ");
}

function tokenMatchesTarget(queryToken: string, targetTokens: string[]): boolean {
  if (targetTokens.includes(queryToken)) return true;
  if (queryToken.length >= 7) {
    return targetTokens.some((t) => t.length >= 7 && damerauLevenshtein(queryToken, t) <= 1);
  }
  return false;
}

function formatTimelinesSection(): string {
  return (
    `• **Timelines**: A standard MVP or web application typically takes **2 to 4 months** (8–12 weeks for lean MVPs), while large-scale enterprise platforms take **6+ months** depending on scope.\n` +
    `• **Process**: Discover → Design → Build → Test → Deliver (/process).`
  );
}

function formatContactSection(): string {
  return (
    `• **Email**: ${CONTACT_INFO.email} (Support: ${CONTACT_INFO.supportEmail})\n` +
    `• **Phone**: ${CONTACT_INFO.phone} / ${CONTACT_INFO.additionalPhone}\n` +
    `• **Offices**:\n` +
    CONTACT_INFO.offices.map((o) => `  - **${o.country}** (${o.role}): ${o.address}`).join("\n")
  );
}

function formatCompanyOverviewSection(): string {
  return (
    `${SITE_NAME} was **founded in 2012** (headquartered in Bharuch, Gujarat, India, with offices in Dubai UAE and the USA) and brings **15+ years of industry experience**.\n\n` +
    `• **Track Record**: 540+ successful projects, 245+ trusted clients globally, and 88+ IT professionals.\n` +
    `• **Certification**: ISO 9001:2015 certified software engineering company.\n` +
    `• **Leadership**: Founded & led by CEO **Himanshu Prajapati** (15+ years of IT industry experience).\n` +
    `• **Corporate Identifiers**: D-U-N-S ${CONTACT_INFO.duns} | CIN ${CONTACT_INFO.cin}`
  );
}

function formatTechnologiesSection(): string {
  return TECHNOLOGY_DATA.map(
    (cat) => `• **${cat.title}**: ${cat.technologies.map((t) => t.name).join(", ")}`
  ).join("\n");
}

function formatEngagementModelsSection(): string {
  return ENGAGEMENT_MODELS.map(
    (m) => `• **${m.title}** — Best for ${m.bestFor}`
  ).join("\n");
}

function formatIndustriesSection(): string {
  return INDUSTRIES.map((i) => `• **${i.title}** — ${i.tagline}`).join("\n");
}

function formatPortfolioSection(limit = 6): string {
  return PORTFOLIO_ITEMS.slice(0, limit)
    .map((p) => `• **${p.title}** (${p.industry})`)
    .join("\n");
}

interface KnowledgeChunk {
  id: string;
  keywords: string[];
  body: string;
  answer: string;
}

function buildKnowledgeChunks(): KnowledgeChunk[] {
  const chunks: KnowledgeChunk[] = [
    {
      id: "company-experience-stats",
      keywords: [
        "experience", "year", "founded", "found", "2012", "history", "old",
        "established", "about", "company", "stat", "stats", "track", "record",
        "client", "project", "employee", "developer", "team", "size", "iso",
      ],
      body: "founded 2012 15+ years experience 540+ projects 245+ clients 88+ IT professionals Bharuch India Dubai UAE USA ISO 9001:2015",
      answer: formatCompanyOverviewSection(),
    },
    {
      id: "company-leadership-ceo",
      keywords: ["ceo", "founder", "owner", "himanshu", "prajapati", "leadership", "leader", "director"],
      body: "Himanshu Prajapati Founder CEO Bharuch Gujarat India 15+ years IT industry",
      answer:
        `**Himanshu Prajapati** is the Founder and CEO of ${SITE_NAME}, based in Bharuch, Gujarat, India.\n\n` +
        `With over 15 years of experience in the IT industry, he leads our teams in delivering web, mobile, and custom enterprise software solutions for startups, SMEs, and global enterprises.`,
    },
    {
      id: "company-identifiers",
      keywords: ["duns", "cin", "registration", "registered", "legal", "corporate", "identifier", "iso"],
      body: `DUNS ${CONTACT_INFO.duns} CIN ${CONTACT_INFO.cin} ISO 9001:2015 registered India`,
      answer:
        `Here are ${SITE_NAME}'s verified corporate details:\n` +
        `• **Certification**: ISO 9001:2015 certified\n` +
        `• **D-U-N-S Number**: ${CONTACT_INFO.duns}\n` +
        `• **CIN**: ${CONTACT_INFO.cin}\n` +
        `• **Headquarters**: ${CONTACT_INFO.address}`,
    },
    {
      id: "contact-offices",
      keywords: [
        "contact", "email", "mail", "phone", "call", "number", "office",
        "location", "address", "bharuch", "dubai", "uae", "usa", "texas", "seattle", "india",
      ],
      body: `${CONTACT_INFO.email} ${CONTACT_INFO.supportEmail} ${CONTACT_INFO.phone} ${CONTACT_INFO.addresses.join(" ")}`,
      answer:
        `You can reach ${SITE_NAME} at:\n${formatContactSection()}\n\n` +
        `You can also attach a project brief here using the paperclip icon or visit **/contact**.`,
    },
    {
      id: "process-timelines",
      keywords: ["timeline", "duration", "week", "month", "long", "process", "methodology", "discovery", "deliver"],
      body: "2 to 4 months MVP 6+ months enterprise Discover Design Build Test Deliver",
      answer:
        `${formatTimelinesSection()}\n\n` +
        `We begin every project with a Discovery phase to align on your objectives, architecture, and implementation plan. Would you like to share your target launch window?`,
    },
    {
      id: "digital-transformation",
      keywords: ["digital", "transformation", "legacy", "modernize", "cloud", "migration", "aws", "azure", "microservice"],
      body: "Digital Transformation legacy modernization cloud migration AWS Azure API microservices enterprise architecture",
      answer:
        `We provide **Digital Transformation** services (/services/digital-transformation), including refactoring legacy codebases, migrating to AWS & Azure cloud architectures, API/microservices integration, and enterprise data strategy.\n\n` +
        `Would you like to discuss modernizing an existing platform?`,
    },
    {
      id: "ai-staffing",
      keywords: ["ai", "staffing", "talent", "engineer", "scientist", "prompt", "mlops", "dedicated", "hire"],
      body: "AI Staffing pre-vetted Machine Learning Engineers Data Scientists Generative AI Developers Prompt Engineers Computer Vision NLP MLOps Hourly Full-Time 160h",
      answer:
        `${SITE_NAME} offers dedicated **AI Staffing** (/ai-staffing) to help you hire pre-vetted Machine Learning Engineers, Data Scientists, Generative AI Developers, AI Prompt Engineers, Computer Vision Engineers, NLP Specialists, MLOps Engineers, and AI Product Managers.\n\n` +
        `Hiring models include Hourly Rate, Full-Time Dedicated (160 hours/month), and Project-Based Delivery.`,
    },
    {
      id: "engagement-models",
      keywords: ["engagement", "model", "price", "cost", "fixed", "dedicated", "material", "hourly", "budget", "quote"],
      body: ENGAGEMENT_MODELS.map((m) => `${m.title} ${m.bestFor}`).join(" "),
      answer:
        `We offer flexible **Engagement Models** (/engagement-models) tailored to your project:\n` +
        `${formatEngagementModelsSection()}\n\n` +
        `For a tailored quote, share your project scope here or email **${CONTACT_INFO.email}**.`,
    },
    {
      id: "mou-partnerships",
      keywords: ["mou", "university", "college", "academic", "polytechnic", "campus", "ppsu", "upl", "parul", "vidhyadeep"],
      body: MOU_PARTNERS.join(" "),
      answer:
        `${SITE_NAME} has signed academic Memorandum of Understanding (MOU) partnerships (/mou) with leading institutions across Gujarat:\n` +
        MOU_PARTNERS.map((u) => `• ${u}`).join("\n") +
        `\n\nThese collaborations bridge academic learning with real-world enterprise software engineering.`,
    },
    {
      id: "security-support",
      keywords: ["security", "compliance", "soc", "gdpr", "iso", "support", "maintenance", "sla", "devops"],
      body: `ISO 9001:2015 SOC-2 ISO 27001 GDPR post-launch maintenance 24/7 SLA CI/CD DevOps ${CONTACT_INFO.supportEmail}`,
      answer:
        `We are **ISO 9001:2015** certified and follow SOC-2, ISO 27001, and GDPR alignment practices, along with post-launch maintenance, 24/7 SLAs, CI/CD management, and DevOps support.\n\n` +
        `For support inquiries, please email **${CONTACT_INFO.supportEmail}** or **${CONTACT_INFO.email}**.`,
    },
  ];

  // Index Core Services
  for (const s of SERVICES_DATA) {
    chunks.push({
      id: `service-${s.id}`,
      keywords: tokenize(`${s.title} ${s.slug.replace(/-/g, " ")}`),
      body: `${s.description} ${s.features.join(" ")}`,
      answer:
        `**${s.title}** (/services/${s.slug}):\n${s.description}\n\n` +
        `• ${s.features.join("\n• ")}\n\nWould you like to discuss your ${s.title.toLowerCase()} requirements?`,
    });
  }

  // Index AI Services
  for (const a of AI_SERVICES) {
    chunks.push({
      id: `ai-${a.id}`,
      keywords: tokenize(`${a.title} ${a.slug.replace(/-/g, " ")}`),
      body: `${a.shortDescription} ${a.heroDescription} ${a.features.map((f) => f.title).join(" ")} ${a.technologies.join(" ")}`,
      answer:
        `**${a.title}** (/ai-services/${a.slug}):\n${a.heroDescription}\n\n` +
        `• **Key Capabilities**: ${a.features.map((f) => f.title).join(", ")}\n` +
        `• **Tech Stack**: ${a.technologies.slice(0, 6).join(", ")}`,
    });
  }

  // Index Open Job Positions
  for (const j of OPEN_POSITIONS) {
    chunks.push({
      id: `job-${j.id}`,
      keywords: tokenize(`job career hiring vacancy ${j.title} ${j.techStack.join(" ")}`),
      body: `${j.category} ${j.experience} ${j.location} ${j.shortDescription} ${j.techStack.join(" ")}`,
      answer:
        `We are currently hiring for **${j.title}** (${j.category}):\n` +
        `• **Location**: ${j.location}\n` +
        `• **Experience**: ${j.experience}\n` +
        `• **Tech Stack**: ${j.techStack.join(", ")}\n` +
        `• **Overview**: ${j.shortDescription}\n\n` +
        `Apply on our **Careers** page (/career) or attach your resume here using the paperclip button.`,
    });
  }

  // Index Industries
  for (const ind of INDUSTRIES) {
    chunks.push({
      id: `industry-${ind.id}`,
      keywords: tokenize(`${ind.title} ${ind.tagline} ${ind.slug.replace(/-/g, " ")}`),
      body: `${ind.shortDescription} ${ind.heroDescription} ${ind.softwareSolutions.map((s) => s.title).join(" ")}`,
      answer:
        `**${ind.title}** (/industries/${ind.slug}):\n${ind.heroDescription}\n\n` +
        `• **Software Solutions**: ${ind.softwareSolutions.slice(0, 3).map((s) => s.title).join(", ")}\n` +
        `• **Core Stack**: ${ind.technologies.slice(0, 5).join(", ")}`,
    });
  }

  // Index Portfolio Items
  for (const p of PORTFOLIO_ITEMS) {
    chunks.push({
      id: `portfolio-${p.id}`,
      keywords: tokenize(`${p.title} ${p.client ?? ""} ${p.industry}`),
      body: `${p.category} ${p.description} ${(p.technologies ?? []).join(" ")}`,
      answer:
        `**${p.title}** (${p.industry} • ${p.category}):\n${p.description}\n\n` +
        (p.technologies?.length ? `• **Technologies**: ${p.technologies.slice(0, 6).join(", ")}\n` : "") +
        `\nExplore the complete case study at **/case-studies/${p.id}**.`,
    });
  }

  // Index FAQs
  FAQ_DATA.forEach((faq, idx) => {
    chunks.push({
      id: `faq-${idx}`,
      keywords: tokenize(faq.question),
      body: faq.answer,
      answer: `${faq.answer}\n\nFeel free to ask if you'd like to dive deeper or start a conversation with our team!`,
    });
  });

  return chunks;
}

const KNOWLEDGE_CHUNKS = buildKnowledgeChunks();

/**
 * Retrieves an accurate answer grounded strictly in website data files.
 */
export function findWebsiteKnowledgeAnswer(query: string): string {
  const q = normalizeUserQuery(query);
  const tokens = tokenize(q);

  // 0. Polite conversational closings / bot identity
  if (/^(thanks|thank you|thx|ty|ok thank you|ok thanks|great thanks|bye|goodbye)[\s!.,?]*$/i.test(q)) {
    return (
      `You're welcome! Let me know anytime if you have more questions about ${SITE_NAME}'s services, AI solutions, projects, careers, or contact details.`
    );
  }

  if (/\b(who are you|what are you|your name|what can you do|how can you help)\b/.test(q)) {
    return (
      `I am the **${SITE_NAME} AI Assistant**! I can answer verified questions about:\n` +
      `• **Company & Leadership** (founded 2012, 15+ years experience, CEO Himanshu Prajapati)\n` +
      `• **Services & AI Solutions** (Web, Mobile, UI/UX, QA, GenAI, AI Agents, AI Staffing)\n` +
      `• **Careers** (current open developer roles in Bharuch, Gujarat)\n` +
      `• **Industries, Case Studies, Tech Stack, Timelines, Engagement Models & Contact Info**\n\n` +
      `What would you like to know?`
    );
  }

  // 1. Careers / Available Jobs / Hiring / Internships
  const asksHiringClient = /\b(hire ai|hire dedicated|hire developer team|hire agency|ai staffing)\b/.test(q);
  const asksJobSeeker =
    !asksHiringClient &&
    /\b(job|jobs|career|careers|hiring|vacancy|vacancies|opening|openings|position|positions|apply|recruit|internship|intern|fresher|freshers|resume|cv|developer role|salari|salary|ctc)\b/.test(
      q
    );

  if (asksJobSeeker) {
    const matchedJob = OPEN_POSITIONS.find(
      (job) =>
        q.includes(job.title.toLowerCase()) ||
        (/\b(ai|ml|machine learning|python|llm|rag)\b/.test(q) && job.id === "ai-ml-developer") ||
        (/\b(full ?stack|react|next\.?js|node\.?js|laravel|web)\b/.test(q) &&
          job.id === "full-stack-developer")
    );

    if (matchedJob) {
      return (
        `We are currently hiring for **${matchedJob.title}** (${matchedJob.category}):\n` +
        `• **Location**: ${matchedJob.location}\n` +
        `• **Experience**: ${matchedJob.experience}\n` +
        `• **Tech Stack**: ${matchedJob.techStack.join(", ")}\n` +
        `• **Overview**: ${matchedJob.shortDescription}\n\n` +
        `You can view full responsibilities and apply on our **Careers** page (/career), or attach your resume here using the paperclip button.`
      );
    }

    return (
      `Here are the current open positions at ${SITE_NAME} (Bharuch, Gujarat, India):\n` +
      OPEN_POSITIONS.map(
        (j) =>
          `• **${j.title}** (${j.category} • ${j.experience}) — ${j.techStack
            .slice(0, 4)
            .join(", ")}`
      ).join("\n") +
      `\n\nYou can explore full details, experience requirements, and apply on our **Careers** page (/career), or attach your resume here using the paperclip button!`
    );
  }

  // 2. Combined multi-topic questions (timelines + contact, tech + engagement models, industries + projects)
  const asksTimeline = /\b(how long|timeline|timelines|duration|weeks|months|mvp|take)\b/.test(q);
  const asksContact = /\b(contact|reach|email|mail|phone|number|call|location|office|offices|address|headquarter|hq|bharuch|dubai|usa|india|texas|seattle|quote|demo)\b/.test(q);
  const asksTech = /\b(tech|technology|technologies|tech stack|stack|framework|frameworks|database|databases)\b/.test(q);
  const asksEngagement = /\b(engagement|billing|pricing model|models|dedicated team|fixed price|time and material|pricing|price|cost|budget|quote|rate)\b/.test(q);
  const asksIndustries = /\b(industry|industries|sector|sectors|domain|domains)\b/.test(q);
  const asksProjects = /\b(project|projects|portfolio|case stud|delivered|clients)\b/.test(q);

  if (asksTimeline && asksContact) {
    return (
      `Here are our project timelines and contact details:\n` +
      `${formatTimelinesSection()}\n\n` +
      `**Contact ${SITE_NAME}**:\n` +
      `${formatContactSection()}\n\n` +
      `You can also attach a project brief here using the paperclip icon or visit **/contact**.`
    );
  }

  if (asksTech && asksEngagement) {
    return (
      `Here is our enterprise technology stack and engagement models:\n\n` +
      `**Technology Stack** (/technology):\n${formatTechnologiesSection()}\n\n` +
      `**Engagement Models** (/engagement-models):\n${formatEngagementModelsSection()}\n\n` +
      `Which stack or partnership model fits your project best?`
    );
  }

  if (asksIndustries && asksProjects) {
    return (
      `${SITE_NAME} has delivered **540+ successful projects** across key industries:\n\n` +
      `**Industries We Serve** (/industries):\n${formatIndustriesSection()}\n\n` +
      `**Featured Case Studies** (/case-studies):\n${formatPortfolioSection(6)}\n\n` +
      `Ask about any specific industry or project to see full details!`
    );
  }

  // 3. CEO / Founder / Leadership / MOUs / Company Experience, Stats & Overview
  if (/\b(ceo|founder|owner|himanshu|prajapati|leadership|leader|who started|who runs|managing director)\b/.test(q)) {
    return (
      `**Himanshu Prajapati** is the Founder and CEO of ${SITE_NAME}, based in Bharuch, Gujarat, India.\n\n` +
      `With over 15 years of experience in the IT industry, he leads our teams in delivering web, mobile, and custom enterprise software solutions for startups, SMEs, and global enterprises.`
    );
  }

  if (/\b(mou|university|college|academic|campus|polytechnic|ppsu|upl|parul|vidhyadeep)\b/.test(q)) {
    return (
      `${SITE_NAME} has signed academic Memorandum of Understanding (MOU) partnerships (/mou) with leading institutions across Gujarat:\n` +
      MOU_PARTNERS.map((u) => `• ${u}`).join("\n") +
      `\n\nThese collaborations bridge academic learning with real-world enterprise software engineering.`
    );
  }

  const asksExperienceOrStats =
    /(\bhow many (years?|yrs|clients?|projects?|employees?|developers?|team|countries?|offices?)\b|\b(years?|yrs)\s+(of\s+)?experience\b|\b(techomax|company)\s+(experience|history|overview|profile|stats|numbers)\b|\bexperience\s+(of|have|has|in)\s+techomax\b|\bhow long\s+.*(company|techomax|business|operating|around)\b|\b(founded|established|how old|milestones?|track record|duns|cin|team size|clients count)\b|\bwhen\s+.*(founded|started|established)\b|\bsince when\b|\babout\s+(techomax|the company|company|you)\b|^experience[\s?!.]*$)/i.test(
      q
    );

  if (asksExperienceOrStats && !/\b(job|jobs|apply|position|vacancy|opening)\b/.test(q)) {
    return formatCompanyOverviewSection();
  }

  // 4. Specific Portfolio / Case Study match (strict: client name, slug, or distinctive brand word only)
  const matchedProject = PORTFOLIO_ITEMS.find((p) => {
    const clientLower = (p.client ?? "").toLowerCase();
    const idPhrase = p.id.replace(/-/g, " ");
    const brandTokens = tokenize(p.title.split(/[–—-]/)[0] || p.title).filter(
      (t) => t.length >= 4 && !GENERIC_PROJECT_WORDS.has(t)
    );
    return (
      (clientLower.length >= 3 && q.includes(clientLower)) ||
      q.includes(idPhrase) ||
      brandTokens.some((bt) => tokens.includes(bt))
    );
  });
  if (matchedProject) {
    return (
      `**${matchedProject.title}** (${matchedProject.industry} • ${matchedProject.category}):\n` +
      `${matchedProject.description}\n\n` +
      (matchedProject.technologies?.length
        ? `• **Technologies**: ${matchedProject.technologies.slice(0, 6).join(", ")}\n`
        : "") +
      (matchedProject.highlights?.length
        ? `• **Key Highlights**: ${matchedProject.highlights.slice(0, 2).join(" ")}\n`
        : "") +
      `\nExplore the complete case study at **/case-studies/${matchedProject.id}**.`
    );
  }

  // 5. AI Staffing & Specific AI Service match
  if (/\b(ai staffing|hire ai|ai talent|ai engineer|ml engineer|data scientist|prompt engineer|mlops engineer)\b/.test(q)) {
    return (
      `${SITE_NAME} offers dedicated **AI Staffing** (/ai-staffing) to help you hire pre-vetted Machine Learning Engineers, Data Scientists, Generative AI Developers, AI Prompt Engineers, Computer Vision Engineers, NLP Specialists, MLOps Engineers, and AI Product Managers.\n\n` +
      `Hiring models include Hourly Rate, Full-Time Dedicated (160 hours/month), and Project-Based Delivery. Would you like to connect with our team to discuss the roles you need?`
    );
  }

  const AI_KEYWORD_SLUG_MAP: { pattern: RegExp; slug: string }[] = [
    { pattern: /\b(ai agents?|autonomous agents?|multi-agent)\b/, slug: "ai-agent-development" },
    { pattern: /\bagentic\b/, slug: "agentic-ai" },
    { pattern: /\b(ai consulting|ai strategy|ai roadmap)\b/, slug: "ai-strategy-consulting" },
    { pattern: /\b(rag|generative ai|genai|chatbot)\b/, slug: "generative-ai" },
    { pattern: /\bfine[- ]?tuning\b/, slug: "llm-fine-tuning" },
    { pattern: /\bcopilots?\b/, slug: "ai-copilots" },
    { pattern: /\bmcp\b/, slug: "mcp-tool-connectivity" },
    { pattern: /\b(speech ai|audio ai|voice ai|text to speech)\b/, slug: "audio-speech-ai" },
    { pattern: /\bmlops|model deployment\b/, slug: "mlops" },
    { pattern: /\bpredictive analytics|forecasting\b/, slug: "predictive-analytics" },
    { pattern: /\bworkflow automation\b/, slug: "workflow-automation" },
    { pattern: /\bai readiness\b/, slug: "ai-readiness-audit" },
    { pattern: /\bsemantic search|ai search\b/, slug: "ai-search-engines" },
    { pattern: /\bedge ai\b/, slug: "edge-ai" },
    { pattern: /\bdata engineering\b/, slug: "data-engineering" },
  ];

  const mappedSlug = AI_KEYWORD_SLUG_MAP.find((entry) => entry.pattern.test(q))?.slug;
  const matchedAi =
    (mappedSlug ? AI_SERVICES.find((a) => a.slug === mappedSlug) : undefined) ||
    AI_SERVICES.find(
      (a) => q.includes(a.title.toLowerCase()) || q.includes(a.slug.replace(/-/g, " "))
    );
  if (matchedAi) {
    return (
      `**${matchedAi.title}** (/ai-services/${matchedAi.slug}):\n` +
      `${matchedAi.heroDescription}\n\n` +
      `• **Key Capabilities**: ${matchedAi.features.map((f) => f.title).join(", ")}\n` +
      `• **Tech Stack**: ${matchedAi.technologies.slice(0, 6).join(", ")}\n\n` +
      `Would you like to discuss how we can implement ${matchedAi.title} for your business?`
    );
  }

  // 6. General AI Services overview
  if (/\b(ai|artificial intelligence|llm|generative|agentic|chatbot|computer vision|nlp|mlops|machine learning|rag)\b/.test(q)) {
    return (
      `We deliver a full suite of **AI & ML Development Services** (/ai-services), including:\n` +
      AI_SERVICES.slice(0, 8)
        .map((a) => `• **${a.title}**: ${a.shortDescription}`)
        .join("\n") +
      `\n\nWe also offer **AI Staffing** (/ai-staffing) if you want to hire dedicated AI engineers. Which AI capability are you interested in?`
    );
  }

  // 7. Specific Industry match
  const matchedIndustry = INDUSTRIES.find(
    (ind) =>
      q.includes(ind.title.toLowerCase()) ||
      q.includes(ind.slug.replace(/-/g, " "))
  );
  if (matchedIndustry) {
    return (
      `**${matchedIndustry.title}** (/industries/${matchedIndustry.slug}):\n` +
      `${matchedIndustry.heroDescription}\n\n` +
      `• **Software Solutions**: ${matchedIndustry.softwareSolutions.slice(0, 3).map((s) => s.title).join(", ")}\n` +
      `• **Core Stack**: ${matchedIndustry.technologies.slice(0, 5).join(", ")}\n\n` +
      `Would you like to explore our shipped projects or discuss a custom build for ${matchedIndustry.title}?`
    );
  }

  // 8. Offices & Contact
  if (asksContact) {
    return (
      `You can reach ${SITE_NAME} at:\n` +
      `${formatContactSection()}\n\n` +
      `You can also attach a project brief here using the paperclip icon or visit **/contact**.`
    );
  }

  // 9. Timelines & Process
  if (asksTimeline || /\b(process|how do you start|how you work|methodology|discovery)\b/.test(q)) {
    return (
      `${formatTimelinesSection()}\n\n` +
      `We begin every project with a Discovery phase to align on your objectives, architecture, and implementation plan. Would you like to share your target launch window?`
    );
  }

  // 10. Cloud Migration & Core Services (General + Specific) vs Specific Technology
  if (/\b(cloud migration|aws migration|azure migration|modernize|legacy|refactor|digital transformation)\b/.test(q)) {
    return (
      `Yes, we provide complete **Digital Transformation** (/services/digital-transformation), including refactoring legacy codebases, migrating to modern cloud architectures (AWS & Azure), API/microservices integration, and redesigning outdated interfaces.\n\n` +
      `Would you like to discuss modernizing an existing platform or migrating to the cloud?`
    );
  }

  for (const cat of TECHNOLOGY_DATA) {
    const matchedTech = cat.technologies.find(
      (t) =>
        q.includes(t.name.toLowerCase()) ||
        (t.id.length >= 3 && tokens.includes(t.id.toLowerCase()))
    );
    if (matchedTech && !asksTech) {
      return (
        `**${matchedTech.name}** (${matchedTech.category} • ${cat.title}):\n` +
        `${matchedTech.description}\n\n` +
        `Explore our full stack at **/technology** or tell us about your project requirements.`
      );
    }
  }

  // 11. Core Services (General + Specific)
  if (
    /\b(service|services|servies|what do you do|capabilities)\b/.test(q) ||
    tokens.includes("service") ||
    tokens.includes("capability")
  ) {
    return (
      `${SITE_NAME} provides end-to-end software engineering services (/services):\n` +
      SERVICES_DATA.map((s) => `• **${s.title}** — ${s.description}`).join("\n") +
      `\n• **AI & ML Solutions** — Generative AI, AI Agents, Custom LLMs, Chatbots, Computer Vision, and MLOps (/ai-services)\n` +
      `• **Digital Transformation** — Legacy modernization, AWS/Azure cloud migration, and enterprise architecture (/services/digital-transformation)\n\n` +
      `Which service would you like to discuss for your project?`
    );
  }

  if (/\b(mobile|ios|android|flutter|react native|mobile app)\b/.test(q)) {
    const mobile = SERVICES_DATA.find((s) => s.id === "mobile-app-development");
    return (
      `**${mobile?.title}** (/services/${mobile?.slug}):\n${mobile?.description}\n\n` +
      `• ${mobile?.features.join("\n• ")}\n\nWould you like to discuss your mobile app requirements or target timeline?`
    );
  }

  if (/\b(web|website|saas|next\.?js|portal|ecommerce|shopify|wordpress|laravel)\b/.test(q)) {
    const web = SERVICES_DATA.find((s) => s.id === "web-development");
    return (
      `**${web?.title}** (/services/${web?.slug}):\n${web?.description}\n\n` +
      `• ${web?.features.join("\n• ")}\n\nWhat kind of website or web platform are you planning to build?`
    );
  }

  if (/\b(design|ui|ux|figma|prototype|product design)\b/.test(q)) {
    const design = SERVICES_DATA.find((s) => s.id === "product-design");
    return (
      `**${design?.title}** (/services/${design?.slug}):\n${design?.description}\n\n` +
      `• ${design?.features.join("\n• ")}\n\nAre you designing a new product or refreshing an existing UI?`
    );
  }

  if (/\b(qa|testing|quality|cypress|playwright|audit|automation testing)\b/.test(q)) {
    const qa = SERVICES_DATA.find((s) => s.id === "quality-assurance");
    return (
      `**${qa?.title}** (/services/${qa?.slug}):\n${qa?.description}\n\n` +
      `• ${qa?.features.join("\n• ")}\n\nWould you like to schedule a QA audit or test automation setup?`
    );
  }

  // 12. General Tech Stack
  if (asksTech) {
    return (
      `${SITE_NAME} works across modern enterprise technology stacks (/technology):\n` +
      `${formatTechnologiesSection()}\n\n` +
      `Which technology stack are you considering for your product?`
    );
  }

  // 13. Engagement Models & Pricing
  if (asksEngagement) {
    return (
      `We offer flexible **Engagement Models** (/engagement-models) tailored to your project (exact pricing depends on project scope, timeline, and team size):\n` +
      `${formatEngagementModelsSection()}\n\n` +
      `For a tailored quote, share your project scope here or email **${CONTACT_INFO.email}**.`
    );
  }

  // 14. General Industries & Portfolio
  if (asksIndustries) {
    return (
      `${SITE_NAME} builds tailored digital platforms across key industries (/industries):\n` +
      `${formatIndustriesSection()}\n\n` +
      `Which industry are you building for?`
    );
  }

  if (asksProjects) {
    return (
      `We have delivered **540+ successful projects** for **245+ trusted clients** globally. Featured case studies (/case-studies) include:\n` +
      `${formatPortfolioSection(6)}\n\n` +
      `Let me know if you'd like details on any specific project or domain!`
    );
  }

  // 15. Security / Support / Startups & Enterprises
  if (/\b(security|soc|iso|gdpr|compliance|support|maintenance|sla)\b/.test(q)) {
    return (
      `We are **ISO 9001:2015** certified and follow SOC-2, ISO 27001, and GDPR alignment practices, along with post-launch maintenance, 24/7 SLAs, CI/CD management, and DevOps support.\n\n` +
      `For existing customer support, please email **${CONTACT_INFO.supportEmail}** or **${CONTACT_INFO.email}**.`
    );
  }

  if (/\b(startup|startups|enterprise|enterprises|sme|smes)\b/.test(q)) {
    return (
      `Yes! We partner with both ambitious startups looking to build scalable MVPs and established global enterprises seeking custom platforms, AI solutions, or legacy system modernization.\n\n` +
      `Would you like to share what you're looking to build?`
    );
  }

  // 16. Unified Knowledge Index Retrieval across ALL website data (with stem + typo matching)
  let bestChunk: { score: number; matchedTokens: number; chunk: KnowledgeChunk } | null = null;
  for (const chunk of KNOWLEDGE_CHUNKS) {
    const bodyTokens = tokenize(chunk.body);
    let score = 0;
    let matchedTokens = 0;
    let exactLongKeywordHit = false;

    for (const qt of tokens) {
      if (tokenMatchesTarget(qt, chunk.keywords)) {
        score += 3;
        matchedTokens += 1;
        if (qt.length >= 6 && chunk.keywords.includes(qt)) {
          exactLongKeywordHit = true;
        }
      } else if (tokenMatchesTarget(qt, bodyTokens)) {
        score += 1;
        matchedTokens += 1;
      }
    }

    const passesThreshold =
      score >= 4 || matchedTokens >= 2 || (score >= 3 && exactLongKeywordHit);
    if (passesThreshold && (!bestChunk || score > bestChunk.score)) {
      bestChunk = { score, matchedTokens, chunk };
    }
  }

  if (bestChunk) {
    return bestChunk.chunk.answer;
  }

  // 17. Verified fallback for out-of-scope questions
  return (
    `I don't have a verified answer for that specific question right now, though I can help with ${SITE_NAME}'s services, AI solutions, company experience, open jobs, case studies, industries, tech stack, or contact details.\n\n` +
    `You can also share your enquiry here (or attach a document via the paperclip icon) or email **${CONTACT_INFO.email}**.`
  );
}
