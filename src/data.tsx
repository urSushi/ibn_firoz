import {
  Briefcase,
  Users,
  Award,
  Globe,
  GraduationCap,
  Palette,
  Camera,
  Code2,
  ContactRound,
  Monitor,
  ShoppingCart,
  Utensils,
} from "lucide-react"

/* ── Roles (animated header) ─────────────────────────────── */

export const ROLES = [
  "UI/UX Designer",
  "Graphics Designer",
  "Digital Creator",
  "UI/UX AI Intern",
  "Prompt Writer",
]

/* ── Ticker bar items ────────────────────────────────────── */

export const TICKER_ITEMS = [
  "ICE Undergraduate at BUP",
  "UI/UX AI Intern at FlyRank AI",
  "VP (Administration) at BUP Robotics Club",
  "Assistant General Secretary at BUP InfoTech Club",
  "Graphic Design",
  "Photography",
  "Team Leadership",
  "Team Management",
  "Public Speaking",
]

/* ── Languages ───────────────────────────────────────────── */

export const LANGS = [
  {
    n: "Bangla",
    l: "Native",
    p: 100,
    c: "var(--accent)",
    country: "Bangladesh",
    flag: "🇧🇩",
    location: "Dhaka",
    lat: 23.8103,
    lon: 90.4125,
  },
  {
    n: "English",
    l: "Fluent",
    p: 100,
    c: "var(--accent2)",
    country: "United Kingdom",
    flag: "🇬🇧",
    location: "London",
    lat: 51.5074,
    lon: -0.1278,
  },
  {
    n: "Hindi",
    l: "Fluent",
    p: 100,
    c: "var(--green)",
    country: "India",
    flag: "🇮🇳",
    location: "New Delhi",
    lat: 28.6139,
    lon: 77.209,
  },
  {
    n: "Japanese",
    l: "Basic",
    p: 38,
    c: "var(--amber)",
    country: "Japan",
    flag: "🇯🇵",
    location: "Tokyo",
    lat: 35.6762,
    lon: 139.6503,
  },
  {
    n: "German",
    l: "Basic",
    p: 32,
    c: "var(--accent)",
    country: "Germany",
    flag: "🇩🇪",
    location: "Berlin",
    lat: 52.52,
    lon: 13.405,
  },
]

/* ── Skills ──────────────────────────────────────────────── */

export const SKILL_CATS = [
  {
    title: "UI/UX & Design",
    icon: <Palette size={20} />,
    c: "var(--accent)",
    skills: [
      "Figma",
      "Canva",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "UX Research",
    ],
  },
  {
    title: "Media & Content",
    icon: <Camera size={20} />,
    c: "var(--accent2)",
    skills: [
      "Photography",
      "Videography",
      "CapCut",
      "InShot",
      "Content Creation",
    ],
  },
  {
    title: "Technology",
    icon: <Code2 size={20} />,
    c: "var(--amber)",
    skills: [
      "React",
      "TypeScript",
      "JavaScript",
      "HTML & CSS",
      "Node.js & Express",
      "Python & Flask",
      "SQL",
      "MATLAB",
      "Microsoft Office",
      "Google Forms",
    ],
  },
  {
    title: "Leadership",
    icon: <Users size={20} />,
    c: "var(--green)",
    skills: [
      "Team Leadership",
      "Public Speaking",
      "Event Management",
      "Mentoring",
      "Communication",
    ],
  },
]

/* ── Experience ──────────────────────────────────────────── */

export type ExpEntry = {
  role: string
  org: string
  orgHref?: string
  period: string
  type: string
  category: "Internship" | "Clubs" | "Campus Ambassador"
  icon: React.ReactNode
  c: string
  desc: string
  responsibilities: string[]
  tags: string[]
}

export const EXP: ExpEntry[] = [
  {
    role: "UI/UX AI Intern",
    org: "FlyRank AI",
    orgHref: "https://internship.flyrank.ai/",
    period: "Jun 2026 — Present",
    type: "Internship",
    category: "Internship",
    icon: <Briefcase size={13} />,
    c: "var(--accent)",
    desc: "Contributing to AI-powered design solutions, crafting intuitive user interfaces, and integrating design thinking with artificial intelligence workflows to build next-generation marketing tools.",
    responsibilities: [
      "Designed and prototyped user interfaces for AI-driven marketing tools serving global clients",
      "Conducted usability testing and iterative UX research to optimize product flows",
      "Collaborated closely with engineers to deliver accessible, responsive UI components",
    ],
    tags: ["Figma", "UX Research", "Prototyping", "AI Tools", "UI Design"],
  },
  {
    role: "Vice President (Administration)",
    org: "BUP Robotics Club",
    orgHref: "https://www.facebook.com/share/1FTEHmPRYd/?mibextid=wwXIfr",
    period: "Jun 2026 — Present",
    type: "Leadership",
    category: "Clubs",
    icon: <Users size={13} />,
    c: "var(--accent2)",
    desc: "Overseeing internal operations, coordinating logistics, and managing daily functions for one of BUP's most active student technical societies with 200+ active members.",
    responsibilities: [
      "Managed administrative workflows, documentation, and cross-team coordination",
      "Organized intra-university robotics competitions, workshops, and STEM outreach events",
      "Supervised a team of 12 executive members across multiple project verticals",
    ],
    tags: ["Administration", "Team Management", "Event Planning", "Leadership"],
  },
  {
    role: "Assistant General Secretary",
    org: "BUP InfoTech Club",
    orgHref: "https://www.facebook.com/share/1CwMcQAPBw/?mibextid=wwXIfr",
    period: "Aug 2026 — Present",
    type: "Leadership",
    category: "Clubs",
    icon: <Users size={13} />,
    c: "var(--amber)",
    desc: "Supporting executive leadership in driving tech-forward student initiatives, managing administrative communication, and fostering innovation within the campus technology community.",
    responsibilities: [
      "Coordinated between club departments to ensure smooth execution of tech events",
      "Drafted official correspondence, meeting minutes, and member communications",
      "Assisted in organizing national-level hackathons and tech symposiums",
    ],
    tags: [
      "Communication",
      "Organization",
      "Event Coordination",
      "Tech Community",
    ],
  },
  {
    role: "Former Advisor",
    org: "MCPSC Drum Club",
    orgHref: "https://www.facebook.com/mcpscdrumclub",
    period: "2022 — 2023",
    type: "Advisory",
    category: "Clubs",
    icon: <Award size={13} />,
    c: "var(--green)",
    desc: "Provided strategic guidance and mentorship to club leadership and members, helping foster a culture of creative expression through rhythm, music, and collaborative performance.",
    responsibilities: [
      "Mentored junior members on percussion techniques and stage performance",
      "Advised on club strategy, event programming, and inter-school collaborations",
      "Supported the club in achieving recognition at national school arts festivals",
    ],
    tags: ["Mentorship", "Creative Arts", "Advisory", "Music"],
  },
  {
    role: "Campus Ambassador",
    org: "InFlow",
    period: "2025 — Present",
    type: "Ambassador",
    category: "Campus Ambassador",
    icon: <Globe size={13} />,
    c: "var(--accent)",
    desc: "Actively representing InFlow at Bangladesh University of Professionals, driving student engagement, promoting programs, and building a vibrant campus community around the platform.",
    responsibilities: [
      "Promoted InFlow programs across campus through events, social media, and peer outreach",
      "Recruited and onboarded new student members, growing campus presence significantly",
      "Facilitated workshops and info sessions to connect students with InFlow opportunities",
    ],
    tags: ["Community Building", "Outreach", "Brand Ambassador", "Marketing"],
  },
  {
    role: "Former Campus Ambassador",
    org: "Prohora",
    period: "2021 — 2022",
    type: "Ambassador",
    category: "Campus Ambassador",
    icon: <Globe size={13} />,
    c: "var(--lavender)",
    desc: "Represented Prohora as a campus advocate, driving student awareness and participation in career development and youth empowerment initiatives across BUP.",
    responsibilities: [
      "Organized and hosted Prohora-sponsored career workshops and networking sessions",
      "Created campus-level awareness campaigns for youth development programs",
      "Acted as the primary liaison between Prohora headquarters and BUP student community",
    ],
    tags: [
      "Advocacy",
      "Career Development",
      "Youth Empowerment",
      "Campus Outreach",
    ],
  },
  {
    role: "Former Campus Ambassador",
    org: "Bangladesh Youth Enthusiast",
    period: "2021 — 2022",
    type: "Ambassador",
    category: "Campus Ambassador",
    icon: <Globe size={13} />,
    c: "var(--amber)",
    desc: "Championed Bangladesh Youth Enthusiast's mission at BUP by driving student participation in community development and national youth leadership programs.",
    responsibilities: [
      "Mobilized student volunteers for national community development initiatives",
      "Represented the organization at inter-university youth summits and conferences",
      "Built relationships between BUP students and the broader national youth network",
    ],
    tags: [
      "Youth Leadership",
      "Community Development",
      "Volunteer Coordination",
      "Networking",
    ],
  },
]

/* ── Projects ────────────────────────────────────────────── */

export const PROJECTS = [
  {
    name: "Smart BUP Cafeteria",
    icon: <Utensils size={22} />,
    c: "var(--accent)",
    desc: "A campus dining system for Bangladesh University of Professionals. Students can browse menus, check queue times, and place pickup orders, while staff can track orders and manage inventory.",
    tags: ["React", "Express", "PostgreSQL"],
    href: "https://github.com/urSushi/Smart-BUP-Cafeteria-Management-Digital-Ordering-System",
  },
  {
    name: "MeritSphere",
    icon: <GraduationCap size={22} />,
    c: "var(--accent2)",
    desc: "A scholarship platform that helps students compare opportunities, check eligibility, prepare documents, and track deadlines and application progress.",
    tags: ["React", "TypeScript", "Express", "Prisma", "SQLite"],
    href: "https://github.com/urSushi/MeritSphere",
  },
  {
    name: "ibn.firoz",
    icon: <Monitor size={22} />,
    c: "var(--accent)",
    desc: "My responsive personal portfolio, with light and dark themes, an interactive language globe, a project showcase, and a certification gallery.",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    href: "https://github.com/urSushi/ibn.firoz",
    demo: "https://ibn-firoz.vercel.app",
  },
  {
    name: "NFC Smart Contact",
    icon: <ContactRound size={22} />,
    c: "var(--accent2)",
    desc: "A mobile-first contact and lost-and-found page designed for NFC tags. It gives finders quick access to calling, WhatsApp, location sharing, and a downloadable contact card.",
    tags: ["HTML", "CSS", "JavaScript", "NFC"],
    href: "https://github.com/urSushi/nfc-contact",
  },
  {
    name: "TechGear",
    icon: <ShoppingCart size={22} />,
    c: "var(--accent2)",
    desc: "A multi-page storefront prototype built for a Web Technology lab, with product listings, categories, and offers for technology products.",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    href: "https://github.com/urSushi/Web-Technology-Lab-Task--TechGear",
  },
  {
    name: "CrisisAssist",
    icon: <Globe size={22} />,
    c: "var(--accent)",
    desc: "A disaster recovery and crisis management web app with emergency alerts, shelter management, donations, rescue-team coordination, and role-based dashboards.",
    tags: ["Python", "Flask", "MySQL"],
    href: "https://github.com/urSushi/CrisisAssist-DBMS-Project",
  },
  {
    name: "IIR Butterworth Filter",
    icon: <Code2 size={22} />,
    c: "var(--accent2)",
    desc: "A MATLAB experiment that uses a sixth-order IIR Butterworth low-pass filter to reduce noise in audio, then evaluates the result with signal-to-noise ratio and error metrics.",
    tags: ["MATLAB", "Signal Processing", "Audio Denoising"],
    href: "https://github.com/urSushi/Digital-Signal-Processing-Project-IIR-Filter-Design-",
  },
  {
    name: "CPU Scheduling Simulator",
    icon: <Briefcase size={22} />,
    c: "var(--accent)",
    desc: "An interactive simulator for comparing FCFS, SJF, SRTF, Priority, and Round Robin scheduling through Gantt charts, ready-queue timelines, and performance metrics.",
    tags: ["Python", "Flask", "Operating Systems"],
    href: "https://github.com/urSushi/Operating-System-Project-CPU-Scheduling-",
  },
]

/* ── Education ───────────────────────────────────────────── */

export const EDU = [
  {
    d: "BSc, Information & Communication Engineering",
    s: "Bangladesh University of Professionals",
    p: "2022 — Present",
    n: "Currently Studying",
    href: "https://bup.edu.bd/",
    icon: <GraduationCap size={17} />,
  },
  {
    d: "Higher Secondary Certificate (HSC)",
    s: "Mirpur Cantonment Public School & College",
    p: "2020 — 2021",
    n: "GPA 5.00 / 5.00",
    href: "https://mcpsc.edu.bd/",
    icon: <GraduationCap size={17} />,
  },
  {
    d: "Secondary School Certificate (SSC)",
    s: "Monipur High School & College",
    p: "2020",
    n: "GPA 5.00 / 5.00",
    href: "https://mubc.edu.bd/",
    icon: <GraduationCap size={17} />,
  },
]

import certAIInterview from "@/imports/certificate-AI_Interview_Simulator.jpg"
import certAiCareerEdge from "@/imports/certificate-ai-career-edge.jpg"
import certAiPoweredAnalytics from "@/imports/certificate-ai-powered-analytics.jpg"
import certAiHacksCV from "@/imports/certificate-ai-hacks-for-a-winning-cv.jpg"
import certAiPoweredComm from "@/imports/certificate-ai-powered-communication.jpg"
import certAiProAptitude from "@/imports/certificate-ai-pro-aptitude-hacks.jpg"
import certAiSuperPres from "@/imports/certificate-aisuperpresentations.jpg"
import certBuildAts from "@/imports/certificate-build-ats-winning-cv.jpg"
import certBuildFuture from "@/imports/certificate-build-your-future-before-graduation.jpg"
import certCommunicateConf from "@/imports/certificate-communicate-with-confidence.jpg"
import certCrackHiringGame from "@/imports/certificate-crack-the-hiring-game.jpg"
import certCrackNextJob from "@/imports/certificate-crack-your-next-job-with-ai.jpg"
import certDataAnalyticsAiEra from "@/imports/certificate-data-analytics-in-the-ai-era.jpg"
import certDataFound from "@/imports/certificate-data-foundations-with-ai.jpg"
import certDesignSystemFigma from "@/imports/certificate-design-system-in-figma.jpg"
import certExcelMastery from "@/imports/certificate-excel-mastery.jpg"
import certImpactfulPresentations from "@/imports/certificate-impactful-presentations.jpg"
import certInsightsInfluence from "@/imports/certificate-from-insights-to-influence.jpg"
import certNetworkSmarterAI from "@/imports/certificate-network-smarter-with-ai.jpg"
import certPersonalBranding from "@/imports/certificate-personal-branding-in-ai-era.jpg"
import certPromptEngineering from "@/imports/certificate-prompt-engineering.jpg"
import certTestHacks from "@/imports/certificate-test-hacks-to-get-hired.jpg"
import certTurnIdeasIntoImpact from "@/imports/certificate-turn-ideas-into-impact.jpg"
import certZeroCode from "@/imports/certificate-zero-code-app-at-vibe-coding.jpg"
import certCriticalInfrastructure from "@/imports/certificate-introduction-to-critical-infrastructure-protection.jpg"
import certCybersecurityCareerProspects from "@/imports/certificate-cybersecurity-career-prospects.jpg"
import cert4vbo from "@/imports/certificate-4vbo72o5owu8-1784135153.jpg"
import certAy54 from "@/imports/certificate-ay544p6vqz6s-1783886205.jpg"
import certCa8s from "@/imports/certificate-ca8sbfvpipc5-1784359453.jpg"
import certFh3t from "@/imports/certificate-fh3tush3yhza-1784243701.jpg"
import certMaxg from "@/imports/certificate-maxgybw8wncb-1784137424.jpg"
import certRpin from "@/imports/certificate-rpind6pcmzen-1784220682.jpg"
import certY9bv from "@/imports/certificate-y9bvpnpynatm-1784244537.jpg"
import certZasd from "@/imports/certificate-zasdu5quiqkv-1784222153.jpg"
import certDataSolution360 from "@/imports/certificate-data-solution-360-p2e.jpg"
import certExcelEssentialsP2E from "@/imports/certificate-excel-essentials-workplace-productivity-p2e.jpg"
import certCognitiveEmpowermentP2E from "@/imports/certificate-unleashing-cognitive-empowerment-p2e.jpg"
import certWorkplaceCommunicationP2E from "@/imports/certificate-workplace-communication-essentials-p2e.jpg"

export type Cert = {
  title: string
  issuer: string
  coIssuers?: string[]
  bg: string
  accent: string
  pdf: string
}

export const CERTS: Cert[] = [
  /* ── Anthropic ───────────────────────────────────────────── */
  {
    title: "AI Fluency for Nonprofits",
    issuer: "Anthropic",
    coIssuers: ["GivingTuesday"],
    bg: "#d4f5e9",
    accent: "#1a7a56",
    pdf: certY9bv,
  },
  {
    title: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic",
    coIssuers: [
      "University College Cork",
      "Ringling College",
      "Higher Education Authority",
      "National Forum",
    ],
    bg: "#c8e6c9",
    accent: "#2e7d32",
    pdf: certAy54,
  },
  {
    title: "Claude 101",
    issuer: "Anthropic",
    bg: "#f5f0e8",
    accent: "#7a5c2e",
    pdf: cert4vbo,
  },
  {
    title: "Claude Code 101",
    issuer: "Anthropic",
    bg: "#1a2e22",
    accent: "#4caf8a",
    pdf: certMaxg,
  },
  {
    title: "Claude Code in Action",
    issuer: "Anthropic",
    bg: "#1e2d1e",
    accent: "#5dba7d",
    pdf: certFh3t,
  },
  {
    title: "Claude Platform 101",
    issuer: "Anthropic",
    bg: "#dde8f5",
    accent: "#2055a8",
    pdf: certRpin,
  },
  {
    title: "Claude with the Anthropic API",
    issuer: "Anthropic",
    bg: "#e3ecfa",
    accent: "#1c4db5",
    pdf: certCa8s,
  },
  {
    title: "Introduction to Claude",
    issuer: "Anthropic",
    bg: "#ede8f5",
    accent: "#6b3fa0",
    pdf: certZasd,
  },
  /* ── Grameenphone Academy ───────────────────────────────── */
  {
    title: "AI Career Edge",
    issuer: "Grameenphone Academy",
    bg: "#e8f4fd",
    accent: "#0077b6",
    pdf: certAiCareerEdge,
  },
  {
    title: "AI-Powered Analytics",
    issuer: "Grameenphone Academy",
    bg: "#e8f1fd",
    accent: "#2457a7",
    pdf: certAiPoweredAnalytics,
  },
  {
    title: "AI Hacks for a Winning CV",
    issuer: "Grameenphone Academy",
    bg: "#fef3e2",
    accent: "#d4730a",
    pdf: certAiHacksCV,
  },
  {
    title: "AI Interview Simulator",
    issuer: "Grameenphone Academy",
    bg: "#edf7f0",
    accent: "#1a7a44",
    pdf: certAIInterview,
  },
  {
    title: "AI-Powered Communication",
    issuer: "Grameenphone Academy",
    bg: "#f3eefa",
    accent: "#6930c3",
    pdf: certAiPoweredComm,
  },
  {
    title: "AI Pro Aptitude Hacks",
    issuer: "Grameenphone Academy",
    bg: "#fde8f0",
    accent: "#b5184e",
    pdf: certAiProAptitude,
  },
  {
    title: "AI Super Presentations",
    issuer: "Grameenphone Academy",
    bg: "#e8f0fd",
    accent: "#1a4db5",
    pdf: certAiSuperPres,
  },
  {
    title: "Build ATS-Winning CV",
    issuer: "Grameenphone Academy",
    bg: "#fdf5e2",
    accent: "#b58a0a",
    pdf: certBuildAts,
  },
  {
    title: "Build Your Future Before Graduation",
    issuer: "Grameenphone Academy",
    bg: "#fef3e2",
    accent: "#c56a0a",
    pdf: certBuildFuture,
  },
  {
    title: "Communicate with Confidence",
    issuer: "Grameenphone Academy",
    bg: "#e2fdf8",
    accent: "#0a8a72",
    pdf: certCommunicateConf,
  },
  {
    title: "Crack the Hiring Game",
    issuer: "Grameenphone Academy",
    bg: "#fde8f0",
    accent: "#ad2857",
    pdf: certCrackHiringGame,
  },
  {
    title: "Crack Your Next Job with AI",
    issuer: "Grameenphone Academy",
    bg: "#edf7f0",
    accent: "#247348",
    pdf: certCrackNextJob,
  },
  {
    title: "Data Analytics in the AI Era",
    issuer: "Grameenphone Academy",
    bg: "#e8f1fd",
    accent: "#2457a7",
    pdf: certDataAnalyticsAiEra,
  },
  {
    title: "Data Foundations with AI",
    issuer: "Grameenphone Academy",
    bg: "#eaf2ff",
    accent: "#1855cc",
    pdf: certDataFound,
  },
  {
    title: "Design System in Figma",
    issuer: "Grameenphone Academy",
    bg: "#f3eefa",
    accent: "#7048a8",
    pdf: certDesignSystemFigma,
  },
  {
    title: "Excel Mastery",
    issuer: "Grameenphone Academy",
    bg: "#e8f7ed",
    accent: "#217346",
    pdf: certExcelMastery,
  },
  {
    title: "From Insights to Influence",
    issuer: "Grameenphone Academy",
    bg: "#fff1e8",
    accent: "#b95720",
    pdf: certInsightsInfluence,
  },
  {
    title: "Impactful Presentations",
    issuer: "Grameenphone Academy",
    bg: "#eeeafd",
    accent: "#5b45b8",
    pdf: certImpactfulPresentations,
  },
  {
    title: "Network Smarter with AI",
    issuer: "Grameenphone Academy",
    bg: "#e8f4fd",
    accent: "#126b9b",
    pdf: certNetworkSmarterAI,
  },
  {
    title: "Personal Branding in AI Era",
    issuer: "Grameenphone Academy",
    bg: "#f8eefa",
    accent: "#8a3fa0",
    pdf: certPersonalBranding,
  },
  {
    title: "Prompt Engineering",
    issuer: "Grameenphone Academy",
    bg: "#eeeafd",
    accent: "#5b45b8",
    pdf: certPromptEngineering,
  },
  {
    title: "Test Hacks to Get Hired",
    issuer: "Grameenphone Academy",
    bg: "#fff1e8",
    accent: "#b95720",
    pdf: certTestHacks,
  },
  {
    title: "Turn Ideas into Impact",
    issuer: "Grameenphone Academy",
    bg: "#e2fdf8",
    accent: "#0a806c",
    pdf: certTurnIdeasIntoImpact,
  },
  {
    title: "Zero-Code App at Vibe Coding",
    issuer: "Grameenphone Academy",
    bg: "#f0fde8",
    accent: "#2a7a0a",
    pdf: certZeroCode,
  },
  /* ── OPSWAT Academy ─────────────────────────────────────── */
  {
    title: "Introduction to Critical Infrastructure Protection",
    issuer: "OPSWAT Academy",
    bg: "#e8f1fd",
    accent: "#1769aa",
    pdf: certCriticalInfrastructure,
  },
  /* ── ColdCofe Global Tech Community ─────────────────────── */
  {
    title: "Cybersecurity Career Prospects: Roadmap, Preparation & Opportunities",
    issuer: "ColdCofe Global Tech Community",
    bg: "#fff5e6",
    accent: "#9a5c12",
    pdf: certCybersecurityCareerProspects,
  },
  /* ── Data Solution 360- P2E ─────────────────────────────── */
  {
    title: "Data Solution 360- P2E",
    issuer: "Data Solution 360- P2E",
    coIssuers: ["UNICEF GenU", "Passport to Earning"],
    bg: "#fff0e6",
    accent: "#d9580b",
    pdf: certDataSolution360,
  },
  {
    title: "Excel Essentials for Workplace Productivity",
    issuer: "Data Solution 360- P2E",
    coIssuers: ["UNICEF GenU", "Passport to Earning"],
    bg: "#e6f3fb",
    accent: "#0875a5",
    pdf: certExcelEssentialsP2E,
  },
  {
    title: "Unleashing Cognitive Empowerment",
    issuer: "Data Solution 360- P2E",
    coIssuers: ["UNICEF GenU", "Passport to Earning"],
    bg: "#e8f1f8",
    accent: "#15547a",
    pdf: certCognitiveEmpowermentP2E,
  },
  {
    title: "Workplace Communication Essentials",
    issuer: "Data Solution 360- P2E",
    coIssuers: ["UNICEF GenU", "Passport to Earning"],
    bg: "#e8f5ef",
    accent: "#18734b",
    pdf: certWorkplaceCommunicationP2E,
  },
]
