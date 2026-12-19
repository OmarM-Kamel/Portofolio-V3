import React, { useEffect, useRef, useState } from "react";
import {
  Code2,
  Rocket,
  Terminal,
  Globe,
  Server,
  Briefcase,
  Sparkles,
  Cpu,
  Layers,
  Zap,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

// ============================================
// DEFAULT DATA (5-CARD JOURNEY: 2022 -> 2026)
// ============================================

const DEFAULT_STATS = [
  {
    value: "5+",
    label: "Years",
    sublabel: "Coding Journey",
    icon: Code2,
  },
  {
    value: "Full",
    label: "Stack & AI",
    sublabel: "Engineering",
    icon: Cpu,
  },
  {
    value: "Live",
    label: "Client &",
    sublabel: "Company Sites",
    icon: Briefcase,
  },
  {
    value: "2026",
    label: "AI-Powered",
    sublabel: "Web Apps",
    icon: Sparkles,
  },
];

const DEFAULT_MILESTONES = [
  {
    id: "foundations-2022",
    year: "2022",
    title: "Computer & Programming Foundations",
    subtitle: "The Starting Spark",
    tag: "Python & Core Logic",
    accent: "#38BDF8", // Cyan
    icon: Terminal,
    bullets: [
      "Learned core computer fundamentals & how systems work",
      "Mastered programming basics, logic & problem-solving",
      "Started coding with Python and writing my first scripts",
      "Built a clear mental model of software & algorithms",
    ],
    summary:
      "Where everything began—turning curiosity into code, understanding computing fundamentals, and taking my first real steps with Python.",
    sideNote: {
      icon: Zap,
      text: "Discovering how software thinks and laying a solid foundation in Python.",
    },
  },
  {
    id: "web-dev-2023",
    year: "2023",
    title: "Entering Web Development",
    subtitle: "Front-End & UI Basics",
    tag: "HTML • CSS • JS",
    accent: "#22D3EE", // Sky Cyan
    icon: Globe,
    bullets: [
      "Dove into Web Development & modern browser fundamentals",
      "Learned layout structure, styling & interactive UI",
      "Built my first simple, responsive websites from scratch",
      "Turned static concepts into live pages people can use",
    ],
    summary:
      "Stepping into the web ecosystem and discovering the craft of designing and building clean, functional websites from the ground up.",
    sideNote: {
      icon: Layers,
      text: "Bringing ideas to life in the browser—one clean interface at a time.",
    },
  },
  {
    id: "backend-growth-2024",
    year: "2024",
    title: "Leveling Up & Back-End Skills",
    subtitle: "Architecture & Deeper Learning",
    tag: "Back-End & APIs",
    accent: "#A855F7", // Purple
    icon: Server,
    bullets: [
      "Expanded beyond the front-end into server-side logic",
      "Learned how to build solid, reliable back-end systems",
      "Worked with APIs, databases & structured data flows",
      "Upgraded my learning habits, code quality & debugging",
    ],
    summary:
      "A year of serious technical growth—moving from simple pages to building capable back-end logic and learning like an engineer.",
    sideNote: {
      icon: TrendingUp,
      text: "Sharpening my craft, connecting front-end to back-end, and leveling up.",
    },
  },
  {
    id: "freelance-pro-2025",
    year: "2025",
    title: "Freelancing & Company Websites",
    subtitle: "Real-World Production Projects",
    tag: "Freelance & Clients",
    accent: "#EC4899", // Pink
    icon: Briefcase,
    bullets: [
      "Built real, production-grade & professional web projects",
      "Started working as a Freelance Web Developer",
      "Designed and delivered live websites for companies",
      "Handled client requirements, polish & real deployments",
    ],
    summary:
      "Transitioning from practice to production—shipping high-craft websites for real businesses and thriving as a web freelancer.",
    sideNote: {
      icon: Rocket,
      text: "Shipping real products for real companies—turning skills into impact.",
    },
  },
  {
    id: "ai-ml-2026",
    year: "2026",
    title: "AI, Machine Learning & Smart Web",
    subtitle: "Building AI Models & Intelligent Apps",
    tag: "AI & ML Powered",
    accent: "#C084FC", // Soft Orchid
    icon: Sparkles,
    bullets: [
      "Exploring Artificial Intelligence & Machine Learning",
      "Building and training custom AI models hands-on",
      "Integrating AI models directly into modern websites",
      "Creating intelligent, next-gen web experiences",
    ],
    summary:
      "Combining full-stack web engineering with AI & Machine Learning—building custom AI models and powering real websites with them.",
    sideNote: {
      icon: Cpu,
      text: "Merging web craft with AI intelligence to build what comes next.",
    },
  },
];

// ============================================
// DYNAMIC WAVY SVG SPINE GENERATOR
// ============================================

function buildWavyPath(segments) {
  const stepH = 100;
  const totalH = segments * stepH;
  let d = `M 50 0`;

  for (let i = 0; i < segments; i++) {
    const y0 = i * stepH;
    const yMid = y0 + stepH * 0.5;
    const y1 = y0 + stepH;
    const dir = i % 2 === 0 ? -1 : 1;
    const ctrlX = 50 + dir * 24;

    d += ` C ${ctrlX} ${y0 + 22}, ${ctrlX} ${yMid - 14}, 50 ${yMid}`;
    d += ` C ${50 - dir * 18} ${yMid + 16}, ${50 - dir * 18} ${y1 - 20}, 50 ${y1}`;
  }

  return { d, totalH };
}

// ============================================
// MAIN COMPONENT (TRANSPARENT BG, CLEAN GLASS)
// ============================================

export default function JourneyTimelineSection({
  stats = DEFAULT_STATS,
  milestones = DEFAULT_MILESTONES,
  className = "",
}) {
  const timelineRef = useRef(null);
  const activePathRef = useRef(null);
  const glowPathRef = useRef(null);
  const tipGroupRef = useRef(null);
  const mobileBarRef = useRef(null);
  const itemRefs = useRef([]);

  const [revealed, setRevealed] = useState(() => new Set());
  const [activeIndex, setActiveIndex] = useState(-1);

  const { d: wavePathD, totalH } = buildWavyPath(milestones.length);

  // Repeating smooth scroll reveal
  useEffect(() => {
    const elements = itemRefs.current.filter(Boolean);
    if (!("IntersectionObserver" in window)) {
      setRevealed(new Set(milestones.map((m) => m.id)));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.dataset.revealId;
          if (!id) return;
          setRevealed((prev) => {
            const next = new Set(prev);
            if (entry.isIntersecting) next.add(id);
            else next.delete(id);
            return next;
          });
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [milestones]);

  // Stabilized, lerped 60fps scroll-linked wavy spine
  useEffect(() => {
    const container = timelineRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let pathLen = 1000;
    if (activePathRef.current) {
      const measured = activePathRef.current.getTotalLength();
      if (measured > 0) pathLen = measured;
      activePathRef.current.style.strokeDasharray = `${pathLen}`;
      if (glowPathRef.current) {
        glowPathRef.current.style.strokeDasharray = `${pathLen}`;
      }
    }

    let targetProgress = 0;
    let currentProgress = 0;
    let rafId = null;
    let lastActiveBucket = -1;

    const computeTarget = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.76;
      const end = vh * 0.22;
      const totalDist = Math.max(rect.height + start - end, 1);
      const traveled = start - rect.top;
      targetProgress = Math.max(0, Math.min(1, traveled / totalDist));
    };

    const applyProgress = (p) => {
      const offset = pathLen * (1 - p);

      if (activePathRef.current) {
        activePathRef.current.style.strokeDashoffset = `${offset}`;
      }
      if (glowPathRef.current) {
        glowPathRef.current.style.strokeDashoffset = `${offset}`;
      }
      if (mobileBarRef.current) {
        mobileBarRef.current.style.transform = `scaleY(${p})`;
      }

      if (activePathRef.current && tipGroupRef.current) {
        const pt = activePathRef.current.getPointAtLength(pathLen * p);
        tipGroupRef.current.setAttribute(
          "transform",
          `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)})`
        );
        tipGroupRef.current.style.opacity = p > 0.01 ? "1" : "0";
      }

      const bucket = Math.floor(p * milestones.length);
      if (bucket !== lastActiveBucket) {
        lastActiveBucket = bucket;
        setActiveIndex(bucket);
      }
    };

    const tick = () => {
      computeTarget();
      if (prefersReducedMotion) {
        currentProgress = targetProgress;
      } else {
        const diff = targetProgress - currentProgress;
        currentProgress =
          Math.abs(diff) < 0.0008 ? targetProgress : currentProgress + diff * 0.14;
      }
      applyProgress(currentProgress);

      if (Math.abs(targetProgress - currentProgress) >= 0.0008) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    computeTarget();
    currentProgress = targetProgress;
    applyProgress(currentProgress);

    window.addEventListener("scroll", scheduleTick, { passive: true });
    window.addEventListener("resize", scheduleTick, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleTick);
      window.removeEventListener("resize", scheduleTick);
    };
  }, [wavePathD, milestones.length]);

  // Subtle pointer spotlight
  const handlePointerMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty(
      "--mx",
      `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`
    );
    el.style.setProperty(
      "--my",
      `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`
    );
    el.style.setProperty("--mo", "1");
  };

  const handlePointerLeave = (e) => {
    const el = e.currentTarget;
    el.style.setProperty("--mo", "0");
  };

  return (
    <section
      aria-labelledby="journey-heading"
      className={`relative isolate w-full bg-transparent text-slate-100 px-4 py-16 sm:px-6 sm:py-24 lg:px-10 ${className} `}
    >
      <style>{`
        /* Single-Tone, Calm, Professional Glass Card with 360° Even Cyan Shadow */
        .jn-card {
          --mx: 50%;
          --my: 25%;
          --mo: 0;
          position: relative;
          isolation: isolate;
          overflow: hidden;
          border: 1px solid rgba(56, 189, 248, 0.24);
          background-color: rgba(15, 23, 46, 0.80);
          backdrop-filter: blur(24px) saturate(150%);
          -webkit-backdrop-filter: blur(24px) saturate(150%);
          box-shadow:
            0 0 26px 2px rgba(56, 189, 248, 0.24),
            0 0 12px 0 rgba(34, 211, 238, 0.14),
            inset 0 1px 0 rgba(186, 230, 253, 0.14);
          transition:
            transform 380ms cubic-bezier(0.22, 1, 0.36, 1),
            border-color 320ms ease,
            box-shadow 380ms ease,
            background-color 320ms ease;
        }

        /* Subtle Single-Color Pointer Spotlight */
        .jn-card::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background: radial-gradient(
            220px circle at var(--mx) var(--my),
            rgba(56, 189, 248, 0.11),
            transparent 72%
          );
          opacity: var(--mo);
          transition: opacity 240ms ease;
        }

        /* Hover: Richer Solid Glass + Deeper 360° Cyan Shadow */
        .jn-card:hover {
          transform: translateY(-5px) scale(1.01);
          border-color: rgba(56, 189, 248, 0.52);
          background-color: rgba(20, 30, 60, 0.91);
          box-shadow:
            0 0 42px 6px rgba(56, 189, 248, 0.42),
            0 0 18px 2px rgba(34, 211, 238, 0.26),
            inset 0 1px 0 rgba(186, 230, 253, 0.24);
        }

        /* Scroll Reveal Wrapper */
        .jn-reveal {
          will-change: opacity, transform;
          transition:
            opacity 850ms cubic-bezier(0.16, 1, 0.3, 1),
            transform 950ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Continuous Autonomous Floating Animations */
        @keyframes jn-float-a {
          0%, 100% {
            transform: translate3d(0, 0px, 0);
          }
          50% {
            transform: translate3d(0, -13px, 0);
          }
        }

        @keyframes jn-float-b {
          0%, 100% {
            transform: translate3d(0, 0px, 0);
          }
          50% {
            transform: translate3d(0, 12px, 0);
          }
        }

        @keyframes jn-float-pill {
          0%, 100% {
            transform: translate3d(0, 0px, 0);
          }
          50% {
            transform: translate3d(0, -7px, 0);
          }
        }

        .jn-float-a {
          animation: jn-float-a 4.6s ease-in-out infinite;
          will-change: transform;
        }

        .jn-float-b {
          animation: jn-float-b 5.2s ease-in-out infinite;
          will-change: transform;
        }

        .jn-float-pill {
          animation: jn-float-pill 3.8s ease-in-out infinite;
          will-change: transform;
        }

        .jn-float-a:hover,
        .jn-float-b:hover {
          animation-play-state: paused;
        }

        /* Precision Beacon Pulse on Spine */
        @keyframes jn-beacon-ring {
          0%, 100% {
            transform: scale(1);
            opacity: 0.65;
          }
          50% {
            transform: scale(1.45);
            opacity: 0.15;
          }
        }

        .jn-beacon-pulse {
          transform-box: fill-box;
          transform-origin: center;
          animation: jn-beacon-ring 2s ease-in-out infinite;
        }

        /* Glowing Node & Pill Pulse */
        @keyframes jn-pulse {
          0%, 100% {
            box-shadow:
              0 0 10px rgba(56, 189, 248, 0.45),
              0 0 20px rgba(168, 85, 247, 0.25);
          }
          50% {
            box-shadow:
              0 0 16px rgba(56, 189, 248, 0.72),
              0 0 30px rgba(236, 72, 153, 0.4);
          }
        }

        .jn-glow-dot {
          animation: jn-pulse 2.8s ease-in-out infinite;
        }

        /* Animated Gradient Title Text */
        @keyframes jn-gradient-shift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .jn-title-gradient {
          background: linear-gradient(95deg, #38bdf8 0%, #a855f7 48%, #ec4899 100%);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: jn-gradient-shift 6s ease infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .jn-card,
          .jn-reveal,
          .jn-float-a,
          .jn-float-b,
          .jn-float-pill,
          .jn-beacon-pulse,
          .jn-glow-dot,
          .jn-title-gradient {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* Wider container (max-w-6xl) */}
      <div className="mx-auto max-w-6xl">
        {/* ========================================
            1. TOP HEADER (PURPLE / PINK / CYAN)
        ======================================== */}
        <div className="mb-14 max-w-5xl px-1 sm:mb-16">
          <div className="jn-float-pill mb-3.5 inline-flex items-center gap-2.5 rounded-full border border-purple-400/30 bg-[#121636]/75 px-3.5 py-1 shadow-[0_8px_24px_-8px_rgba(56,189,248,0.28)] backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 shadow-[0_0_12px_rgba(236,72,153,0.75)]" />
            <span className="bg-gradient-to-r from-cyan-300 via-purple-300 to-pink-300 bg-clip-text text-[10px] font-bold uppercase tracking-[0.24em] text-transparent">
              Developer Journey • 2022 – 2026
            </span>
          </div>

          <h2
            id="journey-heading"
            className="text-[2.35rem] font-bold leading-[1.08] tracking-normal sm:text-5xl lg:text-[3.5rem]"
          >
            <span className="jn-title-gradient">Code, Craft &amp;</span>{" "}
            <span className="font-serif font-medium italic tracking-[-0.035em] text-slate-100 drop-shadow-[0_0_24px_rgba(168,85,247,0.35)]">
              continuous evolution.
            </span>
          </h2>

          <p className="mt-4 max-w-2xl text-xs leading-[1.85] text-slate-300/80 sm:text-[13.5px]">
            From writing my very first lines of Python in 2022 to shipping real-world company websites and building AI-powered applications today.
          </p>
        </div>

        {/* ========================================
            2. WAVY TIMELINE CANVAS
        ======================================== */}
        <div ref={timelineRef} className="relative pb-8 pt-4">
          {/* Desktop Wavy SVG Spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 z-0 hidden w-32 -translate-x-1/2 md:block"
          >
            <svg
              viewBox={`0 0 100 ${totalH}`}
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient id="jn-wave-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="35%" stopColor="#22D3EE" />
                  <stop offset="68%" stopColor="#A855F7" />
                  <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
                <filter id="jn-wave-glow" x="-40%" y="-10%" width="180%" height="120%">
                  <feGaussianBlur stdDeviation="2.4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Base faint guide wave */}
              <path
                d={wavePathD}
                fill="none"
                stroke="rgba(168, 85, 247, 0.18)"
                strokeWidth="1.6"
                strokeDasharray="4 5"
                vectorEffect="non-scaling-stroke"
              />

              {/* Soft ambient aura behind active stroke */}
              <path
                ref={glowPathRef}
                d={wavePathD}
                fill="none"
                stroke="url(#jn-wave-grad)"
                strokeWidth="6"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                style={{ opacity: 0.22 }}
              />

              {/* Scroll-ruled crisp active wave */}
              <path
                ref={activePathRef}
                d={wavePathD}
                fill="none"
                stroke="url(#jn-wave-grad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                filter="url(#jn-wave-glow)"
              />

              {/* Precision Multi-Ring Scroll Beacon */}
              <g
                ref={tipGroupRef}
                transform="translate(50, 0)"
                style={{ opacity: 0, transition: "opacity 200ms ease" }}
              >
                {/* Pulsing radar ring */}
                <circle
                  cx="0"
                  cy="0"
                  r="8"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="1.2"
                  vectorEffect="non-scaling-stroke"
                  className="jn-beacon-pulse"
                />
                {/* Crisp outer dark-backed precision ring */}
                <circle
                  cx="0"
                  cy="0"
                  r="4.6"
                  fill="#0B1128"
                  stroke="#EC4899"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                  filter="url(#jn-wave-glow)"
                />
                {/* Bright inner core */}
                <circle cx="0" cy="0" r="2" fill="#E0F2FE" />
              </g>
            </svg>
          </div>

          {/* Mobile Straight Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-0 w-[2px] -translate-x-1/2 bg-purple-500/15 md:hidden"
          >
            <div
              ref={mobileBarRef}
              className="h-full w-full origin-top bg-gradient-to-b from-cyan-400 via-purple-400 to-pink-400 shadow-[0_0_12px_rgba(168,85,247,0.75)]"
              style={{ transform: "scaleY(0)" }}
            />
          </div>

          {/* ========================================
              3. 5 COMPACT MILESTONE ROWS
          ======================================== */}
          <ol className="relative z-10 space-y-11 md:space-y-14">
            {milestones.map((item, index) => {
              const isMainLeft = index % 2 === 0;
              const isRevealed = revealed.has(item.id);
              const isReached = activeIndex >= index;
              const MainIcon = item.icon;
              const SideIcon = item.sideNote.icon;
              const floatDelay = `${(index * 0.65).toFixed(2)}s`;
              const sideFloatDelay = `${(index * 0.65 + 0.9).toFixed(2)}s`;

              return (
                <li
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  data-reveal-id={item.id}
                  className="group/row relative"
                >
                  {/* Year Pill Centered on Spine */}
                  {item.year && (
                    <div className="mb-4 flex items-center pl-10 md:justify-center md:pl-0">
                      <span
                        style={{ animationDelay: `${index * 0.35}s` }}
                        className={`jn-glow-dot jn-float-pill inline-flex items-center gap-2 rounded-full border px-3.5 py-0.5 text-[11px] font-semibold tracking-wider backdrop-blur-xl transition-all duration-300 ${
                          isReached
                            ? "border-pink-400/55 bg-[#191138]/90 text-cyan-100"
                            : "border-cyan-400/40 bg-[#0e1638]/90 text-cyan-200"
                        }`}
                      >
                        <span
                          style={{ backgroundColor: item.accent }}
                          className="h-1.5 w-1.5 rounded-full"
                        />
                        {item.year}
                      </span>
                    </div>
                  )}

                  {/* Mobile Node Dot */}
                  <span
                    aria-hidden="true"
                    style={{ borderColor: item.accent }}
                    className="jn-glow-dot absolute left-4 top-7 h-3 w-3 -translate-x-1/2 rounded-full border-2 bg-[#090d24] md:hidden"
                  />

                  <div className="grid grid-cols-1 items-center gap-4 pl-10 md:grid-cols-12 md:gap-0 md:pl-0">
                    {/* COMPACT MAIN CARD (Single-Tone Calm Glass) */}
                    <div
                      className={`
                        jn-reveal md:col-span-5
                        ${
                          isMainLeft
                            ? "md:col-start-1 md:pr-5"
                            : "md:col-start-8 md:pl-5 md:order-2"
                        }
                      `}
                      style={{
                        opacity: isRevealed ? 1 : 0,
                        transform: isRevealed
                          ? "translate3d(0,0,0)"
                          : `translate3d(${isMainLeft ? "-26px" : "26px"}, 20px, 0)`,
                      }}
                    >
                      <div
                        className={index % 2 === 0 ? "jn-float-a" : "jn-float-b"}
                        style={{ animationDelay: floatDelay }}
                      >
                        <article
                          onMouseMove={handlePointerMove}
                          onMouseLeave={handlePointerLeave}
                          className="jn-card group rounded-2xl p-4 sm:px-5 sm:py-4"
                        >
                          <div className="relative z-10">
                            {/* Header with sleek inline tag */}
                            <div className="mb-2.5 flex items-start justify-between gap-2">
                              <div className="flex items-center gap-2.5">
                                <div
                                  style={{
                                    borderColor: `${item.accent}55`,
                                    color: item.accent,
                                  }}
                                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-[#0b132b]/80 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                                >
                                  <MainIcon className="h-3.5 w-3.5" />
                                </div>

                                <div>
                                  <h3 className="text-[13.5px] font-semibold leading-tight text-slate-50 transition-colors duration-300 group-hover:text-cyan-100 sm:text-[14.5px]">
                                    {item.title}
                                  </h3>
                                  {item.subtitle && (
                                    <span className="mt-0.5 block text-[10.5px] font-normal text-slate-400">
                                      {item.subtitle}
                                    </span>
                                  )}
                                </div>
                              </div>

                              {item.tag && (
                                <span
                                  style={{
                                    borderColor: `${item.accent}38`,
                                    color: item.accent,
                                  }}
                                  className="shrink-0 rounded-full border bg-[#0b132b]/70 px-2 py-0.5 text-[9.5px] font-medium tracking-wide"
                                >
                                  {item.tag}
                                </span>
                              )}
                            </div>

                            {/* Bullets */}
                            <ul className="mb-2.5 space-y-1.5">
                              {item.bullets.map((bullet, bIdx) => (
                                <li
                                  key={bIdx}
                                  className="flex items-start gap-2 text-[11px] leading-snug text-slate-200/90 transition-transform duration-300 group-hover:translate-x-0.5"
                                >
                                  <CheckCircle2
                                    style={{ color: item.accent }}
                                    className="mt-0.5 h-3 w-3 shrink-0 opacity-95"
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>

                            {/* Summary */}
                            <p className="border-t border-slate-700/60 pt-2 text-[11px] leading-relaxed text-slate-300/80">
                              {item.summary}
                            </p>
                          </div>
                        </article>
                      </div>
                    </div>

                    {/* CENTER CONNECTOR SPACER */}
                    <div
                      aria-hidden="true"
                      className="hidden items-center justify-center md:col-span-2 md:flex"
                    >
                      <div className="flex w-full items-center justify-center">
                        <span
                          className={`h-[1.5px] flex-1 origin-right transition-all duration-700 ${
                            isRevealed ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                          } ${
                            isMainLeft
                              ? "bg-gradient-to-r from-cyan-400/65 to-purple-400/85"
                              : "bg-gradient-to-r from-pink-400/40 to-cyan-400/70"
                          }`}
                        />
                        <span
                          style={{
                            borderColor: item.accent,
                            boxShadow: isReached
                              ? `0 0 14px ${item.accent}88`
                              : `0 0 8px ${item.accent}44`,
                          }}
                          className="h-3 w-3 shrink-0 rounded-full border-2 bg-[#0a0d26] transition-transform duration-300 group-hover/row:scale-125"
                        />
                        <span
                          className={`h-[1.5px] flex-1 origin-left transition-all duration-700 ${
                            isRevealed ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                          } ${
                            isMainLeft
                              ? "bg-gradient-to-r from-purple-400/85 to-pink-400/40"
                              : "bg-gradient-to-r from-purple-400/85 to-cyan-400/65"
                          }`}
                        />
                      </div>
                    </div>

                    {/* OPPOSITE MINI NOTE CARD */}
                    <div
                      className={`
                        jn-reveal md:col-span-5
                        ${
                          isMainLeft
                            ? "md:col-start-8 md:pl-6"
                            : "md:col-start-1 md:pr-6 md:order-1 md:flex md:justify-end"
                        }
                      `}
                      style={{
                        opacity: isRevealed ? 1 : 0,
                        transform: isRevealed
                          ? "translate3d(0,0,0)"
                          : `translate3d(${isMainLeft ? "20px" : "-20px"}, 18px, 0)`,
                        transitionDelay: "120ms",
                      }}
                    >
                      <div
                        className={index % 2 === 0 ? "jn-float-b" : "jn-float-a"}
                        style={{ animationDelay: sideFloatDelay }}
                      >
                        <div
                          onMouseMove={handlePointerMove}
                          onMouseLeave={handlePointerLeave}
                          className="jn-card group max-w-[18.5rem] rounded-xl px-3.5 py-3"
                        >
                          <div className="relative z-10 flex items-center gap-2.5">
                            <div
                              style={{
                                color: item.accent,
                                borderColor: `${item.accent}44`,
                              }}
                              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border bg-[#0b132b]/80 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6"
                            >
                              <SideIcon className="h-3.5 w-3.5" />
                            </div>
                            <p className="text-[11px] leading-relaxed text-slate-200/90 transition-colors duration-300 group-hover:text-cyan-50">
                              {item.sideNote.text}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Bottom Ending Pill */}
          <div className="mt-12 flex items-center pl-10 md:justify-center md:pl-0">
            <span className="jn-glow-dot jn-float-pill inline-flex items-center gap-2 rounded-full border border-pink-400/45 bg-[#171038]/88 px-5 py-1.5 text-xs font-medium tracking-wide text-pink-200 shadow-[0_10px_28px_-8px_rgba(56,189,248,0.28)] backdrop-blur-xl transition-transform duration-300 hover:scale-105">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              Building the Future...
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}