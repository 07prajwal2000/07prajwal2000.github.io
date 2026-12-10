// Single source of truth for portfolio content. Every page variant reads from here.

export const person = {
  first: "Prajwal",
  last: "Aradhya",
  title: "Backend & fullstack engineer",
  site: "https://07prajwal2000.github.io",
  description: "Backend and fullstack engineer. Distributed systems, event streaming, and Fluxify, a visual REST API platform.",
};

export const links = {
  github: "https://github.com/07prajwal2000",
  npm: "https://www.npmjs.com/~07prajwal2000",
  fluxifyRepo: "https://github.com/fluxify-rest/Fluxify",
  fluxifySite: "https://fluxify.rest",
};

export const companies = [
  { name: "SRS Associates", role: "Software Engineer · Freelance contract", span: "2024 → now" },
  { name: "Information Services Group", role: "Software Engineer", span: "2022 → 2024" },
  { name: "Gritbyte Labs", role: "Intern", span: "2022" },
];

export type Skill = { name: string; desc: string };
export type SkillGroup = { id: string; label: string; color: string; items: Skill[] };

// color = hex so both CSS and WebGL can use it
export const skillGroups: SkillGroup[] = [
  { id: "lang", label: "runtime", color: "#ffb547", items: [
    { name: "TypeScript", desc: "My first language. Fluxify's compiler, workers and UI are all TS." },
    { name: "C#", desc: ".NET services and single-binary CLIs (todo-cli)." },
    { name: "Go", desc: "Daemons that ship as one binary: memory, trackd." },
    { name: "Bun", desc: "Fluxify's HTTP layer: Bun.serve plus a custom trie router." },
    { name: "Python", desc: "Data and AI glue." },
  ]},
  { id: "msg", label: "messaging", color: "#5ef0c0", items: [
    { name: "Kafka", desc: "Market-signal ingestion and orchestration layers." },
    { name: "NATS JetStream", desc: "Fluxify's compile events, plus per-environment KV artifact buckets." },
    { name: "RabbitMQ / SQS", desc: "Covered by streamer, the multi-broker desktop GUI I built." },
    { name: "AWS SNS · EventBridge", desc: "Event-driven notification pipelines." },
  ]},
  { id: "data", label: "storage", color: "#7aa7ff", items: [
    { name: "PostgreSQL", desc: "JSONB, materialised views, pgvector." },
    { name: "ClickHouse", desc: "Realtime P/L and market analytics." },
    { name: "Redis / Valkey", desc: "Pub/sub, per-user keyspaces, bloom filters, distributed semaphores." },
    { name: "BigQuery · Spark", desc: "Batch analytics at scale." },
  ]},
  { id: "infra", label: "infra", color: "#c9a7ff", items: [
    { name: "Kubernetes", desc: "Self-hosted bare-metal clusters." },
    { name: "Docker", desc: "Every service, every environment." },
    { name: "AWS", desc: "S3, SES, SNS, EventBridge, and more." },
    { name: "CI/CD", desc: "Pipelines that ship on every merge." },
  ]},
  { id: "ai", label: "agents", color: "#ff7ab6", items: [
    { name: "MCP", desc: "MCP servers embedded in Fluxify, streamer and memory." },
    { name: "LangGraph", desc: "Multi-step agent workflows." },
    { name: "AI SDK · RAG", desc: "AI stock-news agent on pgvector." },
    { name: "Claude Code", desc: "Daily driver for agentic development." },
  ]},
  { id: "web", label: "edge", color: "#f2f27a", items: [
    { name: "React", desc: "Dashboards, editors, consoles." },
    { name: "GraphQL", desc: "Realtime dashboard APIs." },
    { name: "REST / HTTP", desc: "I build the thing that builds REST APIs." },
  ]},
];

export type Project = { name: string; lang: string; desc: string; url: string; uses: string[]; weight: number };

export const fluxify = {
  name: "Fluxify",
  tagline: "APIs drawn as graphs",
  desc: "An open-source backend platform. Draw a REST endpoint as a graph, and a custom DAG compiler turns it into one optimized JS function. That function goes out over NATS KV to Bun workers, which route requests through a hand-written trie. An AI agent can build the same graphs from a prompt or an MCP client.",
  stats: [
    { value: 290, suffix: "k", label: "lines of TS" },
    { value: 37, suffix: "%", label: "of it tests" },
    { value: 1940, suffix: "", label: "commits" },
  ],
  stack: ["Bun", "TypeScript", "PostgreSQL", "Valkey", "NATS", "TanStack Start", "xyflow"],
  // floors, bottom to top: the architecture shown in the exploded view
  layers: [
    { name: "Bun.serve workers", desc: "Hot-swap compiled artifacts and route requests through a custom trie." },
    { name: "NATS KV · per-env buckets", desc: "Compiled routes are published per environment: dev and prod." },
    { name: "DAG compiler (worker thread)", desc: "Parses the graph and assembles block snippets into one JS function." },
    { name: "Admin server + AI agent", desc: "Visual editor, MCP and chat agent that build APIs from prompts." },
  ],
  uses: ["Bun", "TypeScript", "PostgreSQL", "Redis / Valkey", "NATS JetStream", "React", "MCP", "Docker"],
};

export const projects: Project[] = [
  { name: "memory", lang: "Go", desc: "Local long-term memory for AI agents: CLI, MCP server and dashboard in one binary.", url: "https://github.com/07prajwal2000/memory", uses: ["Go", "MCP"], weight: 0.55 },
  { name: "streamer", lang: "TypeScript", desc: "Desktop GUI for Kafka, Redpanda, NATS, RabbitMQ and SQS, with an embedded MCP server.", url: "https://github.com/07prajwal2000/streamer", uses: ["TypeScript", "Kafka", "NATS JetStream", "RabbitMQ / SQS", "MCP", "React"], weight: 0.7 },
  { name: "trackd", lang: "Go", desc: "Local-first workspace for issues, notes, files and coding-agent handoffs.", url: "https://github.com/07prajwal2000/trackd", uses: ["Go", "React", "MCP"], weight: 0.5 },
  { name: "dsemaphore", lang: "TypeScript", desc: "Distributed counting semaphore for Node, like SemaphoreSlim. Works with Redis and Valkey.", url: "https://github.com/07prajwal2000/dsemaphore", uses: ["TypeScript", "Redis / Valkey"], weight: 0.35 },
  { name: "ViewMD", lang: "TypeScript", desc: "Fast, bloat-free client-side Markdown viewer and editor.", url: "https://github.com/07prajwal2000/ViewMD", uses: ["TypeScript", "React"], weight: 0.35 },
  { name: "todo-cli", lang: "C#", desc: "Single-binary todo CLI backed by a Google Sheet, with JSON output for agents.", url: "https://github.com/07prajwal2000/todo-cli", uses: ["C#"], weight: 0.3 },
  { name: "terrain-editor", lang: "JavaScript", desc: "Open-world browser driving game in Three.js and Rapier, with a procedural city editor.", url: "https://github.com/07prajwal2000/terrain-editor", uses: ["TypeScript"], weight: 0.45 },
];
