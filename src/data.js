export const links = {
  email: "mailto:adeoluwaadekoya4@gmail.com",
  linkedin: "https://www.linkedin.com/in/adeoluwa-adekoya-656836324",
  github: "https://github.com/adeoluwa-4",
  resume: "/Ade_Adekoya_Resume_.pdf",
};

export const heroIcons = [
  { label: "Email", icon: "/icons/gmail.svg", href: links.email },
  { label: "LinkedIn", icon: "/icons/linkedin.svg", href: links.linkedin },
  { label: "GitHub", icon: "/icons/github.svg", href: links.github },
  { label: "Resume", icon: "/icons/resume.svg", href: links.resume },
];

export const filters = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI and LLMs" },
  { id: "ml", label: "Machine learning" },
  { id: "apps", label: "Apps and games" },
];

const voicePreserveLogo =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
    <svg width="256" height="256" viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="256" height="256" rx="52" fill="#145C43"/>
      <path d="M64 168L96 88L128 152L160 88L192 168" stroke="#F4F6F3" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M70 190H186" stroke="#D8A34F" stroke-width="14" stroke-linecap="round"/>
      <circle cx="128" cy="54" r="18" fill="#D8A34F"/>
    </svg>
  `);

/**
 * Every project, in the order the Projects page shows them.
 * `featured` ones also appear on the home page. `fit` says how the image sits in its frame:
 * cover (filled, top kept), center (filled, middle kept), phone or phone-end (a tall screen,
 * showing its top or its bottom).
 */
export const projects = [
  {
    id: "world-cup",
    title: "World Cup 2026 Predictor",
    kind: "Machine learning",
    tags: ["ml"],
    description:
      "Built an end to end machine learning and simulation platform for the 2026 FIFA World Cup. The dashboard cleans historical match data, joins ranking signals, predicts expected goals, and surfaces advancement odds through Monte Carlo sampling.",
    stats: ["49,071 historical matches", "48 team tournament model", "Monte Carlo simulation"],
    tech: ["Python", "CatBoost", "Streamlit", "GitHub Actions"],
    link: "https://adeoluwa-4-wc26-predictor-streamlit-app-awcr9s.streamlit.app/",
    linkLabel: "Live Demo",
    code: "https://github.com/adeoluwa-4/wc26-predictor",
    images: [
      { src: "/work/world-cup-1.webp", alt: "World Cup predictor title odds dashboard" },
      { src: "/work/world-cup-2.webp", alt: "World Cup predictor team advancement dashboard" },
      { src: "/work/world-cup-3.webp", alt: "World Cup predictor match outcome dashboard" },
    ],
    fit: "cover",
  },
  {
    id: "schedai",
    title: "SchedAI",
    kind: "iOS app",
    tags: ["ai", "apps"],
    featured: true,
    description:
      "An AI powered planning app that converts natural language into structured daily plans, with offline parsing support and a polished cross platform experience.",
    tech: ["SwiftUI", "Offline NLP", "OpenAI API", "Vercel"],
    link: "https://apps.apple.com/us/app/schedai/id6777319679",
    linkLabel: "View in App Store",
    code: "https://github.com/adeoluwa-4/SchedAI",
    images: [{ src: "/work/schedai.webp", alt: "SchedAI planner experience" }],
    fit: "phone",
  },
  {
    id: "roster",
    title: "Roster",
    kind: "Daily NBA game",
    tags: ["apps"],
    featured: true,
    description:
      "A daily NBA guessing game where players identify the mystery athlete in 10 tries using team, height, position, draft year, nationality, and conference clues.",
    tech: ["Next.js", "TypeScript", "React", "NBA data"],
    link: "https://playdailyroster.app",
    linkLabel: "Play Roster",
    code: "https://github.com/adeoluwa-4/Roster",
    images: [{ src: "/work/roster.webp", alt: "Roster daily NBA player guessing game" }],
    fit: "center",
  },
  {
    id: "second-look",
    title: "Second Look",
    kind: "Hack K-State team project",
    tags: ["ai", "ml", "apps"],
    featured: true,
    description:
      "Helps people with memory difficulties find their belongings. A phone camera notes where items were last seen, then answers “Where are my keys?” out loud. I owned the question parsing, answer wording, and Ask screen.",
    tech: ["Python", "FastAPI", "Vision models", "React Native"],
    code: "https://github.com/adeoluwa-4/second-look",
    images: [{ src: "/work/second-look.webp", alt: "Second Look answering where the keys were last seen (demo data)" }],
    fit: "phone-end",
  },
  {
    id: "voice-preserve",
    title: "Voice Preserve",
    kind: "AI writing tool",
    tags: ["ai"],
    description:
      "Helps people improve a draft without losing their own meaning and style. Add writing samples, compare changes, check meaning, and keep a record of every edit.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Redis"],
    code: "https://github.com/adeoluwa-4/VoicePreserve",
    icon: voicePreserveLogo,
  },
  {
    id: "ai-provider-match",
    title: "AI Provider Match",
    kind: "Local RAG demo",
    tags: ["ai"],
    description:
      "An explainable home service matching demo with intent detection, local RAG search, provider ranking, safety checks, and clear recommendation cards.",
    tech: ["JavaScript", "Local RAG", "Ranking", "Evaluation"],
    link: "https://ai-provider-match.vercel.app",
    linkLabel: "Live Demo",
    code: "https://github.com/adeoluwa-4/AIProviderMatch",
  },
  {
    id: "llm-cost-autopilot",
    title: "LLM Cost Autopilot",
    kind: "Model routing",
    tags: ["ai"],
    description:
      "A model routing layer that balances task quality and cost, escalates to stronger models when needed, and adds local RAG search before requests are sent.",
    tech: ["JavaScript", "LLM routing", "RAG", "API design", "Testing"],
    code: "https://github.com/adeoluwa-4/llmcostautopilot",
  },
  {
    id: "geolgm-trainer",
    title: "GeoLGM Trainer",
    kind: "Computer vision",
    tags: ["ml"],
    description:
      "A config driven PyTorch training system for image recognition with geospatial metadata, saved checkpoints, experiment tracking, profiling, and dashboard views.",
    tech: ["Python", "PyTorch", "Computer vision", "MLOps", "Streamlit"],
    code: "https://github.com/adeoluwa-4/geolgm-trainer",
  },
  {
    id: "ai-memory-coach",
    title: "AI Memory Coach",
    kind: "Study tool",
    tags: ["ai"],
    description:
      "A local first study coach that saves lessons, finds learning patterns, schedules spaced review, tracks progress, and supports optional AI coaching.",
    tech: ["Python", "CLI", "Spaced repetition", "Local storage", "AI"],
    code: "https://github.com/adeoluwa-4/cf-ai-memory-coach",
  },
];

export const flagship = projects[0];
export const featuredProjects = projects.filter((project) => project.featured);

export const experience = [
  {
    role: "Systems Developer Intern",
    company: "Textron Aviation",
    logo: "/logos/cessna-beechcraft-textron.png",
    dates: "May 2026 to August 2026",
    details:
      "Summer role focused on systems development, cross functional engineering collaboration, and building reliable software solutions.",
  },
  {
    role: "AI Developer Intern",
    company: "JNT Company",
    logo: "/logos/jnt.svg",
    dates: "May 2025 to July 2025",
    details:
      "Built machine learning web features, worked across frontend and backend systems, and helped improve performance and deployment workflows.",
  },
  {
    role: "IT Support Representative",
    company: "Kansas State University",
    logo: "/logos/kstate.svg",
    dates: "2024 to present",
    details:
      "Resolved technical issues for students, improved troubleshooting workflows, and built a stronger foundation in systems thinking, communication, and support engineering.",
  },
];

export const skills = [
  "Python",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "React",
  "React Native",
  "SwiftUI",
  "SQL",
  "Machine Learning",
  "Deep Learning",
  "Pandas",
  "scikit learn",
  "XGBoost",
  "Streamlit",
  "TensorFlow",
  "AWS",
  "Supabase",
  "Vercel",
  "Tailwind CSS",
  "Docker",
  "Figma",
  "Git",
  "API Integration",
];
