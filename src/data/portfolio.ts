export type ProjectCategory = 'web' | 'ai-fullstack' | 'systems';

export type SketchKey =
  | 'qseats'
  | 'conan'
  | 'minigpu'
  | 'burner'
  | 'memoire'
  | 'supermail'
  | 'latency'
  | 'drawing';

export interface Project {
  id: string;
  fig: string;
  title: string;
  subtitle: string;
  sketch: SketchKey;
  category: ProjectCategory;
  categoryLabel: string;
  year: string;
  statusNote: string;
  summary: string;
  details: string[];
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  featured?: boolean;
}

export interface ArchiveRepo {
  name: string;
  description: string;
  language: string;
  year: string;
  repoUrl: string;
  liveUrl?: string;
}

export interface SkillGroup {
  index: string;
  title: string;
  items: string[];
}

export const PROFILE = {
  name: 'Adnan Omar',
  monogram: 'AO',
  handle: 'adnanadil377',
  domain: 'adnanomar.me',
  email: 'adnanadil377@gmail.com',
  githubUrl: 'https://github.com/adnanadil377',
  linkedinUrl: 'https://www.linkedin.com/in/adnan-omar-c/',
  resumeUrl: 'https://drive.google.com/file/d/18MwG7Wp02afOzs-BYd8Zm5267YFuqDQ_/view?usp=sharing',
  coffeeUrl: 'https://buymeacoffee.com/adnanoc',
  role: 'Software Engineer',
  headline: 'Building things, breaking things, calling it a feature.',
  bio: [
    'I enjoy turning rough ideas into sharp, working software — from consumer web apps like Qseats to compilers, analytics pipelines, and agentic tools.',
    'Most days I work across React, TypeScript, Next.js, and FastAPI, while digging into lower-level C++ and distributed data systems when a problem calls for it.',
  ],
  publicReposCount: '40',
  activeSpan: '2023—2026',
} as const;

export const FILTER_OPTIONS: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'web', label: 'Live & Web' },
  { id: 'ai-fullstack', label: 'AI & Full-Stack' },
  { id: 'systems', label: 'Systems & Data' },
];

export const PROJECTS: Project[] = [
  {
    id: 'qseats',
    fig: 'FIG. 01',
    title: 'Qseats',
    subtitle: 'Qatar cinema showtimes & 3D seat view',
    sketch: 'qseats',
    category: 'web',
    categoryLabel: 'Live Product',
    year: '2026',
    statusNote: 'live now',
    summary:
      'A web companion for moviegoers in Qatar to compare showtimes across cinemas, inspect interactive auditorium seat maps, and preview the view from any seat in 3D before booking on Q-Tickets.',
    details: [
      'Compares movie showtimes across major cinemas in Qatar in one fast interface.',
      'Renders interactive auditorium seat layouts so you can evaluate sightlines and spacing quickly.',
      'Includes a 3D seat-perspective preview to check your angle to the screen before paying.',
      'Built as an installable web app (Next.js + PWA manifest) designed for quick phone use.',
    ],
    stack: ['Next.js', 'TypeScript', '3D Seat View', 'Seat Maps', 'PWA'],
    liveUrl: 'https://qseats.app',
    liveLabel: 'qseats.app',
    featured: true,
  },
  {
    id: 'conan',
    fig: 'FIG. 02',
    title: 'ConAn',
    subtitle: 'Contribution analytics lakehouse for GitHub',
    sketch: 'conan',
    category: 'systems',
    categoryLabel: 'Data Engineering',
    year: '2026',
    statusNote: 'lakehouse',
    summary:
      'End-to-end analytics lakehouse for GitHub contribution activity, combining streaming ingestion, distributed batch compute, and a serving API behind a React dashboard.',
    details: [
      'Streams events through Apache Kafka into Apache Iceberg tables backed by Hadoop HDFS.',
      'Runs analytical aggregations with Apache Spark 3.5 (Python / Scala) and stores serving views in PostgreSQL.',
      'Exposes fast query endpoints with FastAPI consumed by a React 19 + TypeScript frontend.',
      'Packaged with Docker Compose and infrastructure configs for reproducible local deployment.',
    ],
    stack: ['TypeScript', 'React 19', 'FastAPI', 'Spark', 'Iceberg', 'Kafka', 'Docker'],
    repoUrl: 'https://github.com/adnanadil377/ConAn',
  },
  {
    id: 'minigpu',
    fig: 'FIG. 03',
    title: 'MiniGPU',
    subtitle: 'GPU compiler built from scratch in C++17',
    sketch: 'minigpu',
    category: 'systems',
    categoryLabel: 'Systems',
    year: '2026',
    statusNote: 'from scratch',
    summary:
      'An educational GPU compiler implementing lexing, Pratt parsing, semantic checking, three-address IR, CFG optimization, graph-coloring register allocation, and PTX emission.',
    details: [
      'Parses a custom .mgpu kernel language into a typed AST with source locations and scope validation.',
      'Lowers kernels to explicit basic-block three-address code IR for data-flow and reachability passes.',
      'Allocates virtual registers using graph coloring before emitting target PTX code.',
      'Includes CMake/Makefile builds, benchmarks, unit tests, and example kernel programs.',
    ],
    stack: ['C++17', 'Compilers', 'PTX', 'CMake', 'CFG & IR'],
    repoUrl: 'https://github.com/adnanadil377/minigpu',
  },
  {
    id: 'burner',
    fig: 'FIG. 04',
    title: 'Burner',
    subtitle: 'Short-form video subtitle studio',
    sketch: 'burner',
    category: 'ai-fullstack',
    categoryLabel: 'Full-Stack',
    year: '2026',
    statusNote: 'video pipeline',
    summary:
      'Full-stack web application for generating, customizing, and burning styled subtitles directly into vertical short-form videos for Reels, Shorts, and TikTok.',
    details: [
      'Handles direct video uploads, audio extraction, transcript processing, and hardcoded caption rendering.',
      'Provides interactive subtitle style controls in a React + TypeScript editor workspace.',
      'Backed by a FastAPI media processing service integrated with Cloudflare R2 object storage.',
      'Includes CORS and upload workflow setup plus automated tests for backend pipelines.',
    ],
    stack: ['TypeScript', 'React', 'FastAPI', 'Python', 'Cloudflare R2'],
    repoUrl: 'https://github.com/adnanadil377/Burner',
  },
  {
    id: 'memoire',
    fig: 'FIG. 05',
    title: 'Memoire',
    subtitle: 'QR-code event guest photo album',
    sketch: 'memoire',
    category: 'ai-fullstack',
    categoryLabel: 'Full-Stack',
    year: '2026',
    statusNote: 'zero-install',
    summary:
      'An event photo-collection MVP where hosts share a link or QR code and guests upload photos straight from their phone — no account, login, or app download required.',
    details: [
      'Compresses images client-side in the browser before upload to keep mobile transfers fast.',
      'Issues short-lived presigned Cloudflare R2 PUT URLs from FastAPI so binary data bypasses the API server.',
      'Enforces event state, MIME type, file size, and per-guest quotas server-side before recording metadata.',
      'Built with React 18, Vite, TypeScript, Tailwind CSS, FastAPI, and Docker Compose.',
    ],
    stack: ['React 18', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Cloudflare R2'],
    repoUrl: 'https://github.com/adnanadil377/oru-photo-album',
  },
  {
    id: 'supermail',
    fig: 'FIG. 06',
    title: 'SuperMail',
    subtitle: 'Agentic natural-language email client',
    sketch: 'supermail',
    category: 'ai-fullstack',
    categoryLabel: 'AI Agent',
    year: '2026',
    statusNote: 'multi-agent',
    summary:
      'An AI-powered email assistant powered by LangGraph that turns plain-English instructions into context-aware, properly toned drafts using relationship-matched contacts.',
    details: [
      'Replaces manual drafting forms with natural-language commands routed through a LangGraph workflow.',
      'Matches contacts from the database by relationship such as manager, colleague, or client.',
      'Adapts tone automatically between formal and casual registers based on the recipient.',
      'Structured across separate frontend, backend, and LangGraph agent server services.',
    ],
    stack: ['LangGraph', 'Python', 'React', 'JavaScript', 'AI Agents'],
    repoUrl: 'https://github.com/adnanadil377/SuperMail',
  },
  {
    id: 'latency-topology',
    fig: 'FIG. 07',
    title: 'Latency Topology Visualizer',
    subtitle: '3D globe for exchange-to-cloud network latency',
    sketch: 'latency',
    category: 'web',
    categoryLabel: '3D Web App',
    year: '2025',
    statusNote: 'live demo',
    summary:
      'Interactive 3D globe visualizing live network latency links between cryptocurrency exchange servers and cloud provider regions, refreshing automatically every 5 seconds.',
    details: [
      'Maps global exchange and cloud region nodes across an interactive WebGL globe via react-globe.gl.',
      'Refreshes latency telemetry on a 5-second cycle with instant visual link feedback.',
      'Built with Next.js App Router, React, TypeScript, and Three.js.',
      'Deployed live on Vercel with architecture documentation included in the repository.',
    ],
    stack: ['Next.js', 'TypeScript', 'Three.js', 'react-globe.gl'],
    liveUrl: 'https://latency-topology-visualizer-alpha.vercel.app',
    liveLabel: 'Live Demo',
    repoUrl: 'https://github.com/adnanadil377/Latency-Topology-Visualizer',
  },
  {
    id: 'drawing-board',
    fig: 'FIG. 08',
    title: 'Drawing Board',
    subtitle: 'Multiplayer sketching game with an AI judge',
    sketch: 'drawing',
    category: 'web',
    categoryLabel: 'Multiplayer',
    year: '2026',
    statusNote: 'live demo',
    summary:
      'Real-time multiplayer drawing and guessing game where friends join rooms, sketch a random prompt on a shared canvas, and let an AI or human judge pick each round winner.',
    details: [
      'Supports room creation and real-time collaborative rounds across desktop and mobile screens.',
      'Pairs a responsive HTML canvas sketch interface with an optional AI judge summary mode.',
      'Built with React, Tailwind CSS, and Vite on the frontend and FastAPI (Python) on the backend.',
      'Includes shareable game result views and a live frontend deployment on Vercel.',
    ],
    stack: ['React', 'Tailwind CSS', 'Vite', 'FastAPI', 'Canvas'],
    liveUrl: 'https://drawing-board-bice.vercel.app',
    liveLabel: 'Live Demo',
    repoUrl: 'https://github.com/adnanadil377/drawing-board',
  },
];

export const ARCHIVE_REPOS: ArchiveRepo[] = [
  {
    name: 'Temperature-Monitor-System',
    description: 'Dual-architecture firmware study comparing 8051 (CISC) vs. ARM7 LPC2148 (RISC) with LM35 & LCD simulation.',
    language: 'C / ASM',
    year: '2026',
    repoUrl: 'https://github.com/adnanadil377/Temperature-Monitor-System',
  },
  {
    name: 'brainly-app',
    description: 'Interactive puzzle web application built with TypeScript, React, and Vite.',
    language: 'TypeScript',
    year: '2025',
    repoUrl: 'https://github.com/adnanadil377/brainly-app',
    liveUrl: 'https://brainly-app-coral.vercel.app',
  },
  {
    name: 'anonym-chat',
    description: 'Lightweight anonymous real-time chat app with React + Vite frontend and Node.js server.',
    language: 'JavaScript',
    year: '2025',
    repoUrl: 'https://github.com/adnanadil377/anonym-chat',
    liveUrl: 'https://anonym-chat-one.vercel.app',
  },
  {
    name: 'daily-sales-tracker',
    description: 'Full-stack TypeScript application for logging and reviewing daily sales records.',
    language: 'TypeScript',
    year: '2025',
    repoUrl: 'https://github.com/adnanadil377/daily-sales-tracker',
  },
  {
    name: 'ReEngageAI',
    description: 'Full-stack web application exploring AI-assisted customer re-engagement workflows.',
    language: 'JavaScript',
    year: '2025',
    repoUrl: 'https://github.com/adnanadil377/ReEngageAI',
  },
  {
    name: 'storefront',
    description: 'Rental storefront combining a Django Python backend with a JavaScript frontend.',
    language: 'Python / JS',
    year: '2024',
    repoUrl: 'https://github.com/adnanadil377/storefront',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'Three.js'],
  },
  {
    index: '02',
    title: 'Backend & AI',
    items: ['FastAPI', 'Python', 'Node.js', 'Express', 'Django', 'LangGraph'],
  },
  {
    index: '03',
    title: 'Systems & Data',
    items: ['C++', 'PostgreSQL', 'MongoDB', 'Apache Spark', 'Iceberg', 'Kafka'],
  },
  {
    index: '04',
    title: 'Infrastructure',
    items: ['Docker', 'Cloudflare R2', 'Linux', 'Git & Actions', 'Google Cloud', 'Nginx'],
  },
];
