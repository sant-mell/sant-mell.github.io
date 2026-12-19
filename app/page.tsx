"use client";

import {
  Fragment,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";
import {
  Globe,
  GraduationCap,
  Languages,
  MapPin,
  Cpu,
  Network,
  Mail,
  Award,
  TrendingUp,
  BookOpen,
  Briefcase,
  Users,
  BadgeCheck,
  CircuitBoard,
  Play,
  ExternalLink,
  BarChart3,
} from "lucide-react";
import dynamic from "next/dynamic";
import AnimatedProfileCard, {
  type ProfileCardProps,
} from "@/components/ui/info-card";
import { LinkPreview } from "@/components/ui/link-preview";
import { SoundToggle } from "@/components/ui/sound-toggle";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { translations, LOCALES, type Locale } from "@/lib/i18n";

/* Heavy WebGL/3D widgets are below the fold. Load them client-side only and
 * code-split them out of the initial bundle so first paint stays fast. */
const GlobeViz = dynamic(() => import("@/components/ui/globe"), {
  ssr: false,
  loading: () => <div className="h-full w-full" />,
});
const ShaderBackground = dynamic(
  () => import("@/components/ui/shader-background"),
  { ssr: false },
);

/* ----------------------------------------------------------------------------
 * Language-neutral data (icons, URLs, dates, numbers, tech-stack chips, and
 * proper nouns). All human-readable prose comes from `@/lib/i18n` by locale.
 * ------------------------------------------------------------------------- */

const LINKEDIN_URL = "https://www.linkedin.com/in/santiago-aguilar-mello/";
const GITHUB_URL = "https://github.com/sant-mell";
const EMAIL = "sant.mell016@gmail.com";
const MAILTO_URL = `mailto:${EMAIL}`;
const PHONE = "+525510031611";
const WHATSAPP_URL = `https://wa.me/${PHONE.slice(1)}`;
const TEL_URL = `tel:${PHONE}`;
const CV_URL = "/cv.pdf";
/** Background track, "Embers Call" by Charmonello. */
const MUSIC_URL = "/audio/embers-call.mp3";
const POWERBI_REPORT_URL =
  "https://app.powerbi.com/view?r=eyJrIjoiMDMyNTQ3YWUtODU2OS00MWIzLTg2ZGQtMmY4OTE3OTVlOWJlIiwidCI6ImM2NWEzZWE2LTBmN2MtNDAwYi04OTM0LTVhNmRjMTcwNTY0NSIsImMiOjR9";
const POWERBI_REPO_URL = "https://github.com/sant-mell/sofipo-savings-powerbi";

interface Project {
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  /** Public repo. Omitted for client work whose source is private. */
  repoUrl?: string;
  /** Optional live URL a recruiter can open. */
  liveUrl?: string;
  /** How to label the live link: an in-browser demo ("demo"), a shipped site ("site"),
   * or a public Power BI report ("report"). */
  liveKind?: "demo" | "site" | "report";
  /** Site of the company that now owns the project (Rex belongs to PixelPals). */
  companyUrl?: string;
  /** Render the measured sequential-vs-parallel benchmark bars (DFA lexer). */
  benchmark?: boolean;
  /** Ordered stages of a data-flow pipeline, drawn as a compact diagram. */
  pipeline?: string[];
  /** Mermaid flowchart, for cards with no repo or demo link to open. */
  diagram?: string;
  /** Bold impact figures (value + a statLabels key) shown instead of tech chips.
   * A word rather than a number goes in `valueKey` so it gets translated too. */
  stats?: { value?: string; valueKey?: string; key: string }[];
  /** Two animation frames of a character sprite, drawn in the card's top corner. */
  sprite?: [string, string];
}

/** Rex from the Ideathon demo, waving in the corner of its card. Plain <img>
 * because the site is a static export with unoptimized images; the second
 * frame sits underneath and the first blinks on and off over it. */
function RexSprite({ frames }: { frames: [string, string] }) {
  return (
    <div className="rex-sprite pointer-events-none absolute right-3 top-2 h-20 w-20" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={frames[1]} alt="" width={80} height={80} className="absolute inset-0 h-full w-full" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={frames[0]} alt="" width={80} height={80} className="rex-frame-a absolute inset-0 h-full w-full" />
    </div>
  );
}

/** Card display order is independent of `t.projectDescriptions`, which stays in
 * its original order across all four locales. `descriptionIndex` pins each card
 * to its prose, so this list can be reordered without touching `@/lib/i18n`. */
type ProjectMeta = Omit<Project, "description"> & { descriptionIndex: number };

const PROJECT_META: ProjectMeta[] = [
  {
    descriptionIndex: 12,
    title: "Independence Dossier (GAR-LCIA Hackathon)",
    subtitle: "Cybersecurity · International arbitration · Private repo, in progress",
    stack: ["Python", "JavaScript", "Threat modeling", "SHA-256 hash chain", "GLEIF API", "Local-first"],
  },
  {
    descriptionIndex: 11,
    title: "Padrón Infantil (ISSSTE)",
    subtitle: "Security-first · React · Express · MariaDB",
    stack: ["Node.js", "Express", "React", "MariaDB", "AES-256-GCM", "Argon2", "JWT"],
    repoUrl: "https://github.com/sant-mell/ISSSTE-react-admin",
    liveUrl: "https://sant-mell.github.io/ISSSTE-react-admin/",
    liveKind: "site",
  },
  {
    descriptionIndex: 10,
    title: "Shadow Sensei (Hack-Nation 2026)",
    subtitle: "Hackathon · ElevenLabs · React · FastAPI",
    stack: ["Python", "FastAPI", "React", "TypeScript", "ElevenLabs"],
    liveUrl: "https://shadow-sensei.vercel.app",
    liveKind: "demo",
    repoUrl: "https://github.com/sant-mell/shadow-sensei",
  },
  {
    descriptionIndex: 8,
    title: "Rex (Ideathon Teletón 2026)",
    subtitle: "Ideathon · Python · JavaScript",
    stack: ["Python", "JavaScript", "HTML / CSS", "Pixel Art"],
    companyUrl: "https://sant-mell.github.io/pixelpals/",
    stats: [
      { valueKey: "winner", key: "ideathonOverall" },
      { value: "11", key: "teamsCompeted" },
      { value: "2", key: "daysToBuild" },
    ],
    sprite: ["/images/rex/rex_kid_wave.png", "/images/rex/rex_kid_wave2.png"],
  },
  {
    descriptionIndex: 5,
    title: "DFA Lexer / Compiler",
    subtitle: "Python · Automata Theory",
    stack: ["Python", "Multiprocessing", "Automata / DFA", "Benchmarking"],
    repoUrl: "https://github.com/sant-mell/parallel-syntax-highlighter",
    benchmark: true,
  },
  {
    descriptionIndex: 9,
    title: "Where Should 200,000 MXN Go?",
    subtitle: "Power BI · Python · Work in Progress",
    stack: ["Power BI", "DAX", "Python", "Excel", "Data Modeling"],
    repoUrl: POWERBI_REPO_URL,
    liveUrl: POWERBI_REPORT_URL,
    liveKind: "report",
    stats: [
      { value: "14", key: "optionsCompared" },
      { value: "6", key: "splitStrategies" },
      { value: "402", key: "videosReviewed" },
    ],
  },
  {
    descriptionIndex: 0,
    title: "IoT Smart Parking System",
    subtitle: "ESP32 · MQTT · Python",
    stack: ["C++ / Arduino", "ESP32", "MQTT", "Python", "ThingSpeak"],
    repoUrl: "https://github.com/sant-mell/smart-parking-iot",
    pipeline: ["Sensors", "ESP32", "MQTT", "ThingSpeak", "Client"],
  },
  {
    descriptionIndex: 1,
    title: "DT Construct ICS",
    subtitle: "Freelance · Client Website",
    stack: ["HTML", "CSS", "JavaScript", "Leaflet", "Netlify"],
    repoUrl: "https://github.com/sant-mell/dt-website",
    liveUrl: "https://dtc-ingenieria.com",
    liveKind: "site",
    stats: [
      { value: "Live", key: "clientSite" },
      { value: "6", key: "servicePages" },
    ],
  },
  {
    descriptionIndex: 2,
    title: "Aquaroute (START Hack)",
    subtitle: "SaaS · Algorithm Design",
    stack: ["Algorithm Design", "Dijkstra Variant", "Satellite Data", "SaaS"],
    repoUrl:
      "https://www.linkedin.com/posts/santiago-aguilar-b1702a270_starthackmexico-tecdemonterrey-lovable-ugcPost-7429695225133957120-GuHB/",
    stats: [{ value: "36h", key: "buildTime" }],
  },
  {
    descriptionIndex: 3,
    title: "The Fool's Descent",
    subtitle: "JavaScript · Node · MySQL",
    stack: ["JavaScript", "HTML5 Canvas", "Node.js / Express", "MySQL", "Git"],
    repoUrl: "https://github.com/sant-mell/videoGame-TC2005B.501",
    stats: [
      { value: "28", key: "endpoints" },
      { value: "745", key: "schemaLoc" },
      { value: "20", key: "procedures" },
    ],
  },
  {
    descriptionIndex: 4,
    title: "Breakout",
    subtitle: "JavaScript · HTML5 Canvas",
    stack: ["JavaScript", "HTML5 Canvas", "Game Loop", "Collision Detection"],
    repoUrl: "https://github.com/sant-mell/myTC2005B/tree/main/Videojuegos/Breakout",
    liveUrl:
      "https://sant-mell.github.io/myTC2005B/Videojuegos/Breakout/breakout.html",
    stats: [
      { value: "0", key: "frameworks" },
      { value: "3", key: "levels" },
    ],
  },
];

interface Experience {
  role: string;
  org: string;
  /** Optional official URL for the org, shown as a hover link preview. */
  orgUrl?: string;
  period: string;
  location: string;
  detail: string;
  tags?: string[];
}

const EXPERIENCE_META: Omit<Experience, "role" | "detail" | "tags">[] = [
  {
    org: "Philip Morris México (PMI)",
    orgUrl: "https://www.pmi.com",
    period: "Nov 2026 - May 2027",
    location: "Mexico City, Mexico",
  },
  {
    org: "Pro English BV (Engels voor Bengels Summer Camp)",
    orgUrl: "https://engelsvoorbengels.nl/",
    period: "Jul 2025 - Aug 2025",
    location: "Rotterdam, Netherlands",
  },
  {
    org: "Logaritmia MX",
    orgUrl: "https://www.linkedin.com/company/logaritmia-mx/",
    period: "Feb 2025 - Jul 2025",
    location: "Telesecundaria, Mexico",
  },
  {
    org: "Tec de Monterrey",
    orgUrl: "https://tec.mx",
    period: "2024 - Present",
    location: "Campus Santa Fe",
  },
  {
    org: "DPG Media Nederland",
    orgUrl: "https://www.dpgmedia.nl",
    period: "Jun 2022 - Aug 2022",
    location: "South Holland, Netherlands",
  },
];

interface LeadershipItem {
  pre?: string;
  link: string;
  url?: string;
  post?: string;
}

const LEADERSHIP_META: { link: string; url?: string }[] = [
  { link: "SATI" },
  { link: "Krei Student Society", url: "https://www.instagram.com/kreicsf/" },
  { link: "Advanced Competitive Programming Team" },
  { link: "COPARMEX", url: "https://coparmex.org.mx" },
  {
    link: "Peer Mentor",
    url: "https://conecta.tec.mx/es/noticias/laguna/educacion/peer-mentors-jovenes-acompanando-jovenes-en-el-tec",
  },
  { link: "RISS Netherlands", url: "https://riss.wolfert.nl" },
];

interface Certification {
  name: string;
  issuer: string;
  /** Optional official URL for the issuer, shown as a hover link preview. */
  issuerUrl?: string;
  date: string;
  url?: string;
}

const CERT_META: Omit<Certification, "name">[] = [
  {
    issuer: "Wadhwani Foundation",
    issuerUrl: "https://wadhwanifoundation.org",
    date: "Dec 2026",
    url: "/certificates/wadhwani-ignite-bootcamp-idea-to-plan.pdf",
  },
  {
    issuer: "Hack-Nation, Global AI Hackathon",
    issuerUrl: "https://hack-nation.ai",
    date: "Oct 2026",
    url: "/certificates/hack-nation-7th-global-ai-hackathon.pdf",
  },
  {
    issuer: "Ideathon Teletón, Mexico City",
    date: "Sep 2026",
    url: "https://lnkd.in/p/eDfzKPff",
  },
  {
    issuer: "Cisco Networking Academy",
    issuerUrl: "https://www.netacad.com",
    date: "Jul 2026",
    url: "https://www.credly.com/badges/b75a0404-e081-4b7e-b99e-9c88548af2ac",
  },
  {
    issuer: "Common Purpose",
    issuerUrl: "https://commonpurpose.org",
    date: "Apr 2026",
    url: "https://students.learn.commonpurpose.org/badges/badge.php?hash=c0442df8bdb7d00a1d43171b2e55713295fb1f87",
  },
  {
    issuer: "Rotterdam International Secondary School",
    issuerUrl: "https://riss.wolfert.nl",
    date: "2024",
  },
  {
    issuer: "Rotterdam International Secondary School",
    issuerUrl: "https://riss.wolfert.nl",
    date: "2024",
  },
];

interface Metric {
  label: string;
  value: string;
  detail: string;
  icon: ComponentType<{ className?: string }>;
}

const METRIC_META: Omit<Metric, "label" | "detail">[] = [
  { value: "94", icon: Award },
  { value: "33/45", icon: GraduationCap },
  { value: "2028", icon: TrendingUp },
  /* Counts all four languages; the detail line gives each level, Dutch at A1. */
  { value: "4", icon: Languages },
];

/** A skill chip, optionally linked to the work that backs it. */
type Skill = string | { label: string; href: string };

interface SkillCluster {
  title: string;
  icon: ComponentType<{ className?: string }>;
  skills: Skill[];
}

const SKILL_META: Omit<SkillCluster, "title">[] = [
  {
    icon: Cpu,
    skills: ["C++", "Python", "TypeScript", "JavaScript", "SQL", "HTML / CSS"],
  },
  {
    icon: Network,
    skills: ["Linux / Bash", "MQTT", "ESP32 (Arduino / C++)"],
  },
  {
    icon: CircuitBoard,
    skills: [
      "Git / GitHub",
      "Next.js",
      "React",
      "Node.js",
      { label: "Power BI", href: POWERBI_REPORT_URL },
      "Excel",
    ],
  },
];

const WHEREFROM_META: { icon: ComponentType<{ className?: string }> }[] = [
  { icon: Globe },
  { icon: GraduationCap },
  { icon: Cpu },
];

/* ----------------------------------------------------------------------------
 * Brand marks (lucide v1 dropped brand icons)
 * ------------------------------------------------------------------------- */

function GithubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.13-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.87.12 3.18.77.84 1.24 1.92 1.24 3.23 0 4.62-2.81 5.64-5.49 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12.01 12.01 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z" />
    </svg>
  );
}

function LinkedinMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

/* ----------------------------------------------------------------------------
 * Benchmark bars (measured DFA lexer speedup)
 * ------------------------------------------------------------------------- */

function BenchmarkBars({
  sequentialLabel,
  parallelLabel,
  fasterLabel,
}: {
  sequentialLabel: string;
  parallelLabel: string;
  fasterLabel: string;
}) {
  // Measured on a 16-core machine over a 60-file (~8 MB) Python corpus.
  const seqSeconds = 7.1;
  const parSeconds = 1.14;
  const parWidth = (parSeconds / seqSeconds) * 100; // ~16%
  return (
    <div className="mt-4 rounded-lg border border-black/10 bg-black/[0.03] p-3 dark:border-white/10 dark:bg-white/[0.04]">
      <div className="space-y-2">
        {[
          { label: sequentialLabel, value: "7.10s", width: 100, fill: "bg-zinc-400 dark:bg-zinc-500" },
          { label: parallelLabel, value: "1.14s", width: parWidth, fill: "bg-zinc-900 dark:bg-white" },
        ].map((bar) => (
          <div key={bar.label}>
            <div className="mb-1 flex justify-between font-mono text-xs text-zinc-600 dark:text-zinc-400">
              <span>{bar.label}</span>
              <span>{bar.value}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
              <div className={cn("h-full rounded-full", bar.fill)} style={{ width: `${bar.width}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-2">
        <span className="text-sm font-bold text-zinc-900 dark:text-white">6.23&times; {fasterLabel}</span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          16 cores &middot; 60 files &middot; 8 MB
        </span>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Pipeline diagram (compact data-flow architecture)
 * ------------------------------------------------------------------------- */

function PipelineDiagram({ stages }: { stages: string[] }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-1.5 rounded-lg border border-black/10 bg-black/[0.03] p-3 dark:border-white/10 dark:bg-white/[0.04]">
      {stages.map((stage, i) => (
        <Fragment key={stage}>
          <span className="rounded-md bg-white/70 px-2 py-1 font-mono text-[11px] font-semibold text-zinc-700 shadow-sm dark:bg-white/10 dark:text-zinc-200">
            {stage}
          </span>
          {i < stages.length - 1 && (
            <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-500">
              &rarr;
            </span>
          )}
        </Fragment>
      ))}
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Mermaid flowchart (cards with nothing to open: the diagram does the talking)
 * ------------------------------------------------------------------------- */

let mermaidLoader: Promise<typeof import("mermaid").default> | null = null;

function loadMermaid() {
  mermaidLoader ??= import("mermaid").then(({ default: mermaid }) => {
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      theme: "base",
      fontFamily: "ui-sans-serif, system-ui, sans-serif",
      themeVariables: {
        background: "transparent",
        primaryColor: "#27272a",
        primaryTextColor: "#e4e4e7",
        primaryBorderColor: "#52525b",
        lineColor: "#a1a1aa",
        edgeLabelBackground: "#18181b",
        fontSize: "13px",
      },
      flowchart: { curve: "basis", padding: 10, nodeSpacing: 22, rankSpacing: 26, useMaxWidth: true },
    });
    return mermaid;
  });
  return mermaidLoader;
}

function MermaidDiagram({ chart, label }: { chart: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  useEffect(() => {
    let live = true;
    loadMermaid()
      .then((mermaid) => mermaid.render(`mermaid-${id}-${Date.now()}`, chart))
      .then(({ svg }) => {
        // The source is our own fixed text and Mermaid runs in strict mode, so its SVG is safe to insert.
        if (live && ref.current) ref.current.innerHTML = svg;
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [chart, id]);
  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      className="mt-4 min-h-24 rounded-lg border border-black/10 bg-black/[0.03] p-3 dark:border-white/10 dark:bg-white/[0.04] [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
    />
  );
}

/* ----------------------------------------------------------------------------
 * Impact stats (bold figures that replace the tech-chip row)
 * ------------------------------------------------------------------------- */

function ImpactStats({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
      {stats.map((stat) => (
        <div key={stat.label}>
          <div className="text-2xl font-extrabold leading-none tracking-tight text-zinc-900 dark:text-white">
            {stat.value}
          </div>
          <div className="mt-1.5 max-w-[12ch] font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Language switcher
 * ------------------------------------------------------------------------- */

function LanguageSwitcher({
  locale,
  setLocale,
}: {
  locale: Locale;
  setLocale: (l: Locale) => void;
}) {
  return (
    <div className="fixed top-4 left-1/2 z-50 -translate-x-1/2">
      <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/10 p-1 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl">
        {LOCALES.map((l) => (
          <button
            key={l.code}
            type="button"
            onClick={() => setLocale(l.code)}
            aria-pressed={locale === l.code}
            aria-label={l.name}
            className={cn(
              "rounded-full px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider transition-all",
              locale === l.code
                ? "bg-white text-zinc-900"
                : "text-zinc-300 hover:text-white",
            )}
          >
            {l.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Animation helpers
 * ------------------------------------------------------------------------- */

function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

function Aurora() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="aurora-blob absolute -top-24 -left-24 h-72 w-72 rounded-full bg-zinc-400/30 dark:bg-zinc-600/25" />
      <div
        className="aurora-blob absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-zinc-300/30 dark:bg-zinc-700/25"
        style={{ animationDelay: "4s" }}
      />
      <div
        className="aurora-blob absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-zinc-500/20 dark:bg-zinc-500/15"
        style={{ animationDelay: "8s" }}
      />
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Section primitives
 * ------------------------------------------------------------------------- */

// Inline style for keyword links that reveal a hover screenshot preview.
const KEYWORD_LINK =
  "underline decoration-dotted decoration-zinc-400 underline-offset-4 transition-colors hover:text-zinc-900 dark:hover:text-white";

const NEUMORPHIC =
  "rounded-3xl bg-zinc-100 dark:bg-white/[0.05] dark:border dark:border-white/10 dark:backdrop-blur-xl shadow-[12px_12px_24px_rgba(0,0,0,0.12),-12px_-12px_24px_rgba(255,255,255,0.9)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.45)]";

function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-mono uppercase tracking-[0.25em] text-zinc-700 dark:text-zinc-300">
        {eyebrow}
      </p>
      <h2 className="gradient-text mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {children && (
        <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          {children}
        </p>
      )}
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Page
 * ------------------------------------------------------------------------- */

export default function Home() {
  const [locale, setLocale] = useState<Locale>("en");

  // Restore the visitor's last choice, then keep <html lang> and storage in sync.
  useEffect(() => {
    const saved = localStorage.getItem("locale") as Locale | null;
    if (saved && LOCALES.some((l) => l.code === saved)) setLocale(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = locale;
    localStorage.setItem("locale", locale);
  }, [locale]);

  const t = translations[locale];

  const profile: ProfileCardProps = {
    name: "Santiago Aguilar Mello",
    role: t.hero.cardRole,
    avatar: "/profile.jpg",
    tags: t.hero.workRights,
    connectUrl: LINKEDIN_URL,
    messageUrl: MAILTO_URL,
    whatsappUrl: WHATSAPP_URL,
    phoneUrl: TEL_URL,
    labels: { email: t.ui.contactEmail, whatsapp: t.ui.contactWhatsapp, call: t.ui.contactCall },
  };

  const projects: Project[] = PROJECT_META.map(({ descriptionIndex, ...p }) => ({
    ...p,
    description: t.projectDescriptions[descriptionIndex],
    diagram: t.projectDiagrams[descriptionIndex],
  }));
  const experiences: Experience[] = EXPERIENCE_META.map((e, i) => ({
    ...e,
    role: t.experiences[i].role,
    detail: t.experiences[i].detail,
    tags: t.experiences[i].tags,
    // The end date is a plan, not a fact yet, so it has to read that way in every locale.
    period: t.experiences[i].periodNote
      ? `${e.period} (${t.experiences[i].periodNote})`
      : e.period,
  }));
  const certifications: Certification[] = CERT_META.map((c, i) => ({
    ...c,
    name: t.certNames[i],
  }));
  const metrics: Metric[] = METRIC_META.map((m, i) => ({
    ...m,
    label: t.metrics[i].label,
    detail: t.metrics[i].detail,
  }));
  const skillClusters: SkillCluster[] = SKILL_META.map((s, i) => ({
    ...s,
    title: t.skillTitles[i],
  }));
  const leadership: LeadershipItem[] = LEADERSHIP_META.map((l, i) => ({
    ...l,
    pre: t.leadership[i].pre,
    post: t.leadership[i].post,
  }));
  const whereFrom = WHEREFROM_META.map((w, i) => ({
    ...w,
    title: t.whereFrom[i].title,
    body: t.whereFrom[i].body,
  }));
  const coursework = t.coursework;
  const languageBadges = t.languageBadges;

  return (
    <main className="relative isolate dark bg-black text-white">
      {/* Page-wide animated grayscale background */}
      <div className="fixed inset-0 -z-10">
        <ShaderBackground />
      </div>

      <LanguageSwitcher locale={locale} setLocale={setLocale} />
      <SoundToggle src={MUSIC_URL} labelOn={t.ui.soundOn} labelOff={t.ui.soundOff} />

      {/* HERO */}
      <section>
        <AnimatedProfileCard
          profile={profile}
          cvUrl={CV_URL}
          taglinePrefix={t.hero.prefix}
          roles={t.hero.roles}
          cvLabel={t.hero.cv}
        />
      </section>

      {/* PROJECTS */}
      <section className="relative overflow-hidden px-4 py-24 sm:py-28">
        <Aurora />
        <Reveal>
          <SectionHeading
            eyebrow={t.sections.projects.eyebrow}
            title={t.sections.projects.title}
          >
            {t.sections.projects.intro}
          </SectionHeading>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 100}>
              <Card
                className={cn(
                  NEUMORPHIC,
                  "shine group relative flex h-full flex-col overflow-hidden border-none p-2 transition-all duration-300 hover:-translate-y-2 hover:shadow-zinc-500/20",
                )}
              >
                {project.sprite && <RexSprite frames={project.sprite} />}
                <CardHeader className={project.sprite ? "pr-24" : undefined}>
                  <p className="text-xs font-mono uppercase tracking-widest text-zinc-700 dark:text-zinc-300">
                    {project.subtitle}
                  </p>
                  <CardTitle className="mt-1 text-xl text-zinc-900 transition-colors group-hover:text-zinc-700 dark:text-white dark:group-hover:text-zinc-300">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col">
                  <p className="flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {project.description}
                  </p>
                  {project.benchmark && (
                    <BenchmarkBars
                      sequentialLabel={t.ui.benchSequential}
                      parallelLabel={t.ui.benchParallel}
                      fasterLabel={t.ui.benchFaster}
                    />
                  )}
                  {project.pipeline && <PipelineDiagram stages={project.pipeline} />}
                  {project.diagram && <MermaidDiagram chart={project.diagram} label={project.title} />}
                  {project.stats && (
                    <ImpactStats
                      stats={project.stats.map((s) => ({
                        value: s.valueKey ? t.statLabels[s.valueKey] : (s.value ?? ""),
                        label: t.statLabels[s.key],
                      }))}
                    />
                  )}
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                    {project.liveUrl && project.liveKind === "report" && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-3 py-1.5 text-sm font-semibold text-white transition-transform hover:scale-105 dark:bg-white dark:text-zinc-900"
                      >
                        <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.ui.viewReport}
                      </a>
                    )}
                    {project.liveUrl && project.liveKind !== "report" && (
                      <LinkPreview
                        url={project.liveUrl}
                        className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-3 py-1.5 text-sm font-semibold text-white transition-transform hover:scale-105 dark:bg-white dark:text-zinc-900"
                      >
                        {project.liveKind === "site" ? (
                          <>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            {t.ui.visitSite}
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5" aria-hidden="true" />
                            {t.ui.playInBrowser}
                          </>
                        )}
                      </LinkPreview>
                    )}
                    {project.companyUrl && (
                      <a
                        href={project.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-zinc-500 px-3 py-1.5 text-sm font-semibold text-zinc-100 transition-transform hover:scale-105"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.ui.pixelpalsSite}
                      </a>
                    )}
                    {project.repoUrl && (
                      <LinkPreview
                        url={project.repoUrl}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-700 underline underline-offset-4 dark:text-zinc-300"
                      >
                        {/linkedin\.com|lnkd\.in/.test(project.repoUrl) ? (
                          <>
                            <LinkedinMark className="h-4 w-4" />
                            {t.ui.viewOnLinkedin}
                          </>
                        ) : (
                          <>
                            <GithubMark className="h-4 w-4" />
                            {t.ui.viewOnGithub}
                          </>
                        )}
                      </LinkPreview>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className="relative overflow-hidden px-4 py-24 sm:py-28">
        <Aurora />
        <Reveal>
          <SectionHeading
            eyebrow={t.sections.skills.eyebrow}
            title={t.sections.skills.title}
          >
            {t.sections.skills.intro}
          </SectionHeading>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-3">
          {skillClusters.map((cluster, i) => {
            const Icon = cluster.icon;
            return (
              <Reveal key={cluster.title} delay={i * 120}>
                <div className={cn(NEUMORPHIC, "group h-full p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-zinc-500/20")}>
                  <div className="flex items-center gap-3">
                    <span className="rounded-xl bg-zinc-700/10 p-2 text-zinc-700 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 dark:bg-zinc-300/10 dark:text-zinc-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                      {cluster.title}
                    </h3>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {cluster.skills.map((skill) => {
                      const label = typeof skill === "string" ? skill : skill.label;
                      const badge = (
                        <Badge
                          key={label}
                          variant="secondary"
                          className="px-3 py-1 text-sm shadow-sm transition-transform hover:scale-110"
                        >
                          {label}
                          {typeof skill !== "string" && <ExternalLink className="ml-1 h-3 w-3" aria-hidden="true" />}
                        </Badge>
                      );
                      if (typeof skill === "string") return badge;
                      return (
                        <a key={label} href={skill.href} target="_blank" rel="noopener noreferrer">
                          {badge}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* GITHUB ACTIVITY */}
      <section className="relative overflow-hidden px-4 py-24 sm:py-28">
        <Aurora />
        <Reveal>
          <SectionHeading
            eyebrow={t.sections.github.eyebrow}
            title={t.sections.github.title}
          >
            {t.sections.github.intro}
          </SectionHeading>
        </Reveal>

        <Reveal delay={120}>
          <div className={cn(NEUMORPHIC, "shine group relative mx-auto mt-12 max-w-3xl overflow-hidden p-6 transition-transform duration-300 hover:scale-[1.02] sm:p-8")}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://ghchart.rshah.org/52525b/sant-mell"
              alt="GitHub contributions for sant-mell"
              className="w-full max-w-3xl mx-auto rounded-md shadow-sm dark:invert"
            />
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-8 text-center">
            <LinkPreview
              url={GITHUB_URL}
              className="inline-flex items-center gap-2 font-semibold text-zinc-700 underline underline-offset-4 dark:text-zinc-300"
            >
              <GithubMark className="h-4 w-4" />
              github.com/sant-mell
            </LinkPreview>
          </div>
        </Reveal>
      </section>

      {/* EXPERIENCE */}
      <section className="relative overflow-hidden px-4 py-24 sm:py-28">
        <Aurora />
        <Reveal>
          <SectionHeading
            eyebrow={t.sections.experience.eyebrow}
            title={t.sections.experience.title}
          >
            {t.sections.experience.intro}
          </SectionHeading>
        </Reveal>

        <div className="mx-auto mt-12 max-w-3xl space-y-5">
          {experiences.map((exp, i) => (
            <Reveal key={exp.org} delay={i * 100}>
              <div className={cn(NEUMORPHIC, "group p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-zinc-500/20")}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-white">
                    <Briefcase className="h-4 w-4 text-zinc-700 dark:text-zinc-300" />
                    {exp.role}
                  </h3>
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {exp.orgUrl ? (
                    <LinkPreview url={exp.orgUrl} className={KEYWORD_LINK}>
                      {exp.org}
                    </LinkPreview>
                  ) : (
                    exp.org
                  )}
                  <span className="text-zinc-400 dark:text-zinc-500"> · {exp.location}</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {exp.detail}
                </p>
                {exp.tags && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* LEADERSHIP & COURSEWORK */}
      <section className="relative overflow-hidden px-4 py-24 sm:py-28">
        <Aurora />
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-2">
          <Reveal>
            <div className={cn(NEUMORPHIC, "h-full p-7")}>
              <div className="flex items-center gap-3">
                <span className="rounded-xl bg-zinc-700/10 p-2 text-zinc-700 dark:bg-zinc-300/10 dark:text-zinc-300">
                  <Users className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                  {t.leadershipTitle}
                </h3>
              </div>
              <ul className="mt-5 space-y-3">
                {leadership.map((item) => (
                  <li key={item.link} className="flex gap-3 text-sm text-zinc-600 dark:text-zinc-300">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500" />
                    <span>
                      {item.pre}
                      {item.url ? (
                        <LinkPreview url={item.url} className={KEYWORD_LINK}>
                          {item.link}
                        </LinkPreview>
                      ) : (
                        item.link
                      )}
                      {item.post}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className={cn(NEUMORPHIC, "h-full p-7")}>
              <div className="flex items-center gap-3">
                <span className="rounded-xl bg-zinc-700/10 p-2 text-zinc-700 dark:bg-zinc-300/10 dark:text-zinc-300">
                  <BookOpen className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                  {t.courseworkTitle}
                </h3>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {coursework.map((course) => (
                  <Badge
                    key={course}
                    variant="secondary"
                    className="px-3 py-1 text-sm shadow-sm transition-transform hover:scale-110"
                  >
                    {course}
                  </Badge>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ACADEMIC METRICS */}
      <section className="relative overflow-hidden px-4 py-24 sm:py-28">
        <Aurora />
        <Reveal>
          <SectionHeading
            eyebrow={t.sections.academics.eyebrow}
            title={t.sections.academics.title}
          />
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, i) => {
            const Icon = metric.icon;
            return (
              <Reveal key={metric.label} delay={i * 100}>
                <div
                  className={cn(
                    NEUMORPHIC,
                    "group h-full p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-zinc-500/20",
                  )}
                >
                  <Icon className="h-6 w-6 text-zinc-700 transition-transform duration-300 group-hover:scale-125 dark:text-zinc-300" />
                  <p className="gradient-text mt-4 text-4xl font-bold tracking-tight">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-zinc-700 dark:text-zinc-200">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    {metric.detail}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="relative overflow-hidden px-4 pb-24 sm:pb-28">
        <Aurora />
        <Reveal>
          <SectionHeading
            eyebrow={t.sections.certifications.eyebrow}
            title={t.sections.certifications.title}
          />
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, i) => (
            <Reveal key={cert.name} delay={i * 100}>
              <div className={cn(NEUMORPHIC, "group h-full p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-zinc-500/20")}>
                <BadgeCheck className="mx-auto h-8 w-8 text-zinc-700 transition-transform duration-300 group-hover:scale-125 dark:text-zinc-300" />
                <h3 className="mt-4 text-sm font-semibold text-zinc-900 dark:text-white">
                  {cert.name}
                </h3>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {cert.issuerUrl ? (
                    <LinkPreview url={cert.issuerUrl} className={KEYWORD_LINK}>
                      {cert.issuer}
                    </LinkPreview>
                  ) : (
                    cert.issuer
                  )}
                </p>
                <p className="mt-1 font-mono text-xs text-zinc-700 dark:text-zinc-300">
                  {cert.date}
                </p>
                {cert.url && cert.url.startsWith("/") && (
                  // Local file (PDF): a screenshot preview can't render it, so link straight to it.
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block rounded-full border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-900 hover:text-white dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-white dark:hover:text-zinc-900"
                  >
                    {t.ui.viewCredential}
                  </a>
                )}
                {cert.url && !cert.url.startsWith("/") && (
                  <LinkPreview
                    url={cert.url}
                    className="mt-3 inline-block rounded-full border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-900 hover:text-white dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-white dark:hover:text-zinc-900"
                  >
                    {t.ui.viewCredential}
                  </LinkPreview>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* GLOBAL COMMUNICATOR (globe) */}
      <section className="relative overflow-hidden px-4 py-24 sm:py-28">
        <Aurora />
        <Reveal>
          <SectionHeading
            eyebrow={t.sections.whereFrom.eyebrow}
            title={t.sections.whereFrom.title}
          >
            {t.sections.whereFrom.intro}
          </SectionHeading>
        </Reveal>

        <Reveal delay={80}>
          <div className="mx-auto mt-12 h-[300px] w-full max-w-md sm:h-[360px]">
            <GlobeViz className="h-full w-full" />
          </div>
          <p className="mt-2 text-center text-xs font-mono uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
            {t.globeCaption}
          </p>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-3">
          {whereFrom.map((item, i) => (
            <Reveal key={item.title} delay={i * 120}>
              <div
                className={cn(
                  NEUMORPHIC,
                  "group h-full p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-zinc-500/20",
                )}
              >
                <div
                  className="float-slow mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-700/10 text-zinc-700 dark:bg-zinc-300/10 dark:text-zinc-300"
                  style={{ animationDelay: `${i * 0.6}s` }}
                >
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-3 font-semibold text-zinc-900 transition-colors group-hover:text-zinc-700 dark:text-white dark:group-hover:text-zinc-300">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <div className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-3">
            {languageBadges.map((lang) => (
              <Badge
                key={lang}
                variant="secondary"
                className="px-4 py-1.5 text-sm shadow-sm transition-transform hover:scale-110"
              >
                {lang}
              </Badge>
            ))}
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-200 px-4 py-12 dark:border-zinc-800">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-semibold text-zinc-900 dark:text-white">
              Santiago Aguilar Mello
            </p>
            <p className="flex items-center justify-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400 sm:justify-start">
              <MapPin className="h-3.5 w-3.5" />
              {t.footer.location}
            </p>
            <p className="mt-1 flex items-center justify-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400 sm:justify-start">
              <BadgeCheck className="h-3.5 w-3.5" />
              {t.footer.citizenship}
            </p>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={MAILTO_URL}
              aria-label="Email Santiago"
              className="text-zinc-500 transition-all hover:-translate-y-1 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300"
            >
              <Mail className="h-5 w-5" />
            </a>
            <LinkPreview
              url={GITHUB_URL}
              className="text-zinc-500 transition-all hover:-translate-y-1 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300"
            >
              <GithubMark className="h-5 w-5" />
              <span className="sr-only">GitHub profile</span>
            </LinkPreview>
            <LinkPreview
              url={LINKEDIN_URL}
              className="text-zinc-500 transition-all hover:-translate-y-1 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300"
            >
              <LinkedinMark className="h-5 w-5" />
              <span className="sr-only">LinkedIn profile</span>
            </LinkPreview>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-zinc-400 dark:text-zinc-600">
          © {new Date().getFullYear()} Santiago Aguilar Mello. {t.footer.builtWith}
        </p>
      </footer>
    </main>
  );
}
