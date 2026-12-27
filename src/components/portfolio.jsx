import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Brain,
  Check,
  Code2,
  Coffee,
  Copy,
  Database,
  Download,
  ExternalLink,
  Mail,
  Menu,
  Phone,
  PieChart,
  SearchCode,
  Send,
  Server,
  Sparkles,
  X,
} from "lucide-react";
import { FaJava, FaLinkedinIn } from "react-icons/fa6";
import {
  SiC,
  SiCss,
  SiDocker,
  SiFastapi,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiHtml5,
  SiHuggingface,
  SiJavascript,
  SiLanggraph,
  SiLeetcode,
  SiMediapipe,
  SiNumpy,
  SiOpencv,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiScikitlearn,
  SiSqlite,
  SiTensorflow,
} from "react-icons/si";
import NeuralBackground from "./neural-background.jsx";
import {
  ShinchanHoverBubble,
  ShinchanPeekingSticker,
  ShinchanSticker,
} from "./shinchan-easter-egg.jsx";

const EMAIL = "yashitagaur72@gmail.com";
const GITHUB_URL = "https://github.com/yashita72";
const LINKEDIN_URL = "https://linkedin.com/in/yashita-gaur";
const LEETCODE_URL = "https://leetcode.com/u/yashita72";

const navLinks = [
  { href: "#hero", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#tech-stack", label: "Tech Stack" },
  { href: "#connect", label: "Connect" },
];

const aboutBadges = [
  { label: "Fluent in algorithms", icon: Code2 },
  { label: "Powered by caffeine", icon: Coffee },
  { label: "Passionate about AI", icon: Brain },
];

const projectFilters = [
  "All",
  "Agentic AI",
  "Computer Vision",
  "Data & FinTech",
  "Full-Stack",
  "Algorithms",
];

const projects = [
  {
    name: "ApplyOS",
    category: "Agentic AI",
    number: "01",
    status: "AGENTIC AI",
    description:
      "Full-stack job-search platform featuring a profile vault, AI resume/cover-letter tailoring with ATS keyword matching, Gmail outreach queue, pipeline analytics, and a Chrome extension form auto-filler.",
    screenshot: "/Screenshots/applyos.png",
    stack: ["Python", "FastAPI", "Next.js", "PostgreSQL", "Gemini API"],
    githubUrl: "https://github.com/yashita72/ApplyOS",
    demoUrl: "https://apply-os-black.vercel.app/",
  },
  {
    name: "FaceVision",
    category: "Computer Vision",
    number: "02",
    status: "REAL-TIME CV",
    description:
      "Real-time face detection and recognition pipeline built with OpenCV YuNet, SFace embeddings, and MediaPipe landmark tracking for low-latency verification.",
    screenshot: "/Screenshots/facevision.png",
    stack: ["Python", "OpenCV", "YuNet / SFace", "MediaPipe"],
    githubUrl: "https://github.com/yashita72/FaceVision",
    demoUrl: "https://facevision-sr30.onrender.com/",
  },
  {
    name: "YwD Platform",
    category: "Full-Stack",
    number: "03",
    status: "PRODUCTION",
    description:
      "Full-stack peer-to-peer fashion rental marketplace featuring curated discovery, booking state management, and scalable FastAPI + PostgreSQL APIs.",
    screenshot: "/logos/ywd.png",
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Tailwind CSS"],
    githubUrl: "https://github.com/Aaradhy1607/YwD",
    demoUrl: null,
  },
  {
    name: "NIFTY Pulse",
    category: "Data & FinTech",
    number: "04",
    status: "ANALYTICS",
    description:
      "Interactive equity market intelligence dashboard with automated ingestion pipelines, technical indicators, and Plotly time-series visualizations.",
    screenshot: "/Screenshots/nifty.png",
    stack: ["Python", "Pandas", "Plotly", "Streamlit", "SQL"],
    githubUrl: null,
    demoUrl: "https://financial-intelligence-platform-8elg.onrender.com/",
  },
  {
    name: "Space Edge Design",
    category: "Full-Stack",
    number: "05",
    status: "CLIENT LIVE",
    description:
      "Architectural and interior design studio web experience with live Google Reviews integration, responsive project galleries, and technical SEO.",
    screenshot: "/Screenshots/spaceedgedesign.png",
    stack: ["Next.js", "Frontend", "SEO", "Google Reviews"],
    githubUrl: "https://github.com/yashita72/Space-Edge-Design",
    demoUrl: "https://www.spaceedgedesign.live/",
  },
  {
    name: "NeetCode 150 · DSA",
    category: "Algorithms",
    number: "06",
    status: "ALGORITHMS",
    description:
      "Structured Java data structures and algorithms solutions covering trees, graphs, dynamic programming, and sliding-window patterns with complexity notes.",
    screenshot: "/Screenshots/leetcode.png",
    stack: ["Java", "DSA", "Graphs", "Dynamic Programming"],
    githubUrl: "https://github.com/yashita72/Neetcode-150-Java-Solutions",
    demoUrl: "https://leetcode.com/u/yashita-gaur/",
    demoLabel: "LeetCode Profile",
  },
  {
    name: "Dev-Sentinels",
    category: "Agentic AI",
    number: "07",
    status: "OPEN SOURCE",
    description:
      "Open-source event-driven reviewer for GitHub PRs and local diffs using a multi-step LangGraph workflow of bug, security, and refactoring agents with repo-aware RAG context (BM25 + AST). Achieved 1.0 retrieval recall and ~130 ms average retrieval latency on synthetic eval.",
    screenshot: "/Screenshots/applyos.png",
    stack: ["Python", "FastAPI", "LangGraph", "Gemini API", "GitHub Actions", "BM25 + AST RAG"],
    githubUrl: "https://github.com/yashita72/Dev-Sentinels",
    demoUrl: "https://dev-sentinels.onrender.com/docs",
  },
];

function ProjectBackdropGraphic({ projectNumber }) {
  switch (projectNumber) {
    case "01":
      return (
        <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
          <g stroke="#ef4444" strokeWidth="1.4" fill="none" opacity="0.85">
            <path d="M96 48 H134 C144 48 144 80 156 80 H172" />
            <path d="M96 112 H134 C144 112 144 80 156 80" />
            <path d="M236 80 H264" />
          </g>
          <g fill="rgba(239,68,68,0.14)" stroke="#ef4444" strokeOpacity="0.7" strokeWidth="1.3">
            <rect x="26" y="34" width="70" height="28" rx="6" />
            <rect x="26" y="98" width="70" height="28" rx="6" />
            <rect x="156" y="64" width="80" height="32" rx="7" strokeOpacity="0.95" />
            <rect x="264" y="66" width="42" height="28" rx="6" stroke="#a1a1aa" strokeOpacity="0.65" />
          </g>
          <g fill="#f4f4f5" opacity="0.85" fontFamily="monospace" fontSize="9">
            <text x="45" y="51">AST</text>
            <text x="42" y="115">BM25</text>
            <text x="169" y="83" fill="#fca5a5">LangGraph</text>
            <text x="278" y="83">PR</text>
          </g>
          <circle cx="134" cy="48" r="2.8" fill="#ef4444" />
          <circle cx="134" cy="112" r="2.8" fill="#ef4444" />
          <circle cx="250" cy="80" r="2.8" fill="#ef4444" />
        </svg>
      );
    case "02":
      return (
        <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
          <g stroke="#ef4444" strokeOpacity="0.9" strokeWidth="2" fill="none">
            <path d="M126 36 V24 H140" />
            <path d="M194 36 V24 H180" />
            <path d="M126 124 V136 H140" />
            <path d="M194 124 V136 H180" />
          </g>
          <ellipse
            cx="160"
            cy="80"
            rx="28"
            ry="36"
            stroke="#a1a1aa"
            strokeOpacity="0.5"
            strokeDasharray="3 3"
            fill="rgba(239,68,68,0.08)"
          />
          <line x1="108" y1="74" x2="212" y2="74" stroke="#ef4444" strokeWidth="1.5" strokeOpacity="0.95" />
          <g fill="#ef4444">
            <circle cx="148" cy="68" r="2.5" />
            <circle cx="172" cy="68" r="2.5" />
            <circle cx="160" cy="82" r="2.2" fill="#f4f4f5" />
            <circle cx="150" cy="98" r="2" />
            <circle cx="160" cy="100" r="2" />
            <circle cx="170" cy="98" r="2" />
          </g>
          <path
            d="M148 68 L160 82 L172 68 M150 98 L160 100 L170 98"
            stroke="#a1a1aa"
            strokeOpacity="0.55"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      );
    case "03":
      return (
        <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
          <g fill="rgba(24,24,27,0.65)" stroke="#a1a1aa" strokeOpacity="0.45" strokeWidth="1.2">
            <rect x="26" y="22" width="80" height="96" rx="8" />
            <rect x="120" y="22" width="80" height="96" rx="8" stroke="#ef4444" strokeOpacity="0.8" />
            <rect x="214" y="22" width="80" height="96" rx="8" />
          </g>
          <g fill="#ef4444" fillOpacity="0.22">
            <rect x="34" y="30" width="64" height="52" rx="5" />
            <rect x="128" y="30" width="64" height="52" rx="5" fillOpacity="0.34" />
            <rect x="222" y="30" width="64" height="52" rx="5" />
          </g>
          <g fill="#ef4444">
            <rect x="34" y="92" width="38" height="8" rx="4" fillOpacity="0.65" />
            <rect x="128" y="92" width="46" height="8" rx="4" />
            <rect x="222" y="92" width="38" height="8" rx="4" fillOpacity="0.65" />
          </g>
          <rect x="128" y="105" width="28" height="5" rx="2.5" fill="#f4f4f5" fillOpacity="0.55" />
        </svg>
      );
    case "04":
      return (
        <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
          <g stroke="#a1a1aa" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3 4">
            <line x1="16" y1="36" x2="304" y2="36" />
            <line x1="16" y1="72" x2="304" y2="72" />
            <line x1="16" y1="108" x2="304" y2="108" />
          </g>
          <g stroke="#ef4444" strokeWidth="1.6" opacity="0.75">
            <line x1="48" y1="78" x2="48" y2="118" />
            <rect x="43" y="88" width="10" height="20" fill="#ef4444" rx="1.5" />
            <line x1="92" y1="62" x2="92" y2="104" />
            <rect x="87" y="72" width="10" height="18" fill="#18181b" rx="1.5" />
            <line x1="142" y1="54" x2="142" y2="98" />
            <rect x="137" y="64" width="10" height="22" fill="#ef4444" rx="1.5" />
            <line x1="196" y1="38" x2="196" y2="86" />
            <rect x="191" y="48" width="10" height="24" fill="#ef4444" rx="1.5" />
            <line x1="252" y1="24" x2="252" y2="68" />
            <rect x="247" y="34" width="10" height="20" fill="#f4f4f5" fillOpacity="0.85" rx="1.5" />
          </g>
          <path
            d="M18 118 L68 96 L112 104 L162 68 L214 74 L268 34 L304 26"
            fill="none"
            stroke="#ef4444"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="268" cy="34" r="3.8" fill="#f4f4f5" />
        </svg>
      );
    case "05":
      return (
        <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
          <g stroke="#a1a1aa" strokeOpacity="0.28" strokeWidth="1">
            <path d="M40 12 V148 M100 12 V148 M160 12 V148 M220 12 V148 M280 12 V148" />
            <path d="M16 40 H304 M16 80 H304 M16 120 H304" />
          </g>
          <g stroke="#ef4444" strokeOpacity="0.85" strokeWidth="1.6" fill="rgba(239,68,68,0.08)">
            <rect x="52" y="30" width="146" height="94" />
            <path d="M52 78 H124 V30 M124 78 H198 M152 78 V124" fill="none" />
            <path d="M124 54 A24 24 0 0 1 148 78" strokeDasharray="3 2" fill="none" />
          </g>
          <g fill="#ef4444" opacity="0.95">
            <path d="M242 42 l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z" />
            <path d="M262 42 l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z" />
            <path d="M282 42 l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z" />
          </g>
        </svg>
      );
    case "06":
      return (
        <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
          <g stroke="#ef4444" strokeOpacity="0.8" strokeWidth="1.5">
            <line x1="224" y1="34" x2="188" y2="72" />
            <line x1="224" y1="34" x2="260" y2="72" />
            <line x1="188" y1="72" x2="168" y2="112" />
            <line x1="188" y1="72" x2="208" y2="112" />
            <line x1="260" y1="72" x2="280" y2="112" />
          </g>
          <g fill="rgba(239,68,68,0.16)" stroke="#ef4444" strokeWidth="1.6">
            <circle cx="224" cy="34" r="9" />
            <circle cx="188" cy="72" r="8" />
            <circle cx="260" cy="72" r="8" />
            <circle cx="168" cy="112" r="7" stroke="#a1a1aa" strokeOpacity="0.75" />
            <circle cx="208" cy="112" r="7" />
            <circle cx="280" cy="112" r="7" stroke="#a1a1aa" strokeOpacity="0.75" />
          </g>
          <g fill="#e4e4e7" opacity="0.65" fontFamily="monospace" fontSize="10">
            <text x="24" y="48">while (l &lt;= r) &#123;</text>
            <text x="34" y="68" fill="#fca5a5">dp[i] = max(...)</text>
            <text x="24" y="88">  dfs(node.left)</text>
            <text x="24" y="108">&#125;</text>
          </g>
        </svg>
      );
    case "07":
    default:
      return (
        <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
          <path
            d="M238 26 L276 42 V78 C276 105 256 124 238 134 C220 124 200 105 200 78 V42 Z"
            fill="rgba(239,68,68,0.14)"
            stroke="#ef4444"
            strokeWidth="1.6"
          />
          <path
            d="M224 78 L234 88 L254 66"
            fill="none"
            stroke="#f4f4f5"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g fill="#e4e4e7" opacity="0.65" fontFamily="monospace" fontSize="9.5">
            <text x="24" y="48" fill="#fca5a5">+ PR Diff Audit</text>
            <text x="24" y="68">  AST + BM25 RAG</text>
            <text x="24" y="88">  LangGraph Agents</text>
            <text x="24" y="108" fill="#ef4444">  recall: 1.00</text>
          </g>
        </svg>
      );
  }
}

function CompactProjectCard({ project, interactive = false, onSelect, className = "" }) {
  const baseClass = `group relative flex min-h-[148px] w-[265px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl p-4 sm:min-h-[152px] sm:w-[320px] sm:p-5 text-left backdrop-blur-md ${
    interactive
      ? "cursor-pointer border border-zinc-800 bg-zinc-950/80 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.03] hover:border-red-500/60 hover:shadow-[0_0_28px_rgba(239,68,68,0.3)]"
      : "glass-card border-red-500/20"
  } ${className}`;

  const content = (
    <>
      {interactive ? (
        <>
          <div className="pointer-events-none absolute inset-0 z-0 opacity-50 transition-opacity duration-300 group-hover:opacity-75">
            <ProjectBackdropGraphic projectNumber={project.number} />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-tr from-black/90 via-black/45 to-transparent"
          />
        </>
      ) : null}

      <div className="relative z-10">
        <span className="block font-mono text-[11px] font-medium tracking-wider text-red-400">
          {project.number} · {project.category}
        </span>
        <h3 className="mt-2 font-heading text-lg font-bold text-white transition-colors group-hover:text-red-400">
          {project.name}
        </h3>
      </div>
      <p className="relative z-10 mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
        {project.description}
      </p>
    </>
  );

  if (interactive && onSelect) {
    return (
      <button type="button" onClick={() => onSelect(project)} className={baseClass}>
        {content}
      </button>
    );
  }

  return <article className={baseClass}>{content}</article>;
}

function ProjectModal({ project, onClose }) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-red-500/45 bg-[#120709]/95 p-4 shadow-[0_0_45px_rgba(239,68,68,0.28)] sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-400 transition-colors hover:border-red-500/50 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="rounded-full border border-red-500/35 bg-red-500/15 px-3 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-red-300">
                {project.number} · {project.category}
              </span>
              <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-zinc-300">
                {project.status}
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-4 font-heading text-2xl font-bold text-white"
            >
              {project.name}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-red-500/25 bg-red-950/45 px-2.5 py-1 text-xs font-medium text-red-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#ef4444] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_22px_rgba(239,68,68,0.4)] transition-all hover:-translate-y-0.5 hover:bg-red-400"
                >
                  {project.demoLabel ?? "Live Demo"}{" "}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-red-500/40 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-zinc-100 transition-all hover:-translate-y-0.5 hover:border-red-400 hover:bg-red-500/15 hover:text-red-300"
                >
                  <SiGithub className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-zinc-400">
                  <SiGithub className="h-4 w-4" aria-hidden="true" />
                  Private Repo
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function ProjectStream() {
  const shouldReduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const filterTabGroupId = useId();

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const rowLoop = [...projects, ...projects];
  const rowLoopReversed = [...[...projects].reverse(), ...[...projects].reverse()];

  return (
    <section id="projects" className="relative overflow-hidden pt-8 pb-12 md:pt-12 md:pb-16">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="relative">
          <ShinchanSticker
            src="/shinchan/projects.gif"
            alt="Shinchan peeking over Shipped Systems"
            className="pointer-events-none mx-auto mb-1 h-20 w-20 sm:h-24 sm:w-24"
          />
          <SectionHeader
            eyebrow="Selected Systems"
            title="Shipped Systems."
            subtitle="Production-focused engineering across agentic AI, LLMs & NLP, RAG, real-time computer vision, full-stack platforms, and algorithms."
          />
        </div>

        <div
          className="mb-8 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {projectFilters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`relative rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                  isActive ? "text-white" : "text-zinc-400 hover:text-red-300"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId={`project-filter-pill-${filterTabGroupId}`}
                    className="absolute inset-0 -z-10 rounded-full border border-red-500/60 bg-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.3)]"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                ) : (
                  <span className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.02]" />
                )}
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {activeFilter === "All" ? (
        <div className="relative py-8 sm:py-10">
          {/* 3 Background Decorative Criss-Cross Rows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-4 overflow-hidden select-none"
          >
            <div className="-mx-12 -rotate-6 opacity-25 blur-[1px]">
              <div className="marquee-track-right" style={{ animationDuration: "38s" }}>
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex shrink-0 gap-5 pr-5">
                    {rowLoop.map((project, idx) => (
                      <CompactProjectCard
                        key={`bg1-${dup}-${idx}-${project.name}`}
                        project={project}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="-mx-12 rotate-[5deg] opacity-30 blur-[1px]">
              <div className="marquee-track-left" style={{ animationDuration: "44s" }}>
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex shrink-0 gap-5 pr-5">
                    {rowLoopReversed.map((project, idx) => (
                      <CompactProjectCard
                        key={`bg2-${dup}-${idx}-${project.name}`}
                        project={project}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="-mx-12 -rotate-4 opacity-25 blur-[1px]">
              <div className="marquee-track-right" style={{ animationDuration: "32s" }}>
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex shrink-0 gap-5 pr-5">
                    {rowLoop.map((project, idx) => (
                      <CompactProjectCard
                        key={`bg3-${dup}-${idx}-${project.name}`}
                        project={project}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 1 Top Foreground Interactive Row */}
          <div className="relative z-20 rotate-0 py-4">
            <div
              className="marquee-track-left hover:[animation-play-state:paused]"
              style={{ animationDuration: "30s" }}
            >
              {[0, 1].map((dup) => (
                <div key={dup} className="flex shrink-0 gap-6 pr-6">
                  {rowLoop.map((project, idx) => (
                    <CompactProjectCard
                      key={`fg-${dup}-${idx}-${project.name}`}
                      project={project}
                      interactive
                      onSelect={setSelectedProject}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <motion.div
          layout
          className="mx-auto flex max-w-6xl flex-wrap justify-center gap-6 px-6 md:px-10"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.div
                key={project.name}
                layout
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
              >
                <CompactProjectCard
                  project={project}
                  interactive
                  onSelect={setSelectedProject}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}

const experiences = [
  {
    role: "AI/ML Research Intern",
    organization: "Bharat Electronics Limited (BEL — Central Research Lab)",
    period: "2026",
    logo: "/logos/bel.png",
    lightBadge: true,
    summary:
      "Engineered real-time computer vision, NLP/LLM, and deep learning pipelines for high-reliability defense and surveillance workloads, optimizing inference latency and accuracy.",
    skills: ["Python", "OpenCV", "NLP", "LLMs", "Deep Learning", "Computer Vision", "TensorFlow"],
  },
  {
    role: "Frontend Developer & Digital Lead",
    organization: "Space Edge Design",
    location: "Part-time · Remote",
    period: "2026",
    logo: "/logos/spaceedge.png",
    lightBadge: true,
    summary:
      "Designed, developed, and deployed the official production website (spaceedgedesign.live) using HTML5, CSS3, JavaScript, and Cloudflare Workers for lead capture.",
    skills: ["HTML5", "CSS3", "JavaScript", "Cloudflare Workers", "Front-End Development"],
  },
  {
    role: "Machine Learning Technical Lead",
    organization: "ACTS-EDC",
    location: "Part-time · Hybrid",
    period: "2026",
    logo: "/logos/acts.png",
    lightBadge: false,
    summary:
      "Served as Machine Learning Technical Lead for the Association of Computing Technology and Science (ACTS) at USAR, GGSIPU.",
    skills: ["Machine Learning", "Python", "Leadership", "Technical Mentoring"],
  },
  {
    role: "Founder & Full-Stack Engineer",
    organization: "YwD Platform",
    period: "2026",
    logo: "/logos/ywd.png",
    lightBadge: true,
    summary:
      "Architected and launched a peer-to-peer fashion rental marketplace from zero to production, owning system design, APIs, and user experience.",
    skills: ["Next.js", "FastAPI", "System Design", "PostgreSQL"],
  },
  {
    role: "Data Analyst Intern",
    organization: "Bluestock Fintech",
    period: "2026",
    logo: "/logos/bluestock.png",
    lightBadge: false,
    summary:
      "Built automated market data ingestion pipelines, financial analytics dashboards, and SQL-backed reporting workflows to surface actionable equity insights.",
    skills: ["Python", "SQL", "Pandas", "Plotly", "Data Analytics"],
  },
  {
    role: "AI & Cloud Fellow",
    organization: "IBM SkillsBuild",
    period: "2026",
    logo: undefined,
    lightBadge: true,
    summary:
      "Completed applied AI engineering sprints covering supervised learning, prompt engineering, and cloud-native model deployment best practices.",
    skills: ["Machine Learning", "Scikit-learn", "Cloud AI", "Python"],
  },
];

function IbmLogoMark() {
  return (
    <svg viewBox="0 0 64 26" className="h-full w-full" aria-label="IBM logo">
      <g fill="#0F62FE">
        <rect x="2" y="1" width="12" height="2" />
        <rect x="2" y="4" width="12" height="2" />
        <rect x="5" y="7" width="6" height="2" />
        <rect x="5" y="10" width="6" height="2" />
        <rect x="5" y="13" width="6" height="2" />
        <rect x="5" y="16" width="6" height="2" />
        <rect x="2" y="19" width="12" height="2" />
        <rect x="2" y="22" width="12" height="2" />

        <rect x="17" y="1" width="17" height="2" />
        <rect x="17" y="4" width="19" height="2" />
        <rect x="20" y="7" width="5" height="2" />
        <rect x="30" y="7" width="6" height="2" />
        <rect x="20" y="10" width="14" height="2" />
        <rect x="20" y="13" width="14" height="2" />
        <rect x="20" y="16" width="5" height="2" />
        <rect x="30" y="16" width="6" height="2" />
        <rect x="17" y="19" width="19" height="2" />
        <rect x="17" y="22" width="17" height="2" />

        <rect x="39" y="1" width="7" height="2" />
        <rect x="55" y="1" width="7" height="2" />
        <rect x="39" y="4" width="8" height="2" />
        <rect x="54" y="4" width="8" height="2" />
        <rect x="42" y="7" width="7" height="2" />
        <rect x="52" y="7" width="7" height="2" />
        <rect x="42" y="10" width="17" height="2" />
        <rect x="42" y="13" width="6" height="2" />
        <rect x="49" y="13" width="3" height="2" />
        <rect x="53" y="13" width="6" height="2" />
        <rect x="42" y="16" width="5" height="2" />
        <rect x="50" y="16" width="1" height="2" />
        <rect x="54" y="16" width="5" height="2" />
        <rect x="39" y="19" width="8" height="2" />
        <rect x="54" y="19" width="8" height="2" />
        <rect x="39" y="22" width="8" height="2" />
        <rect x="54" y="22" width="8" height="2" />
      </g>
    </svg>
  );
}

const techStackCategories = [
  {
    title: "Languages",
    icon: Code2,
    skills: [
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "Java (DSA)", icon: FaJava, color: "#F89820" },
      { name: "SQL", icon: Database, color: "#38BDF8" },
      { name: "C", icon: SiC, color: "#A8B9CC" },
    ],
  },
  {
    title: "AI/ML Frameworks",
    icon: Brain,
    skills: [
      { name: "LangGraph", icon: SiLanggraph, color: "#2DD4BF" },
      { name: "LLMs", icon: SiHuggingface, color: "#FFD21E" },
      { name: "NLP", icon: Sparkles, color: "#FB7185" },
      { name: "RAG / Search", icon: SearchCode, color: "#F87171" },
      { name: "OpenCV", icon: SiOpencv, color: "#5C3EE8" },
      { name: "MediaPipe", icon: SiMediapipe, color: "#0097A7" },
      { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
      { name: "Scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
      { name: "Deep Learning", icon: Brain, color: "#EF4444" },
    ],
  },
  {
    title: "Backend & Frontend Tools",
    icon: Server,
    skills: [
      { name: "FastAPI", icon: SiFastapi, color: "#009688" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub Actions", icon: SiGithubactions, color: "#2088FF" },
      { name: "HTML", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", icon: SiCss, color: "#1572B6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
    ],
  },
  {
    title: "Data",
    icon: Database,
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "SQLite", icon: SiSqlite, color: "#60A5FA" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
      { name: "Pandas", icon: SiPandas, color: "#9E7AFF" },
      { name: "NumPy", icon: SiNumpy, color: "#4DABCF" },
      { name: "Redis", icon: SiRedis, color: "#FF4438" },
      { name: "Power BI", icon: BarChart3, color: "#F2C811" },
      { name: "Tableau", icon: PieChart, color: "#E97627" },
    ],
  },
];

function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-8 text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1 text-xs font-medium uppercase tracking-[0.2em] text-red-400">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export default function Portfolio() {
  const shouldReduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [portraitError, setPortraitError] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitStatus, setSubmitStatus] = useState("idle");
  const [submitError, setSubmitError] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMessage = formState.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setSubmitError("Please fill in all fields before sending.");
      setSubmitStatus("error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setSubmitError("Please enter a valid email address.");
      setSubmitStatus("error");
      return;
    }

    setSubmitStatus("sending");
    setSubmitError("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key:
            import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ??
            "4882cf96-8201-495a-8fc1-f721fb8e61e5",
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          subject: `Portfolio Inquiry from ${trimmedName}`,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus("sent");
        setFormState({ name: "", email: "", message: "" });
        window.setTimeout(() => setSubmitStatus("idle"), 5000);
      } else {
        setSubmitError(data.message || "Failed to send message. Please try again.");
        setSubmitStatus("error");
      }
    } catch {
      setSubmitError("Network error while sending. Please try again.");
      setSubmitStatus("error");
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0a0506] text-zinc-100">
      <NeuralBackground />

      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-red-500/15 bg-[#0a0506]/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 md:px-10">
          <a
            href="#top"
            className="font-heading text-sm font-bold tracking-[0.22em] text-white transition-colors hover:text-red-400"
          >
            YASHITA <span className="text-red-500">GAUR</span>
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-zinc-300 transition-colors hover:text-red-400"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/yashitagaurresume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/60 bg-red-500/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white transition-all hover:border-red-400 hover:bg-red-500/20"
            >
              <Download className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
              Resume
            </a>
          </nav>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-red-500/25 bg-red-500/10 text-zinc-200 transition-colors hover:border-red-500/60 hover:text-red-400 md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {menuOpen ? (
          <nav
            className="border-t border-red-500/15 bg-[#0a0506]/95 px-4 py-4 backdrop-blur-lg sm:px-6 md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-red-500/10 hover:text-red-400"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/yashitagaurresume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg border border-red-500/60 bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-500/20"
              >
                <Download className="h-4 w-4 text-red-400" aria-hidden="true" />
                Resume
              </a>
            </div>
          </nav>
        ) : null}
      </header>

      <main id="top" className="relative z-10">
        {/* 1. Hero + Merged About Section */}
        <section
          id="hero"
          className="relative min-h-0 overflow-hidden pt-8 pb-8 sm:pt-10 md:pt-14 md:pb-12"
        >
          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 md:grid-cols-12 md:gap-8 lg:gap-10">
            <motion.div
              className="relative z-10 order-2 flex flex-col items-start text-left md:order-1 md:col-span-7"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-red-500/35 bg-red-500/10 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-red-400 shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
                WELCOME TO MY PORTFOLIO
              </span>

              <h1 className="mt-5 font-heading text-4xl font-bold uppercase tracking-[0.14em] text-white sm:text-5xl sm:tracking-[0.2em] md:text-6xl lg:text-7xl">
                YASHITA{" "}
                <span className="text-red-500 drop-shadow-[0_0_24px_rgba(239,68,68,0.45)]">
                  GAUR
                </span>
              </h1>

              <p className="mt-4 flex items-center gap-2 font-mono text-base font-medium text-zinc-200 sm:text-lg">
                <span className="text-red-500">&gt;</span>
                <span>AI/ML, SDE &amp; Full-Stack Engineer</span>
                <span
                  aria-hidden="true"
                  className="inline-block h-5 w-2 animate-pulse bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.85)]"
                />
              </p>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                AI &amp; Data Science undergraduate designing production-grade AI agents, NLP/LLM
                &amp; RAG systems, computer vision pipelines, and scalable full-stack web
                applications. Previously AI/ML Research Intern at{" "}
                <span className="font-medium text-red-300">BEL (Central Research Lab)</span>, Data
                Analyst Intern at <span className="font-medium text-red-300">Bluestock</span>, and{" "}
                <span className="font-medium text-red-300">IBM SkillsBuild</span> — working across
                Python, Java, FastAPI, and RAG.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {aboutBadges.map((badge) => {
                  const BadgeIcon = badge.icon;
                  return (
                    <span
                      key={badge.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-zinc-300"
                    >
                      <BadgeIcon className="h-3 w-3 text-red-400" aria-hidden="true" />
                      {badge.label}
                    </span>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#ef4444] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_26px_rgba(239,68,68,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-400 hover:shadow-[0_0_34px_rgba(239,68,68,0.65)] sm:px-6"
                >
                  Explore Projects <ArrowRight size={16} aria-hidden="true" />
                </a>
                <ShinchanHoverBubble message="Say hi! 🚀">
                  <a
                    href="#connect"
                    className="inline-flex items-center gap-2 rounded-xl border border-red-500/45 bg-[#16080a]/75 px-5 py-3 text-sm font-semibold text-zinc-100 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-red-400 hover:bg-red-500/15 hover:text-red-300 sm:px-6"
                  >
                    Let&apos;s Connect
                  </a>
                </ShinchanHoverBubble>
                <a
                  href="/yashitagaurresume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/40 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-400 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-red-500 hover:bg-red-500/20 hover:text-red-300 sm:px-6"
                >
                  Resume <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-zinc-400">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="transition-colors hover:text-red-400"
                >
                  <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="transition-colors hover:text-red-400"
                >
                  <SiGithub className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  aria-label="Email"
                  className="transition-colors hover:text-red-400"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#connect"
                  aria-label="Contact section"
                  className="transition-colors hover:text-red-400"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={LEETCODE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs font-medium tracking-wider text-zinc-400 transition-colors hover:text-red-400"
                >
                  [LEETCODE]
                </a>
              </div>
            </motion.div>

            <motion.div
              className="relative z-10 order-1 flex w-full items-center justify-center md:order-2 md:col-span-5 md:justify-end"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mx-auto w-full max-w-[260px] sm:max-w-[320px] md:mx-0 md:max-w-[350px]">
                {/* Profile Image Card with HUD Corner Brackets */}
                <div className="glass-card group rounded-2xl border border-red-500/30 p-3 shadow-[0_0_40px_rgba(239,68,68,0.14)]">
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#0a0506]">
                    {!portraitError ? (
                      <img
                        src="/me.jpg"
                        alt="Yashita Gaur"
                        className="h-full w-full object-cover object-top grayscale-0 transition-all duration-500 ease-in-out md:grayscale md:group-hover:scale-105 md:group-hover:grayscale-0"
                        onError={() => setPortraitError(true)}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-heading text-5xl font-bold text-red-400">
                        YG
                      </div>
                    )}

                    {/* HUD L-shaped corner brackets */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2.5 left-2.5 h-4 w-4 border-t-2 border-l-2 border-red-500/80"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2.5 right-2.5 h-4 w-4 border-t-2 border-r-2 border-red-500/80"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-2.5 left-2.5 h-4 w-4 border-b-2 border-l-2 border-red-500/80"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2.5 bottom-2.5 h-4 w-4 border-r-2 border-b-2 border-red-500/80"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. Projects Section */}
        <ProjectStream />

        {/* 3. Experience Timeline Section */}
        <section id="experience" className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:px-10 md:py-16">
          <SectionHeader
            eyebrow="Experience"
            title="Career & Research Timeline"
            subtitle="Hands-on engineering across defense research labs, fintech data pipelines, and zero-to-one product builds."
          />

          <div className="relative pl-6 sm:pl-10">
            <div
              className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-red-500 via-red-800/70 to-transparent sm:left-4"
              aria-hidden="true"
            />

            <div className="space-y-8">
              {experiences.map((item, index) => (
                <motion.div
                  key={`${item.role}-${item.organization}`}
                  className="relative"
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                >
                  <span
                    className="absolute top-6 -left-[22px] h-3.5 w-3.5 rounded-full border-2 border-red-400 bg-[#0a0506] shadow-[0_0_14px_rgba(239,68,68,0.85)] sm:-left-[30px]"
                    aria-hidden="true"
                  />

                  <div className="glass-card rounded-2xl p-6 hover:-translate-y-0.5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl p-1.5 ${
                            item.lightBadge
                              ? "bg-white shadow-sm"
                              : "border border-white/10 bg-white/5"
                          }`}
                        >
                          {item.logo ? (
                            <img
                              src={item.logo}
                              alt={`${item.organization} logo`}
                              className="h-full w-full object-contain"
                            />
                          ) : (
                            <IbmLogoMark />
                          )}
                        </div>
                        <div>
                          <h3 className="font-heading text-lg font-bold text-white sm:text-xl">
                            {item.role}
                          </h3>
                          <p className="mt-0.5 text-sm font-medium text-red-400">
                            {item.organization}
                            {item.location ? (
                              <span className="text-zinc-400"> · {item.location}</span>
                            ) : null}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-300">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">{item.summary}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Tech Stack Section */}
        <section id="tech-stack" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:px-10 md:py-16">
          <SectionHeader
            eyebrow="Tech Stack"
            title="Core Engineering Arsenal"
            subtitle="Proficiency across languages, AI/ML frameworks, backend systems, and data infrastructure."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {techStackCategories.map((category, categoryIndex) => {
              const CategoryIcon = category.icon;
              return (
                <motion.div
                  key={category.title}
                  className="glass-card rounded-2xl p-6 sm:p-7"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: categoryIndex * 0.08 }}
                >
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 shadow-[0_0_16px_rgba(239,68,68,0.2)]">
                      <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-white">{category.title}</h3>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {category.skills.map((skill) => {
                      const SkillIcon = skill.icon;
                      return (
                        <div
                          key={skill.name}
                          style={{ "--brand": skill.color }}
                          className="group/skill flex items-center gap-2.5 rounded-xl border border-white/10 bg-black/35 px-3 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.03] hover:border-[color:var(--brand)] hover:bg-white/[0.04] hover:shadow-[0_0_18px_color-mix(in_srgb,var(--brand)_32%,transparent)]"
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] transition-transform duration-200 group-hover/skill:scale-110">
                            <SkillIcon
                              className="h-4 w-4 shrink-0"
                              style={{ color: skill.color }}
                              aria-hidden="true"
                            />
                          </span>
                          <span className="truncate text-xs font-medium text-zinc-200 transition-colors group-hover/skill:text-white sm:text-sm">
                            {skill.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* 5. Let's Connect Section */}
        <section id="connect" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:px-10 md:py-16">
          <SectionHeader
            eyebrow="Let's Connect"
            title="Build Something Extraordinary"
            subtitle="Open to AI/ML, Full-Stack & SDE engineering roles, research collaborations, and high-impact product builds."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ShinchanPeekingSticker />
              <motion.form
                onSubmit={handleFormSubmit}
                className="glass-card rounded-2xl p-6 sm:p-8"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
              >
                <div className="space-y-5">
                  <div>
                    <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-zinc-300">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="Ada Lovelace"
                      className="w-full rounded-xl border border-white/10 bg-black/45 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-red-500 focus:ring-1 focus:ring-red-500/40"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-zinc-300">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/10 bg-black/45 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-red-500 focus:ring-1 focus:ring-red-500/40"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-zinc-300">
                      Your Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                      placeholder="Tell me about the system or role you have in mind..."
                      className="w-full resize-none rounded-xl border border-white/10 bg-black/45 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-red-500 focus:ring-1 focus:ring-red-500/40"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <ShinchanHoverBubble message="Let's build something cool!">
                      <button
                        type="submit"
                        disabled={submitStatus === "sending"}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#ef4444] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(239,68,68,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-400 hover:shadow-[0_0_32px_rgba(239,68,68,0.65)] disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {submitStatus === "sending" ? "Sending..." : "Launch Message"}{" "}
                        <Send size={15} aria-hidden="true" />
                      </button>
                    </ShinchanHoverBubble>

                    {submitStatus === "sent" ? (
                      <span className="text-xs font-medium text-emerald-400" role="status">
                        Message launched! I&apos;ll get back to you soon.
                      </span>
                    ) : submitStatus === "error" ? (
                      <span className="text-xs font-medium text-red-400" role="alert">
                        {submitError || "Please fill in all fields before sending."}
                      </span>
                    ) : null}
                  </div>
                </div>
              </motion.form>
            </div>

            <motion.div
              className="glass-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5 lg:mt-10"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <div>
                <h3 className="font-heading text-xl font-bold text-white">Direct Channels</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Prefer direct outreach? Reach me via email or connect on GitHub and LinkedIn.
                </p>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/40 p-4 transition-colors hover:border-red-500/40">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-500/15 text-red-400">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-xs text-zinc-400">Email</span>
                        <a
                          href={`mailto:${EMAIL}`}
                          className="block truncate text-sm font-medium text-zinc-100 hover:text-red-400"
                        >
                          {EMAIL}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition-colors hover:border-red-500/50 hover:text-red-400"
                    >
                      {copiedEmail ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>

                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 p-4 transition-colors hover:border-red-500/40"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/15 text-red-400">
                        <SiGithub className="h-4 w-4" />
                      </div>
                      <div>
                        <span className="block text-xs text-zinc-400">GitHub</span>
                        <span className="text-sm font-medium text-zinc-100">@yashita72</span>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                  </a>

                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 p-4 transition-colors hover:border-red-500/40"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/15 text-red-400">
                        <FaLinkedinIn className="h-4 w-4" />
                      </div>
                      <div>
                        <span className="block text-xs text-zinc-400">LinkedIn</span>
                        <span className="text-sm font-medium text-zinc-100">in/yashita-gaur</span>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                  </a>
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-4 text-xs text-zinc-500">
                © 2026 Yashita Gaur · Built with React, Tailwind CSS &amp; HTML5 Canvas
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}
