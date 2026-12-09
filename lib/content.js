// Everything the site says, in one place, so the components stay presentational.

export const asset = (path) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export const links = {
  email: "mailto:khandelwalv971@gmail.com",
  emailText: "khandelwalv971@gmail.com",
  github: "https://github.com/humorouswarrior",
  linkedin: "https://www.linkedin.com/in/humorouswarrior/",
};

// Set this to the live URL once the Cred Support Agent demo is hosted; the button
// appears only when it is set.
export const CRED_DEMO_URL = "https://130-210-42-157.sslip.io/";
// The other hosted demos (free cloud model; run locally they use your own llama.cpp server)
export const DEMO_URLS = {
  docchat: "https://docchat.130-210-42-157.sslip.io/",
  codeguide: "https://codeguide.130-210-42-157.sslip.io/",
  tools: "https://tools.130-210-42-157.sslip.io/",
};

export const hero = {
  tagline: "Software Engineer · Routing/IP at Ciena",
  rotate: ["I work on routing solutions.", "I build AI that shows its sources.", "I run LLMs on my own GPU."],
  intro:
    "By day I write Python and Go code infrastructure that manages router configuration, state and security over gNMI, gNSI and OpenConfig: software that has to be right the first time, because a bad change can take a network down. Outside work I bring the same discipline to AI, building tools that run on my own hardware and check every answer against its source before anyone sees it.",
};

export const focus = [
  {
    icon: "network",
    title: "Network management",
    text: "Router configuration and live operational state, managed through gNMI, gNOI and OpenConfig YANG models.",
  },
  {
    icon: "shield",
    title: "Security workflows",
    text: "I own the security side of our automation, gNSI and TACACS+: how routers authenticate and authorise every person and service that touches them.",
  },
  {
    icon: "spark",
    title: "AI you can verify",
    text: "Agents and retrieval systems that cite, check and refuse to guess, running on a 12 GB consumer GPU or open models in the cloud.",
  },
  {
    icon: "server",
    title: "Backend and delivery",
    text: "FastAPI services with Redis/RQ job queues, shipped in Docker, with CI/CD and monitoring on Azure DevOps, Jenkins and Grafana.",
  },
];

export const experience = [
  {
    company: "Ciena",
    role: "Routing/IP Software Engineer - 1B",
    when: "Jan 2024 – present",
    story:
      "I joined as an intern in January 2024, became an engineer that July and was promoted to Engineer 1B in 2026. Along the way I have worked on three routing programmes: Waverouter, Redwood and DCOM, the platform Ciena builds for Google.",
    points: [
      "Build the Python and Go code infrastructure that manages DCOM routers' configuration and operational state over gNMI, gNOI and OpenConfig, and automate its integration tests.",
      "Own the security side of our automation: gNSI and TACACS+ authentication and authorisation, end to end.",
      "Created Monitor Essentials, a tool for device monitoring and crash and syslog analysis.",
      "Designed job-scheduling services on FastAPI, Gunicorn and Redis/RQ that run the team's automation, shipped as Docker containers.",
      "Keep delivery moving with CI/CD and monitoring on Azure DevOps (DCOM), Jenkins and Grafana (Waverouter).",
    ],
    tags: ["Python", "Go", "gNMI", "gNSI", "OpenConfig", "TACACS+", "Integration automation", "Syslog analysis", "FastAPI", "Redis/RQ", "Docker"],
  },
  {
    company: "Essentia Softserv",
    role: "Software Developer Intern",
    when: "May – Jul 2023",
    story:
      "Built and shipped a document archive management system for Sarai, a programme of the Centre for the Study of Developing Societies (CSDS) in Delhi, running on its own subdomain.",
    points: [],
    tags: ["Web development"],
  },
];

export const featured = [
  {
    name: "llm-mcp",
    kicker: "MCP server for self-hosted LLM tools",
    media: "/img/llm-mcp.gif",
    alt: "A client calling llm-mcp: a code search, a code question answered with verified citations, and SQL that is compiled, run and cross-checked",
    problem:
      "Every local AI tool I built had its own command line, and assistants like Claude Code couldn't use any of them.",
    built:
      "One Model Context Protocol server that exposes all of them as 16 tools, with what a shared service needs: per-user API keys, rate limits, TLS, an audit log and durable background jobs.",
    results: [
      "Security modelled on gNSI: mutual TLS with live certificate rotation, a deny-by-default policy and a hash-chained audit log",
      "Rate limits shared across instances through Redis; Python standard library only",
    ],
    stack: ["Python", "MCP", "SQLite", "Docker", "llama.cpp"],
    source: "https://github.com/humorouswarrior/llm-mcp",
    demo: "tools",
  },
  {
    name: "Cred Support Agent",
    kicker: "Multi-agent support assistant",
    media: "/img/cred-support-agent.png",
    alt: "The Cred Support Agent demo: a loan status answer with citations, an escalation flag and the review verdict",
    problem:
      "A support bot for a lending team has to be right, stay on policy and never leak customer data.",
    built:
      "Three CrewAI agents split the work (find the policy, look up the application, write the reply). Guardrails mask PII and block prompt injection, and an independent Autogen review team approves every draft before it goes out.",
    results: [
      "Citations from a ChromaDB knowledge base, escalation scoring and conversation memory",
      "Runs on open models via Groq, with an automatic fallback when the model is slow",
    ],
    stack: ["Python", "CrewAI", "Autogen", "ChromaDB", "FastAPI"],
    source: "https://github.com/humorouswarrior/Cred-Support-Agent",
    demo: "cred",
  },
  {
    name: "doc-chat",
    kicker: "Document Q&A with verified citations",
    media: "/img/doc-chat.gif",
    alt: "docchat: add a PDF, ask a question, get an answer verified against the text, and see the quote highlighted on the page",
    problem: "Language models invent quotes, and in documents that matter you can't tell which ones.",
    built:
      "doc-chat matches every citation against the document before showing it, and one click highlights the quote on the real page. It reads PDFs (scanned ones too, via OCR), Word and HTML.",
    results: [
      "Reads scanned PDFs through OCR, and very large documents through keyword search",
      "Runs on a local GPU or a cloud model, your choice per question",
      "No made-up answers from the default model across an 80-question evaluation with trick questions",
    ],
    stack: ["Python", "llama.cpp", "BM25", "Tesseract OCR"],
    source: "https://github.com/humorouswarrior/doc-chat",
    demo: "docchat",
  },
];

export const more = [
  {
    name: "llamacpp-setup",
    text: "A 35B mixture-of-experts model on a 12 GB consumer GPU at about 50 tokens/s, serving Claude Code and OpenAI-compatible apps.",
    href: "https://github.com/humorouswarrior/llamacpp-setup",
  },
  {
    name: "codebase-guide",
    text: "Explains any repository: a dependency map, onboarding docs and Q&A whose file:line citations are checked.",
    href: "https://github.com/humorouswarrior/codebase-guide",
    demo: "codeguide",
  },
  {
    name: "query-builder",
    text: "Plain English to SQL or regex. Every query is run and cross-checked by a second one: 74 of 75 right, none confidently wrong.",
    href: "https://github.com/humorouswarrior/query-builder",
    demo: "tools",
  },
  {
    name: "commit-writer",
    text: "Writes Conventional Commit messages for staged changes and flags breaking API changes from signature diffs.",
    href: "https://github.com/humorouswarrior/commit-writer",
    demo: "tools",
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "Go", "C/C++", "SQL", "Java", "JavaScript"] },
  { group: "Networking", items: ["gNMI", "gNOI", "gNSI", "OpenConfig / YANG", "TACACS+", "IP routing", "TCP/IP"] },
  { group: "Platforms", items: ["Linux", "Docker", "Git", "Jenkins", "Azure DevOps", "Grafana", "FastAPI"] },
  { group: "Data", items: ["Redis", "PostgreSQL", "MongoDB", "MySQL", "SQLite", "ChromaDB"] },
  { group: "AI", items: ["LLM agents", "MCP", "RAG", "CrewAI", "Autogen", "llama.cpp"] },
];

export const education = [
  {
    title: "B.Tech, Computer Science and Engineering",
    where: "Amity University, Noida · 2020–2024",
    note: "CGPA 8.80 · Scholarship holder",
  },
  {
    title: "Certification in Agentic Systems and Design",
    where: "iHUB DivyaSampark, IIT Roorkee × Masai School · 2026",
    note: "Score 8.52 / 10",
  },
  {
    title: "SSL/TLS Essentials: Theory and Implementation",
    where: "In progress",
    note: "",
  },
];
