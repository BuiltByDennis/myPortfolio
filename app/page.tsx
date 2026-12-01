"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Sparkles,
  Mail,
  Network,
  TrendingUp,
  WifiOff,
  Zap,
  Code,
  Activity,
  Quote,
} from "lucide-react";
import { FaWhatsapp, FaInstagram, FaXTwitter, FaGithub } from "react-icons/fa6";
import Link from "next/link";
import { ProfileCard } from "@/components/ui/profile-card";
import {
  ProjectsGrid,
  projectFilters,
  type ProjectFilter,
} from "@/components/ui/projects-grid";

function GhanaFlag() {
  return (
    <svg
      viewBox="0 0 24 16"
      className="h-3.5 w-5 rounded-[3px] ring-1 ring-white/20"
      role="img"
      aria-label="Ghana flag"
    >
      <rect width="24" height="5.33" fill="#CE1126" />
      <rect y="5.33" width="24" height="5.33" fill="#FCD116" />
      <rect y="10.66" width="24" height="5.34" fill="#006B3F" />
      <path
        d="M12 5.8l.9 1.9 2.1.3-1.5 1.5.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.5 2.1-.3z"
        fill="#000"
      />
    </svg>
  );
}

const focusAreas = [
  {
    title: "Agentic Workflows",
    description:
      "Designing autonomous multi-agent systems with strict deterministic boundaries and safety guardrails.",
    icon: Network,
    tile: "from-[#8B5CF6] to-[#7C3AED] shadow-[0_8px_24px_rgba(124,58,237,0.45)]",
  },
  {
    title: "Fintech & Platforms",
    description:
      "Building Amount’s double-entry ledger and CampusStay’s live student platform — real products, shipped and running, not demos.",
    icon: TrendingUp,
    tile: "from-[#EC4899] to-[#DB2777] shadow-[0_8px_24px_rgba(236,72,153,0.45)]",
  },
  {
    title: "Offline-First & Accessible",
    description:
      "CA verifies receipts with no connection at all, and VocalBridge keeps speech recognition on-device — built for low-bandwidth, real-world Ghana.",
    icon: WifiOff,
    tile: "from-[#8B5CF6] to-[#7C3AED] shadow-[0_8px_24px_rgba(124,58,237,0.45)]",
  },
  {
    title: "High-Velocity Development",
    description:
      "Utilizing AI-assisted orchestration to drastically collapse the time between abstract concept and live deployment.",
    icon: Zap,
    tile: "from-[#8B5CF6] to-[#7C3AED] shadow-[0_8px_24px_rgba(124,58,237,0.45)]",
  },
];

const skillChips = [
  "Python",
  "TypeScript",
  "React Native",
  "AI Workflows",
  "Flutter",
  "Dart",
];

export default function Home() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isAudioEnabledRef = useRef(false);
  const [filter, setFilter] = useState<ProjectFilter>("all");

  // Sidebar links like /?category=fintech#projects still pre-select a filter.
  // Applied after the first paint so the initial render commits first.
  useEffect(() => {
    const category = new URLSearchParams(window.location.search).get("category");
    if (category !== "fintech" && category !== "ai-safety") return;
    const id = window.setTimeout(() => {
      setFilter(category === "fintech" ? "fintech" : "ai-offline");
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const playBackgroundVideo = async () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !isAudioEnabledRef.current;
    video.volume = isAudioEnabledRef.current ? 1 : 0;

    try {
      await video.play();
    } catch (error) {
      console.warn("Background video autoplay was blocked by the browser:", error);
    }
  };

  const muteBackgroundVideo = () => {
    const video = videoRef.current;
    if (!video) return;

    isAudioEnabledRef.current = false;
    video.muted = true;
    video.volume = 0;
  };

  useEffect(() => {
    const handleEnableAudio = () => {
      isAudioEnabledRef.current = true;
      void playBackgroundVideo();
    };

    const handleMuteAudio = () => {
      muteBackgroundVideo();
    };

    window.addEventListener("enable-audio", handleEnableAudio);
    window.addEventListener("mute-audio", handleMuteAudio);
    void playBackgroundVideo();

    return () => {
      window.removeEventListener("enable-audio", handleEnableAudio);
      window.removeEventListener("mute-audio", handleMuteAudio);
    };
  }, []);

  return (
    <div className="flex flex-col min-h-[calc(100vh-8rem)] justify-center py-12 md:py-24 relative">
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onCanPlay={() => {
          void playBackgroundVideo();
        }}
        onLoadedData={() => {
          void playBackgroundVideo();
        }}
        className="fixed inset-0 w-full h-full object-cover z-[1] opacity-20 md:opacity-30 pointer-events-none"
      >
        <source src="/videos/background1.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Hero Section */}
      <section className="relative z-[2] pointer-events-none w-full max-w-5xl mx-auto space-y-12 min-h-[80vh] flex flex-col justify-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs md:text-sm font-medium animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Sparkles className="w-4 h-4" />
            <span>AI Engineer &amp; Full-Stack Developer</span>
          </div>

          <h1 className="text-[2.6rem] leading-[1.08] md:text-6xl lg:text-7xl font-bold tracking-tight text-white animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150 max-w-4xl">
            Building{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              AI intelligence
            </span>{" "}
            &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              digital experiences
            </span>
          </h1>

          <p className="text-base md:text-xl text-foreground/70 max-w-2xl leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            Developer &amp; Data Science student in Ghana, shipping live
            products — CampusStay, Amount, and CA — with an emphasis on
            AI-driven workflows and software that solves real problems.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500 pointer-events-auto">
          <Link href="#projects" className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#9333EA] via-[#7C3AED] to-[#4F46E5] hover:opacity-90 text-white font-medium rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:shadow-[0_0_30px_rgba(124,58,237,0.55)]">
            Explore Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link href="https://github.com/BuiltByDennis" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-medium rounded-xl transition-all duration-300 flex items-center justify-center gap-2 border border-white/10 glass-panel">
           <FaGithub className="w-5 h-5" />
            View GitHub
          </Link>
        </div>

        {/* Stats / Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mt-16 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-700 pointer-events-auto">
          {[
            { label: "Featured Projects", value: "6", valueClass: "text-2xl md:text-3xl", icon: <Code className="w-4 h-4 text-primary" /> },
            { label: "Live in Production", value: "2", valueClass: "text-2xl md:text-3xl", icon: <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" /> },
            { label: "Platforms", value: "Web • Mobile • API", valueClass: "text-[19px] md:text-2xl", icon: null },
            { label: "Based in", value: "Ghana", valueClass: "text-2xl md:text-3xl", icon: <GhanaFlag /> },
          ].map((stat, i) => (
            <div key={i} className="relative p-5 md:p-6 rounded-2xl glass-panel group hover:bg-white/5 transition-colors border-t border-l border-white/10">
              {stat.icon && (
                <span className="absolute top-4 right-4 flex items-center">{stat.icon}</span>
              )}
              <p className={`${stat.valueClass} font-bold text-white mb-1 group-hover:scale-105 transition-transform origin-left`}>{stat.value}</p>
              <p className="text-[13px] md:text-sm font-medium text-foreground/60 group-hover:text-primary transition-colors">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Me Section */}
      <section className="relative z-10 w-full max-w-6xl mx-auto mt-24 md:mt-32 space-y-8 md:space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-1000">
        <div className="text-center space-y-4 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Me</span>
          </h2>
          <div className="w-24 h-1 rounded-full bg-gradient-to-r from-primary to-accent mx-auto"></div>
        </div>

        {/* Mobile About card (from the design): photo + name + role, bio, skill chips */}
        <div className="lg:hidden rounded-3xl glass-panel border border-white/10 p-6">
          <div className="flex items-center gap-4">
            <img
              src="/profile.jpg"
              alt="Dennis Nyaaba"
              className="w-20 h-20 rounded-full object-cover grayscale ring-2 ring-primary/60 shrink-0"
            />
            <div className="min-w-0">
              <h3 className="text-xl font-bold text-white tracking-tight">Dennis Nyaaba</h3>
              <p className="text-[11px] font-semibold text-primary uppercase tracking-wider mt-1 leading-snug">
                AI Engineer &amp; Full-Stack Developer
              </p>
            </div>
          </div>

          <p className="mt-5 text-[15px] text-foreground/80 leading-relaxed">
            I am a Full-Stack Developer, AI Engineer, and Data Science Student
            based in Ghana. I build scalable, real-world solutions including
            CampusStay (live student platform), Amount (money transfers with
            double-entry ledger), and CA (offline e-receipt app), leveraging
            AI-driven workflows.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {skillChips.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 text-xs font-medium rounded-full bg-white/5 text-slate-300 border border-white/10"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Desktop About layout (unchanged) */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-32">
            {/* Replace /profile.jpg with the actual image uploaded */}
            <ProfileCard
              imageSrc="/profile.jpg"
              name="Dennis Nyaaba"
              role="AI Engineer & Developer"
            />
          </div>

          <div className="lg:col-span-8 space-y-8 glass-panel p-8 md:p-12 rounded-3xl border-t border-l border-white/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors duration-1000"></div>

            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed font-light">
              I am a Full-Stack Developer, AI Engineer, and Data Science Student in Ghana. My current work is CampusStay, a live student platform; Amount, a money-transfer app with its own double-entry ledger; and CA, an offline e-receipt app — alongside VocalBridge, on-device speech recognition for atypical speech, and Agent-guard, a safety layer for AI agents.
            </p>

            <div className="space-y-6 mt-8">
              <h3 className="text-2xl font-semibold text-white">What I Focus On</h3>

              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="w-2 h-2 mt-2.5 rounded-full bg-primary flex-shrink-0 shadow-[0_0_10px_rgba(124,58,237,0.5)]"></div>
                  <p className="text-foreground/70 leading-relaxed">
                    <strong className="text-white font-medium">Agentic Workflows:</strong> Designing autonomous multi-agent systems with strict deterministic boundaries and safety guardrails.
                  </p>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-2 h-2 mt-2.5 rounded-full bg-accent flex-shrink-0 shadow-[0_0_10px_rgba(236,72,153,0.5)]"></div>
                  <p className="text-foreground/70 leading-relaxed">
                    <strong className="text-white font-medium">Fintech & Platforms:</strong> Building Amount&apos;s double-entry ledger and CampusStay&apos;s live student platform — real products, shipped and running, not demos.
                  </p>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-2 h-2 mt-2.5 rounded-full bg-primary flex-shrink-0 shadow-[0_0_10px_rgba(124,58,237,0.5)]"></div>
                  <p className="text-foreground/70 leading-relaxed">
                    <strong className="text-white font-medium">Offline-First & Accessible:</strong> CA verifies receipts with no connection at all, and VocalBridge keeps speech recognition on-device — built for low-bandwidth, real-world Ghana.
                  </p>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-2 h-2 mt-2.5 rounded-full bg-primary flex-shrink-0 shadow-[0_0_10px_rgba(124,58,237,0.5)]"></div>
                  <p className="text-foreground/70 leading-relaxed">
                    <strong className="text-white font-medium">High-Velocity Development:</strong> Utilizing AI-assisted orchestration to drastically collapse the time between abstract concept and live deployment.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <div className="space-y-3 p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/20 transition-colors">
                <h4 className="text-primary font-semibold tracking-wide uppercase text-sm">How I Build</h4>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  Deep technical understanding paired with rapid AI-assisted orchestration (&ldquo;vibe coding&rdquo;) to ship robust products fast.
                </p>
              </div>
              <div className="space-y-3 p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-accent/20 transition-colors">
                <h4 className="text-accent font-semibold tracking-wide uppercase text-sm">Current Focus</h4>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  Shipping CampusStay and Amount in Ghana, while building multi-lingual speech (VocalBridge) and agent safety (Agent-guard) — and contributing to open source along the way.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10">
              <p className="text-foreground/90 font-medium italic text-lg text-center">
                &quot;Whether I am optimizing data pipelines or building end-to-end full-stack platforms, my goal is to build intelligent software that solves tangible operational bottlenecks.&quot;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What I Focus On — mobile section from the design (desktop keeps the panel above) */}
      <section className="lg:hidden relative z-10 w-full max-w-6xl mx-auto mt-16 space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Core Areas</span>
        </div>

        <h2 className="text-[2rem] leading-tight font-bold tracking-tight text-white">
          What I{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            Focus On
          </span>
        </h2>

        <div className="space-y-4 pt-2">
          {focusAreas.map((area) => (
            <div
              key={area.title}
              className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5"
            >
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white ${area.tile}`}
              >
                <area.icon className="w-7 h-7" />
              </div>
              <div className="min-w-0">
                <h3 className="text-[17px] font-bold text-white leading-snug">
                  {area.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-foreground/70">
                  {area.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-sm font-semibold tracking-wide uppercase text-primary">
              How I Build
            </h3>
            <Code className="w-5 h-5 text-primary/80 shrink-0" />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-foreground/70">
            Deep technical understanding paired with rapid AI-assisted
            orchestration (&ldquo;vibe coding&rdquo;) to ship robust products
            fast.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-sm font-semibold tracking-wide uppercase text-accent">
              Current Focus
            </h3>
            <Activity className="w-5 h-5 text-accent/80 shrink-0" />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-foreground/70">
            Shipping CampusStay and Amount in Ghana, while building
            multi-lingual speech (VocalBridge) and agent safety (Agent-guard)
            — and contributing to open source along the way.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-primary/15 to-accent/10 p-6">
          <Quote className="w-7 h-7 text-primary fill-primary/30" />
          <p className="mt-3 text-[15px] leading-relaxed text-foreground/90 italic">
            &ldquo;Whether I am optimizing data pipelines or building
            end-to-end full-stack platforms, my goal is to build intelligent
            software that solves tangible operational bottlenecks.&rdquo;
          </p>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="relative z-10 w-full max-w-7xl mx-auto mt-24 md:mt-32 mb-24 space-y-8 md:space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-1000">
        <div className="text-left md:text-center space-y-4 md:mb-16">
          <div className="flex justify-start md:justify-center">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Portfolio
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Projects</span>
          </h2>
          <div className="w-24 h-1 rounded-full bg-gradient-to-r from-primary to-accent md:mx-auto"></div>
          <p className="text-foreground/60 max-w-2xl md:mx-auto mt-4">
            A selection of my recent work — a live student platform, a fintech app, offline-first mobile apps, accessible speech, and AI safety.
          </p>
        </div>

        {/* Filter pills from the design */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1 pb-1 md:justify-center">
          {projectFilters.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setFilter(option.id)}
              aria-pressed={filter === option.id}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                filter === option.id
                  ? "bg-gradient-to-r from-[#9333EA] to-[#4F46E5] text-white shadow-[0_0_20px_rgba(124,58,237,0.4)]"
                  : "border border-white/10 bg-white/5 text-foreground/70 hover:text-white hover:bg-white/10"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <ProjectsGrid filter={filter} />
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-10 w-full max-w-5xl mx-auto mt-16 mb-24 space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-1000">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Let&apos;s <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Connect</span>
          </h2>
          <div className="w-24 h-1 rounded-full bg-gradient-to-r from-primary to-accent mx-auto"></div>
          <p className="text-foreground/60 max-w-2xl mx-auto mt-4">
            Available for new opportunities and collaborations. Reach out via any of the platforms below!
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-3xl mx-auto">
          {[
            { name: "WhatsApp", icon: FaWhatsapp, href: "https://wa.me/+233594948955", color: "hover:text-[#25D366] hover:border-[#25D366]/50 hover:bg-[#25D366]/10" },
            { name: "Instagram", icon: FaInstagram, href: "https://www.instagram.com/dennistjay/", color: "hover:text-[#E1306C] hover:border-[#E1306C]/50 hover:bg-[#E1306C]/10" },
            { name: "Gmail", icon: Mail, href: "mailto:dennyaaba@gmail.com", color: "hover:text-[#EA4335] hover:border-[#EA4335]/50 hover:bg-[#EA4335]/10" },
            { name: "X (Twitter)", icon: FaXTwitter, href: "https://x.com/_Dennyspark", color: "hover:text-white hover:border-white/50 hover:bg-white/10" }
          ].map((social, i) => (
            <a
              key={i}
              href={social.href}
              className={`flex flex-col items-center gap-3 p-6 w-full rounded-2xl glass-panel border border-white/5 transition-all duration-300 group ${social.color}`}
            >
              <social.icon className="w-8 h-8 text-foreground/50 group-hover:scale-110 transition-transform duration-300" />
              <span className="text-sm font-medium text-foreground/70 group-hover:text-current">{social.name}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
