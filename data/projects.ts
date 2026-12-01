export interface Project {
  id: string;
  title: string;
  description: string;
  url: string;
  systemArchitecture: string;
  techTags: string[];
  projectOutcomes: string[];
  category: string;
  /** True when the repository is private — the project is showcased
   *  as a case study here, not as public code. */
  isPrivate?: boolean;
  /** Longer write-up shown on the project's case-study page. */
  longDescription?: string;
  /** Extra points shown on the case-study page. */
  highlights?: string[];
  /** Short card copy for the mobile project grid. */
  cardDescription?: string;
  /** The two tags shown on the mobile project card. */
  cardTags?: [string, string];
  /** Pill label shown on the project card (e.g. "Case Study"). */
  badge?: string;
  /** Colour of the badge pill. */
  badgeTone?: "purple" | "pink" | "teal";
  /** Which design filter pills include this project. */
  filterGroups?: ("live" | "fintech" | "ai-offline")[];
}

export const projectsData: Project[] = [
  {
    id: "campusstay",
    title: "CampusStay",
    description:
      "Live student platform for Ghana campuses — deals, clubs, a daily Campus Brief, and a student feed, built for UMaT students first.",
    url: "https://github.com/BuiltByDennis/CampusStay",
    systemArchitecture: "Next.js Platform + Supabase + Daily Brief Pipeline",
    techTags: ["TypeScript", "Next.js", "Supabase", "PostgreSQL", "Vercel"],
    projectOutcomes: [
      "Live platform used by students, mainly from UMaT",
      "Daily Campus Brief published every morning",
      "Deals, clubs, and feed in one place",
    ],
    category: "education",
    isPrivate: true,
    cardDescription:
      "Live student platform for Ghana campuses — deals, clubs & daily brief.",
    cardTags: ["Next.js", "Supabase"],
    badge: "Case Study",
    badgeTone: "purple",
    filterGroups: ["live"],
    longDescription:
      "CampusStay is my flagship product: a student platform for Ghanaian campuses, built around what students actually check every day — deals, clubs, news, and a feed. The daily Campus Brief is researched and published every morning, and the platform is live in production. The repository is private, so this page is the showcase: what it does, how it is built, and what it has shipped.",
    highlights: [
      "Live in production, deployed on Vercel",
      "Daily Campus Brief — researched, drafted, and published each morning",
      "Deals, clubs, feed, and student programmes in one platform",
      "Audience-first: UMaT coverage is the priority, because most users are from UMaT",
    ],
  },
  {
    id: "amount",
    title: "Amount",
    description:
      "Money-transfer app for Ghana — tap a name, enter an amount, approve with the provider. Own double-entry ledger, no aggregator APIs.",
    url: "https://github.com/BuiltByDennis/Amount",
    systemArchitecture: "Flutter App + NestJS API + Double-Entry Ledger",
    techTags: ["Flutter", "Dart", "NestJS", "TypeScript", "PostgreSQL", "Supabase"],
    projectOutcomes: [
      "Phases 0–11 shipped: ledger, transfers, savings, multi-send, wallet",
      "317 backend tests and 88 app tests passing",
      "Live on Render in sandbox pilot mode",
    ],
    category: "fintech",
    isPrivate: true,
    cardDescription:
      "Money-transfer app for Ghana with custom double-entry ledger.",
    cardTags: ["Flutter", "NestJS"],
    badge: "Case Study",
    badgeTone: "purple",
    filterGroups: ["live", "fintech"],
    longDescription:
      "Amount is a money-transfer app for Ghana, built the hard way on purpose: its own double-entry ledger, transaction engine, routing, and fees — no Paystack or aggregator APIs. Registration is verified by SMS and bank confirmation, names are confirmed by name enquiry (and never invented), and sends are capped by KYC tier. Real money needs a Bank of Ghana licence, so the app runs on sandbox rails under a partner-led path, and live rollout stays held until after the pilot. The repository is private, so this page is the showcase.",
    highlights: [
      "Balanced-posting ledger with an append-only journal; failed disbursements refund in full",
      "Transfer state machine with 15-minute expiry, idempotency keys, and tier/daily limits",
      "Scheduled savings, personal wallet, and multi-send (up to 10 recipients, one PIN approval)",
      "317 backend tests and 88 app tests passing; live on Render in sandbox pilot mode",
      "Real-money rollout held until after the pilot — sandbox rails only for now",
    ],
  },
  {
    id: "ca",
    title: "CA",
    description:
      "Offline e-receipt app — scan to receive a receipt that is signed and verified entirely offline. No account, no connection needed to trust it.",
    url: "https://github.com/BuiltByDennis/CA",
    systemArchitecture: "Flutter App + Ed25519 Offline Receipt Verification",
    techTags: ["Flutter", "Dart", "Ed25519", "Offline-First", "Supabase"],
    projectOutcomes: [
      "v0.8.2 — fully offline signed receipts, verified offline",
      "Sellers verified before they can operate",
      "Cloud accounts and backups via Supabase",
    ],
    category: "e-receipts",
    cardDescription:
      "Offline e-receipt app signed & verified with zero connection.",
    cardTags: ["Flutter", "Ed25519"],
    badge: "Offline-First",
    badgeTone: "teal",
    filterGroups: ["ai-offline"],
    longDescription:
      "CA is a scan-to-receive e-receipt app named for the person who inspired it. A seller's receipt is signed with Ed25519 and can be verified on the buyer's phone with no connection at all — the offline trust core is the whole point. Sellers are verified before they operate, and cloud accounts, backups, and the MoMo callback run on Supabase. An admin panel for seller verification is built and ready to deploy.",
    highlights: [
      "Fully offline Ed25519-signed receipts, verified offline",
      "One account, three modes; sellers verified before operating",
      "Admin panel built for seller verification from any phone",
    ],
  },
  {
    id: "vocalbridge",
    title: "VocalBridge / Kasa Me",
    description:
      "On-device personalised speech recognition for people with atypical speech — a persistent personal speech model that learns how one person speaks.",
    url: "https://github.com/BuiltByDennis/VocalBridge",
    systemArchitecture: "Flutter App + On-Device Speech Model + Lab API / Khaya AI",
    techTags: ["Flutter", "Dart", "Speech Recognition", "Twi", "Ewe", "Accessibility"],
    projectOutcomes: [
      "Hackathon-ready for the University of Ghana HCI Lab",
      "Twi and Ewe opened, with native-speaker review",
      "WCAG sight-accessibility across the app",
    ],
    category: "accessibility",
    cardDescription:
      "On-device personalized speech recognition for Twi & Ewe.",
    cardTags: ["Flutter", "On-Device AI"],
    badge: "Accessible AI",
    badgeTone: "pink",
    filterGroups: ["ai-offline"],
    longDescription:
      "VocalBridge (Kasa Me) is personalised speech recognition for people with atypical speech: a persistent personal model that learns how a specific person speaks, while remaining completely on-device. It runs on the University of Ghana HCI Lab API by default, with Khaya AI selectable, and Twi and Ewe are opened for Ghanaian languages. Accessibility is a standing rule for the app — WCAG sight-accessibility holds across all UI, including TalkBack support.",
    highlights: [
      "On-device personal speech model — audio stays on the phone",
      "Twi and Ewe support, with native review pending",
      "Built for the University of Ghana HCI Lab hackathon",
      "WCAG accessibility across the app, including TalkBack",
    ],
  },
  {
    id: "kea-parrot",
    title: "Kea Parrot",
    description:
      "Web-first social discovery PWA — the newest project, started November 2026.",
    url: "https://github.com/BuiltByDennis/kea-parrots",
    systemArchitecture: "Web-First PWA + Supabase",
    techTags: ["TypeScript", "PWA", "Supabase", "PostgreSQL"],
    projectOutcomes: [
      "Newest project — started November 2026",
      "Web-first social discovery experience",
    ],
    category: "social",
    cardDescription: "Web-first social discovery PWA — the newest project.",
    cardTags: ["TypeScript", "PWA"],
    badge: "Social",
    badgeTone: "purple",
    filterGroups: [],
    longDescription:
      "Kea Parrot is my newest project, started in November 2026: a web-first social discovery PWA. It is early — this page will grow as the product does, and I am not claiming users or traction it does not have yet.",
    highlights: [
      "Started November 2026 — the newest project in the portfolio",
      "Web-first PWA, built on Supabase",
    ],
  },
  {
    id: "agent-guard",
    title: "Agent-guard",
    description:
      "AI-agent guardrail proxy — deterministic boundaries, a PII firewall, and a cost kill-switch between agents and the tools they can call.",
    url: "https://github.com/BuiltByDennis/Agent-guard",
    systemArchitecture: "FastAPI Guardrail Proxy + Postgres / Redis + Next.js Console",
    techTags: ["Python", "FastAPI", "PostgreSQL", "Redis", "Next.js", "AI Safety"],
    projectOutcomes: [
      "Phase 0 and Phase 1 shipped: tenant isolation, health checks, CI",
      "Full production audit completed",
      "Agent API-key auth, PII firewall, cost-velocity kill switch",
    ],
    category: "ai-safety",
    cardDescription:
      "AI-agent guardrail proxy — deterministic boundaries and a cost kill-switch.",
    cardTags: ["Python", "FastAPI"],
    badge: "AI Safety",
    badgeTone: "pink",
    filterGroups: ["ai-offline"],
    longDescription:
      "Agent-guard is an AI-agent guardrail proxy: agents call tools through it, and it enforces deterministic boundaries — API-key auth per agent, a regex PII firewall, telemetry, and a cost-velocity kill switch. It went through a full production audit, and Phase 0 and Phase 1 (tenant isolation, liveness/readiness checks, CI) are done. It is the project that most directly connects to the open-source agent-safety work I want to contribute to.",
    highlights: [
      "Agent API-key auth, PII firewall, and cost-velocity kill switch",
      "Tenant-isolated data with row-level security",
      "Full production audit completed; Phase 0 and Phase 1 shipped",
    ],
  },
];

export function getProjectById(id: string): Project | undefined {
  return projectsData.find((project) => project.id === id);
}
