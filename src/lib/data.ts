export const site = {
  name: "Franco Gabriel Oliveros",
  initials: "FO",
  role: "Backend & AI Engineer Intern",
  claim:
    "Software Engineer building full-stack applications with high-concurrency backends and AI automation pipelines.",
  proof:
    "Proven with Draw Collab — a Socket.IO canvas syncing 50+ simultaneous users at sub-200ms latency, with zero state loss on join. I'm now extending that foundation into backend AI engineering and LLM integration.",
  pitch:
    "If you're a technical founder building a live, multi-user AI product who needs someone who won't let concurrency break under real traffic, I'd welcome the chance to connect.",
  email: "francogabrieloliveros@gmail.com",
  linkedin: "https://linkedin.com/in/franco-gabriel-p-oliveros",
  github: "https://github.com/francogabrieloliveros",
  resumeHref:
    "https://docs.google.com/document/d/1G2GXFNm6qHIa0vHiGjSDWS9Tx-2MzIKfzlE7qChG1xI/edit?usp=sharing",
  location: "Laguna, Philippines",
};

export const nav = [
  { label: "Home", href: "#hero" },
  { label: "Qualifications", href: "#qualifications" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#proof-of-work" },
  { label: "About", href: "#about" },
] as const;

export type Project = {
  slug: string;
  title: string;
  blurb: string;
  desc: string;
  tags: string[];
  github: string;
  website?: string;
  metrics?: { label: string; value: string }[];
  note?: string;
  image?: string;
};

export const leadProject: Project = {
  slug: "draw-collab",
  title: "Draw Collab/ Artemis",
  blurb: "Real-time collaborative canvas, synced across every open tab.",
  desc: "A collaborative drawing app where every stroke is broadcast to the room the instant it's made. Built the Socket.IO event layer to reconcile concurrent drawing actions from many clients at once without dropping or reordering strokes, and to replay full canvas state to anyone joining mid-session.",
  tags: [
    "NestJS",
    "Next.js",
    "Redis",
    "Socket.IO",
    "Drizzle",
    "PostgreSQL",
    "TypeScript",
    "Tailwind CSS",
  ],
  github:
    "https://github.com/francogabrieloliveros/collaborative-drawing-app-client.git",
  website: "https://collaborative-drawing-app-client.vercel.app/",
  metrics: [
    { label: "Concurrent users", value: "50+" },
    { label: "Sync latency", value: "<200ms" },
    { label: "State loss on join", value: "Zero" },
  ],
  image: "/draw.png",
};

export const secondaryProjects: Project[] = [
  {
    slug: "farm-to-table",
    title: "Farm-to-table",
    blurb:
      "A digital marketplace built for the Philippine Department of Agriculture.",
    desc: "A premium, enterprise-grade digital marketplace developed for the Department of Agriculture (DA). Bridges the gap between local Filipino agricultural producers and citizens with an elegant, transparent, and direct platform for farm-fresh commerce.",
    tags: [
      "TypeScript",
      "ExpressJS",
      "React",
      "Tailwind CSS",
      "Vite",
      "Docker",
    ],
    github: "https://github.com/francogabrieloliveros/farm-to-table.git",
    website: "https://farm-to-table-omega.vercel.app/",
    image: "/farmtotable.png",
  },
  {
    slug: "project-mfs",
    title: "Project MFS",
    blurb: "Next-word prediction with N-gram, FFNN, and RNN",
    desc: "Implementing next-word prediction and sentence completion from a prompt through N-gram, Feed Forward Neural Networks, and Recurrent Neural Networks with raw NumPy.",
    tags: ["Python", "NumPy", "ML"],
    github: "https://github.com/francogabrieloliveros/project-mfs",
    image: "/mfs.png",
  },
  {
    slug: "palayok",
    title: "Palayok",
    blurb: "Connecting UP Los Baños residents to share surplus food.",
    desc: "A community-driven mobile app that connects UP Los Baños residents to share surplus food and ingredients — reducing waste, one pantry at a time.",
    tags: ["Dart", "Flutter", "Firebase", "GitHub Actions"],
    github: "https://github.com/francogabrieloliveros/palayok.git",
    website:
      "https://drive.google.com/file/d/1vRMZ6n-WfOYVfO38s8PwoGG8_dqV3tdp/view?usp=sharing",
    image: "/palayok.png",
  },
  {
    slug: "hugot-hanay",
    title: "Hugot Hanay",
    blurb: "A cryptic word game that treats Filipino as a language of its own.",
    desc: "Inspired by Minute Cryptic, Hugot Hanay tests Filipino knowledge by blending wit, wordplay, and linguistic creativity to highlight that Filipino is not an inferior language.",
    tags: ["JavaScript", "React", "Tailwind CSS", "Vite"],
    github: "https://github.com/francogabrieloliveros/hugot-hanay.git",
    website: "https://hugot-hanay.vercel.app/",
    image: "/hugot.png",
  },
  {
    slug: "aerio-katharos",
    title: "Aerio Katharos",
    blurb: "Simplex optimization for the cheapest path to a pollution target.",
    desc: "Approximates the smallest cost to meet the pollutant reduction goals of the City of Greenvale. By selecting different mitigation projects, a simplex minimization model returns the optimum cost.",
    tags: ["JavaScript", "React", "Tailwind CSS", "Vite"],
    github:
      "https://github.com/francogabrieloliveros/greenvale-pollutant-reduction-project",
    website: "https://greenvale-pollutant-reduction-proje.vercel.app/",
    image: "/aerio.png",
  },
  {
    slug: "chef-bot",
    title: "Chef Bot",
    blurb: "LLM-powered recipe suggestions from whatever's left in the fridge.",
    desc: "Can't think of a dish to cook? Ask Chef Bot. Powered by the Mistral AI API, it recommends recipes based on the ingredients a user has on hand.",
    tags: ["JavaScript", "React", "Mistral AI", "Vite"],
    github: "https://github.com/francogabrieloliveros/chef_bot.git",
    website: "https://chef-bot-three.vercel.app/",
    image: "/chef.png",
  },
  {
    slug: "gloflex",
    title: "GLOFLEX",
    blurb: "A wearable that turns sign gestures into speech.",
    desc: "An assistive technology device designed to bridge communication barriers between deaf or mute individuals and the wider community, converting predefined sign language gestures into audible speech.",
    tags: ["Arduino", "C"],
    github: "https://github.com/francogabrieloliveros/gloflex.git",
    image: "/gloflex.png",
  },
  {
    slug: "hospital-logbook",
    title: "Hospital Logbook",
    blurb:
      "A desktop system for managing hospital staff, patients, and lab records.",
    desc: "Manages hospital operations with an intuitive UI to record staff, patients, lab exams, and lab requests, while automatically logging every action. Includes a dashboard summarizing all data held by the system.",
    tags: ["Java", "JavaFX", "CSS"],
    github: "https://github.com/francogabrieloliveros/CMSC22_FINAL_PROJECT.git",
    image: "/hospital.png",
  },
  {
    slug: "weather-program",
    title: "Weather Program",
    blurb: "Live weather lookup with a forecast for the next few hours.",
    desc: "Look up the weather anywhere in the world. Typing a city name returns temperature, humidity, an intuitive background, and a short-term forecast.",
    tags: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/francogabrieloliveros/weather_program.git",
    website: "https://weather-program-steel.vercel.app/",
    image: "/weather.png",
  },
];

export const skillGroups: { label: string; note?: string; items: string[] }[] =
  [
    {
      label: "Backend",
      items: [
        "NestJS",
        "Node.js",
        "Express.js",
        "Socket.IO",
        "Redis",
        "MongoDB",
        "PostgreSQL",
        "MySQL",
        "Firebase",
      ],
    },
    {
      label: "AI",
      items: [
        "RAG",
        "MCP",
        "Vector Databases",
        "LangChain/ LangGraph",
        "Vercel AI SDK",
        "n8n",
        "Hermes Agent",
        "Claude Code",
      ],
    },
    {
      label: "Frontend",
      items: ["Next.js", "React", "Flutter", "Tailwind CSS"],
    },
    {
      label: "Tools",
      items: ["Git / GitHub", "Docker", "GitHub Actions", "Linux"],
    },
  ];

export const languages = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Dart",
  "C",
  "Java",
  "R",
];

export type QualificationItem = {
  organization: string;
  location?: string;
  period: string;
  detail?: string;
  points?: string[];
  tags?: string[];
};

export const qualification: QualificationItem[] = [
  {
    organization: "FlyRank AI",
    detail: "Backend AI Engineering Intern",
    period: "July 2026 — August 2026",
    points: [
      "Built a job matching workflow using n8n and NVIDIA Nemotron-3 Super that routinely fetches jobs, evaluates listing requirements against personal technical skills, and appends promising matches to Google Sheets.",
      "Automated end-to-end API validation by engineering an autonomous agent with the Vercel AI SDK that executes multi-step tool calling to test endpoints, simulate edge cases, detect runtime errors, and write execution summaries.",
      "Engineered an automated image classification API that achieved 70% accuracy by utilizing cosine similarity on embedded vectors generated through Nex-N2.5 Pro vision and NVIDIA Llama-Nemotron embeddings.",
    ],
    tags: [
      "Next.js",
      "PostgreSQL",
      "n8n",
      "MCP",
      "Vercel AI SDK",
      "Embeddings",
      "Claude Code",
    ],
  },
  {
    organization: "University of the Philippines Los Baños",
    location: "Laguna, Philippines",
    period: "2024 — Present",
    detail: "BS Computer Science",
    tags: [
      "JavaScript",
      "TypeScript",
      "Dart",
      "Python",
      "C",
      "Java",
      "R",
      "React",
      "Flutter",
      "ExpressJS",
      "MySQL",
    ],
  },
  {
    organization: "Calamba City Science Integrated School",
    location: "Laguna, Philippines",
    period: "2022 — 2024",
    tags: ["C", "Arduino"],
  },
];

export const capabilities = [
  {
    title: "Multi-user systems",
    desc: "Event-driven backends that keep shared state consistent as concurrent clients join, act, and leave; the Socket.IO layer behind Draw Collab.",
  },
  {
    title: "AI Integration",
    desc: "LLM-backed features, from simple API integrations like Chef Bot to the RAG and MCP-driven systems.",
  },
  {
    title: "Full-stack",
    desc: "React/Flutter interfaces, Express/Node APIs, and the CI/CD to ship them (GitHub Actions, Docker).",
  },
];
