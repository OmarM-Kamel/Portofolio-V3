import React, { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const SVGIcon = {
    ArrowLeft: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
        </svg>
    ),

    ExternalLink: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
    ),

    Github: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
            <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
    ),

    Star: ({ className = "" }) => (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
    ),

    Code2: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m18 16 4-4-4-4" />
            <path d="m6 8-4 4 4 4" />
            <path d="m14.5 4-5 16" />
        </svg>
    ),

    Layers: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.83 6.18a2 2 0 0 0 0 3.64l8.34 4a2 2 0 0 0 1.66 0l8.34-4a2 2 0 0 0 0-3.64Z" />
            <path d="m3.6 13.6 7.74 3.72a2 2 0 0 0 1.32 0l7.74-3.72" />
            <path d="m3.6 18.6 7.74 3.72a2 2 0 0 0 1.32 0l7.74-3.72" />
        </svg>
    ),

    Cpu: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="16" height="16" x="4" y="4" rx="2" />
            <rect width="6" height="6" x="9" y="9" rx="1" />
            <path d="M15 2v2" />
            <path d="M15 20v2" />
            <path d="M2 15h2" />
            <path d="M2 9h2" />
            <path d="M20 15h2" />
            <path d="M20 9h2" />
            <path d="M9 2v2" />
            <path d="M9 20v2" />
        </svg>
    ),

    Rocket: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
            <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6.05 11a22.35 22.35 0 0 1-3.95 2z" />
            <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
            <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        </svg>
    ),

    ShieldLock: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <rect width="8" height="6" x="8" y="11" rx="1.5" />
            <path d="M10 11V9a2 2 0 1 1 4 0v2" />
        </svg>
    ),

    GlobeSoon: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9.5" />
            <path d="M12 2.5a14.5 14.5 0 0 0 0 19 14.5 14.5 0 0 0 0-19" />
            <path d="M2.5 12h19" />
            <path d="M12 7v5l3 2" />
        </svg>
    ),

    CheckCircle: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
    ),

    Close: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
        </svg>
    ),

    Monitor: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect width="20" height="14" x="2" y="3" rx="2" />
            <line x1="8" x2="16" y1="21" y2="21" />
            <line x1="12" x2="12" y1="17" y2="21" />
        </svg>
    ),
};

const projects = [
    {
        id: 1,
        title: "Premium Web Dock",
        image: "Screenshot (192).png",
        desc: "An ultra-premium, production-ready system feature ecosystem designed for next-generation SaaS platforms and modern digital products. The goal was to transform traditional, static About and Features sections into an immersive, highly interactive visual experience that balances minimalist aesthetics with cutting-edge front-end performance.",
        tech: ["React.js", "Tailwind CSS", "Framer Motion", "Firebase", "Aos"],
        features: [
            "Bespoke Visual Identity.",
            "Scalable Media Architecture.",
            "Watch Football News And Streams.",
            "Immersive Cinematic Interactions.",
        ],
        liveLink: "https://webdock.vercel.app/",
        githubLink: "#",
    },
    {
        id: 2,
        title: "QR Code Generator",
        image: "QRCode.png",
        desc: "QR Code Generator is a responsive, modern web-based application built using clean HTML, CSS, and vanilla JavaScript. Inspired by sleek, dark-themed user interfaces, it features a stunning glassmorphic design with rich background blurs, ambient glowing gradients, and sharp custom SVG icons. The tool instantly transforms plain text, credentials, or URLs into high-quality QR codes in real time.",
        tech: ["HTML", "CSS", "JavaScript"],
        features: [
            "Real-Time QR Generation: Instantly converts any typed text.",
            "One-Click Smart Download: Automatically captures the generated canvas element.",
            "Glassmorphic Card Design: Features a premium frosted-glass interface.",
        ],
        liveLink: "https://omarm-kamel.github.io/QR-Code/",
        githubLink: "https://github.com/OmarM-Kamel/QR-Code",
    },
    {
        id: 3,
        title: "Ai Solutions Website",
        image: "Screenshot (34).png",
        desc: "NEXA Solution is a comprehensive IT partner and digital solutions platform designed to help businesses and individuals optimize their technology infrastructure, strengthen security, and accelerate digital transformation with reliable, cost-effective services. Backed by 8+ years of experience, 1,200+ completed projects, and 500+ happy clients, the platform partners with leading technology brands including Lenovo, Acer, Asus, Cisco, MikroTik, and TP-Link, while providing 24/7 technical support. Note: NEXA Solution is a training and portfolio concept project built to practice and demonstrate modern front-end web design and UI/UX skills—it does not represent a real, active commercial company.",
        tech: ["React", "Tailwind", "Vite", "Aos"],
        features: [
            "Comprehensive IT Services Showcase: Dedicated cards detailing six core service areas (Computer Services, IT Maintenance, CCTV Installation, Website Development).",
            "Company Metrics & Brand Story.",
            "Technology Partner Strip: Displays trusted hardware and networking partner logos (Lenovo, Acer, Asus, Cisco, MikroTik, and TP-Link).",
        ],
        liveLink: "https://omarm-kamel.github.io/AI_IT-Solution/",
        githubLink: "https://github.com/OmarM-Kamel/AI_IT-Solution",
    },
    {
        id: 4,
        title: "Crop-Care Ai",
        image: "CropCareAi.png",
        desc: "An advanced AgTech solution leveraging Convolutional Neural Networks to revolutionize precision agriculture. By processing biological data through sophisticated diagnostic models, this platform empowers sustainable farming practices with predictive analytics.",
        tech: ["React", "Tailwind CSS", "Node", "Dashboards"],
        features: [
            "Plant Disease Detection.",
            "Climate Change Protection.",
            "Helps Farmers Grow Better.",
            "Soil Protection For Plants.",
        ],
        liveLink: "https://omarm-kamel.github.io/Crop-Care-Ai/",
        githubLink: "https://github.com/OmarM-Kamel/Crop-Care-Ai",
    },
    {
        id: 5,
        title: "Crop-Care With PY",
        image: "MVP.png",
        desc: "Crop Care AI is a Python-based MVP developed as an AI-driven agricultural advisor. The project explores weather forecasts, real-time data, and soil metrics to help farmers optimize crop irrigation schedules. It is strictly a prototype created for testing and demonstration purposes.",
        tech: ["Python"],
        features: [
            "Core Logic Test.",
            "Basic Image Loading.",
            "Experimental Data.",
            "Simple Output.",
            "Early Prototype.",
        ],
        liveLink: "https://colab.research.google.com/drive/1xJKbtKCb3ovfxXJqGfRY-BmY_t53RFu7?usp=sharing",
        githubLink: "https://github.com/OmarM-Kamel/crop-care-ai-app",
    },
    {
        id: 6,
        title: "Content Creator",
        image: "cont-creator.jpeg",
        desc: "Techook Studio is a next-gen AI content studio built in a sleek dark workspace for creators looking to make scroll-stopping content. It brings essential creative tools together in one place—letting users generate hooks, design engaging stories, and organize content plans in a few clicks—alongside AI chatbots, studio workflows, documentation, and a free get-started experience with no credit card required.",
        tech: ["Vite", "React", "Tailwind", "Express", "Node", "LLM Models", "Firebase",],
        features: [
            "Idea-Generator.",
            "Content-Generator.",
            "Viral-Meter.",
            "Content-Planner.",
            "Post-Editor.",
        ],
        liveLink: "#",
        githubLink: "https://github.com/Moro933978",
    },
];

const hasValidLiveDemo = (url) => {
    return Boolean(url && url.trim() !== "" && url.trim() !== "#");
};

const hasValidGithubRepo = (url) => {
    if (!url || url.trim() === "" || url.trim() === "#") return false;
    const isProfileOnly = /^https?:\/\/(www\.)?github\.com\/[^/]+\/?$/i.test(url.trim());
    return !isProfileOnly;
};

const getPreviewHost = (url) => {
    if (!hasValidLiveDemo(url)) return "localhost:5173/preview";
    try {
        return new URL(url).hostname.replace(/^www\./, "");
    } catch {
        return "live-preview.app";
    }
};

/* Smartly resolves the active project ID from prop, pathname (/project/3), query (?id=3), or hash (#/project/3) */
const resolveProjectId = (propId) => {
    if (propId !== undefined && propId !== null && String(propId).trim() !== "") {
        return String(propId);
    }
    if (typeof window !== "undefined") {
        const pathMatch = window.location.pathname.match(/\/(\d+)\/?$/);
        if (pathMatch) return pathMatch[1];

        const searchParams = new URLSearchParams(window.location.search);
        const queryId = searchParams.get("id");
        if (queryId) return queryId;

        const hashMatch = window.location.hash.match(/(\d+)\/?$/);
        if (hashMatch) return hashMatch[1];
    }
    return String(projects[0].id);
};

/* Soft color accent cycling for borderless technology tiles */
const techTileAccents = [
    {
        iconBg: "from-purple-500/20 to-fuchsia-500/15",
        iconColor: "text-purple-200",
        glowHover: "hover:bg-[#1a1338]/85 hover:border-purple-400/40 hover:shadow-[0_14px_32px_rgba(0,0,0,0.38),0_0_24px_rgba(168,85,247,0.18)]",
        dotHover: "group-hover/tech:bg-purple-400 group-hover/tech:shadow-[0_0_8px_#c084fc]",
        sweep: "from-transparent via-purple-400/80 to-pink-400/80",
        tagColor: "text-purple-300/60 group-hover/tech:text-purple-200",
    },
    {
        iconBg: "from-pink-500/20 to-fuchsia-500/15",
        iconColor: "text-pink-200",
        glowHover: "hover:bg-[#221132]/85 hover:border-pink-400/40 hover:shadow-[0_14px_32px_rgba(0,0,0,0.38),0_0_24px_rgba(236,72,153,0.18)]",
        dotHover: "group-hover/tech:bg-pink-400 group-hover/tech:shadow-[0_0_8px_#f472b6]",
        sweep: "from-transparent via-pink-400/80 to-purple-400/80",
        tagColor: "text-pink-300/60 group-hover/tech:text-pink-200",
    },
    {
        iconBg: "from-indigo-500/20 to-cyan-500/15",
        iconColor: "text-cyan-200",
        glowHover: "hover:bg-[#111938]/85 hover:border-cyan-400/38 hover:shadow-[0_14px_32px_rgba(0,0,0,0.38),0_0_24px_rgba(34,211,238,0.16)]",
        dotHover: "group-hover/tech:bg-cyan-400 group-hover/tech:shadow-[0_0_8px_#22d3ee]",
        sweep: "from-transparent via-cyan-400/80 to-purple-400/80",
        tagColor: "text-cyan-300/60 group-hover/tech:text-cyan-200",
    },
];

/* Borderless frosted preview fallback when local screenshot file isn't available */
const ProjectPreviewFallback = ({ project }) => (
    <div className="relative w-full aspect-[16/10] bg-gradient-to-br from-[#08061c] via-[#0e0a2a] to-[#081224] p-4 sm:p-7 flex flex-col justify-between overflow-hidden select-none">
        <div className="pointer-events-none absolute inset-0 bg-pcb-grid-fine opacity-45" />

        <div className="relative z-10 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-xl bg-gradient-to-br from-purple-500/30 to-pink-500/25 backdrop-blur-xl flex items-center justify-center text-purple-100 text-xs font-bold shadow-[0_0_18px_rgba(168,85,247,0.28)]">
                    0{project.id}
                </div>
                <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-semibold text-zinc-100 truncate">
                        {project.title}
                    </div>
                    <div className="text-[9px] sm:text-[10px] text-pink-300/75 uppercase tracking-[0.14em] truncate">
                        {project.image}
                    </div>
                </div>
            </div>
            <div className="hidden min-[380px]:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#161236]/85 backdrop-blur-xl text-[9.5px] font-medium text-pink-200 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400 shadow-[0_0_8px_rgba(244,114,182,0.85)] animate-pulse" />
                PREVIEW
            </div>
        </div>

        <div className="relative z-10 grid grid-cols-12 gap-2.5 sm:gap-3.5 my-3 sm:my-4 flex-1 items-center">
            <div className="col-span-7 h-full rounded-xl bg-[#120e2e]/72 border border-white/[0.08] backdrop-blur-2xl p-3 sm:p-4 flex flex-col justify-between">
                <div className="space-y-2">
                    <div className="w-14 sm:w-20 h-1.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500" />
                    <div className="w-4/5 h-2.5 sm:h-3 rounded bg-white/[0.12]" />
                    <div className="w-3/5 h-2 sm:h-2.5 rounded bg-white/[0.07]" />
                </div>
                <div className="flex items-end gap-1.5 sm:gap-2 h-12 sm:h-16 mt-2.5">
                    {[42, 68, 50, 84, 62, 92, 74].map((h, i) => (
                        <div
                            key={i}
                            style={{ height: `${h}%` }}
                            className={`flex-1 rounded-t-sm ${
                                i % 3 === 0
                                    ? "bg-gradient-to-t from-purple-600/40 to-purple-400/85"
                                    : i % 3 === 1
                                    ? "bg-gradient-to-t from-pink-600/40 to-pink-400/85"
                                    : "bg-gradient-to-t from-cyan-600/35 to-cyan-400/80"
                            }`}
                        />
                    ))}
                </div>
            </div>

            <div className="col-span-5 h-full flex flex-col gap-2.5 sm:gap-3">
                <div className="flex-1 rounded-xl bg-[#120e2e]/72 border border-white/[0.08] backdrop-blur-2xl p-2.5 sm:p-3.5 flex flex-col justify-center gap-1.5">
                    <span className="text-[9px] uppercase tracking-[0.16em] text-purple-300/80 font-medium">
                        Stack
                    </span>
                    <div className="flex flex-wrap gap-1">
                        {project.tech.slice(0, 3).map((t, i) => (
                            <span
                                key={i}
                                className="px-1.5 sm:px-2 py-0.5 rounded bg-purple-500/20 text-[8.5px] sm:text-[9.5px] text-purple-100"
                            >
                                {t}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="flex-1 rounded-xl bg-[#120e2e]/72 border border-white/[0.08] backdrop-blur-2xl p-2.5 sm:p-3.5 flex items-center gap-2 sm:gap-3">
                    <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-pink-500/18 flex items-center justify-center text-pink-300 shrink-0">
                        <SVGIcon.Monitor />
                    </div>
                    <div className="min-w-0">
                        <div className="text-[10px] sm:text-[11px] font-semibold text-zinc-100 truncate">
                            {project.features.length} Modules
                        </div>
                        <div className="text-[8.5px] sm:text-[9.5px] text-slate-400 truncate">
                            Preview mock
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[9px] sm:text-[10px] text-slate-500 uppercase tracking-wider">
            <span>SYS // SPEC</span>
            <span>{project.tech.length} TECH • {project.features.length} FEATURES</span>
        </div>
    </div>
);

/* Ultra-detailed layered SVG icons with specular highlights and depth gradients */
const CustomTechSVGs = {
    framer: (
        <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="fmTopPro" x1="12" y1="6" x2="52" y2="26" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FF71B8" />
                    <stop offset="48%" stopColor="#F43F9E" />
                    <stop offset="100%" stopColor="#C026D3" />
                </linearGradient>
                <linearGradient id="fmMidPro" x1="12" y1="22" x2="52" y2="42" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#D8B4FE" />
                    <stop offset="42%" stopColor="#A855F7" />
                    <stop offset="100%" stopColor="#6D28D9" />
                </linearGradient>
                <linearGradient id="fmBotPro" x1="12" y1="40" x2="34" y2="59" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="50%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#4338CA" />
                </linearGradient>
                <linearGradient id="fmEdgeGloss" x1="12" y1="6" x2="52" y2="6" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
                </linearGradient>
                <filter id="fmShadow" x="-15%" y="-15%" width="130%" height="135%">
                    <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#A855F7" floodOpacity="0.35" />
                </filter>
            </defs>
            <g filter="url(#fmShadow)">
                <path d="M13 6h38v17.5H32L13 6Z" fill="url(#fmTopPro)" />
                <path d="M13 6h38v2.2H15.4L13 6Z" fill="url(#fmEdgeGloss)" />
                <path d="M13 23.5h19L51 41H13V23.5Z" fill="url(#fmMidPro)" />
                <path d="M13 23.5h19v1.8H13v-1.8Z" fill="#FFFFFF" fillOpacity="0.32" />
                <path d="M13 41h19v17.5L13 41Z" fill="url(#fmBotPro)" />
                <path d="M13 41h19v1.8H14.8L13 41Z" fill="#FFFFFF" fillOpacity="0.28" />
            </g>
            {/* Subtle fold line highlight */}
            <path d="M13 23.5 32 23.5 51 41" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="0.9" />
        </svg>
    ),
    vite: (
        <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="viteShellPro" x1="7" y1="8" x2="54" y2="57" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#41D1FF" />
                    <stop offset="46%" stopColor="#646CFF" />
                    <stop offset="100%" stopColor="#BD34FE" />
                </linearGradient>
                <linearGradient id="viteInnerDepth" x1="32" y1="14" x2="32" y2="55" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
                    <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0" />
                    <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0.35" />
                </linearGradient>
                <linearGradient id="viteBoltPro" x1="25" y1="5" x2="40" y2="48" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFF7B2" />
                    <stop offset="35%" stopColor="#FFEA4A" />
                    <stop offset="72%" stopColor="#FFB800" />
                    <stop offset="100%" stopColor="#FF8A00" />
                </linearGradient>
                <filter id="viteGlow" x="-20%" y="-20%" width="140%" height="145%">
                    <feDropShadow dx="0" dy="2" stdDeviation="2.6" floodColor="#FACC15" floodOpacity="0.45" />
                </filter>
            </defs>
            <path d="M56.8 13.4 33.6 55.2c-.7 1.3-2.5 1.3-3.2 0L7.2 13.4c-.7-1.4.4-3 1.9-2.7l22.2 4c.4.1.9.1 1.4 0l22.2-4c1.5-.3 2.6 1.3 1.9 2.7Z" fill="url(#viteShellPro)" />
            <path d="M56.8 13.4 33.6 55.2c-.7 1.3-2.5 1.3-3.2 0L7.2 13.4c-.7-1.4.4-3 1.9-2.7l22.2 4c.4.1.9.1 1.4 0l22.2-4c1.5-.3 2.6 1.3 1.9 2.7Z" fill="url(#viteInnerDepth)" />
            <path d="M8.8 12.6 31.3 16.6c.4.1 1 .1 1.4 0l22.5-4" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" strokeLinecap="round" />
            <g filter="url(#viteGlow)">
                <path d="M44.2 5.4 28.1 8.6c-.5.1-.8.5-.9 1l-.9 15.1c0 .7.6 1.3 1.3 1.1l4.5-1c.6-.1 1.2.4 1.1 1l-1.4 6.6c-.1.7.5 1.3 1.2 1.1l2.8-.9c.6-.2 1.2.4 1.1 1l-2.1 10.2c-.1.8.9 1.2 1.4.5l15.1-29.2c.3-.6-.2-1.4-.9-1.2l-5.3 1c-.6.1-1.2-.4-1-1l2.8-8.2c.2-.8-.5-1.6-1.3-1.4h-1.4Z" fill="url(#viteBoltPro)" />
                <path d="M43.2 7.2 29.4 10l-.6 12.2" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="0.9" strokeLinecap="round" />
            </g>
        </svg>
    ),
    aos: (
        <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="aosHalo" x1="10" y1="6" x2="54" y2="56" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F0ABFC" />
                    <stop offset="48%" stopColor="#A855F7" />
                    <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
                <linearGradient id="aosMid" x1="16" y1="22" x2="48" y2="54" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#C4B5FD" />
                    <stop offset="60%" stopColor="#818CF8" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.2" />
                </linearGradient>
                <linearGradient id="aosBase" x1="22" y1="38" x2="42" y2="56" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#A855F7" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity="0.1" />
                </linearGradient>
                <filter id="aosGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="0" stdDeviation="2.5" floodColor="#C084FC" floodOpacity="0.55" />
                </filter>
            </defs>
            <g filter="url(#aosGlow)">
                <path d="M10.5 39 32 10.5 53.5 39" stroke="url(#aosHalo)" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M18 47.5 32 28.5 46 47.5" stroke="url(#aosMid)" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M24.5 54 32 44 39.5 54" stroke="url(#aosBase)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            {/* Peak specular node */}
            <circle cx="32" cy="10.5" r="4.2" fill="#FFFFFF" />
            <circle cx="32" cy="10.5" r="7" stroke="#E879F9" strokeOpacity="0.45" strokeWidth="1" />
            <circle cx="32" cy="54" r="2.6" fill="#38BDF8" />
        </svg>
    ),
    express: (
        <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="exOuterRing" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="45%" stopColor="#CBD5E1" />
                    <stop offset="100%" stopColor="#475569" />
                </linearGradient>
                <radialGradient id="exCore" cx="50%" cy="35%" r="60%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
                    <stop offset="70%" stopColor="#334155" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#0F172A" stopOpacity="0.05" />
                </radialGradient>
                <linearGradient id="exText" x1="16" y1="22" x2="48" y2="42" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#CBD5E1" />
                </linearGradient>
            </defs>
            <circle cx="32" cy="32" r="25" fill="url(#exCore)" stroke="url(#exOuterRing)" strokeWidth="2.4" />
            <circle cx="32" cy="32" r="20.2" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3.5 4.5" />
            <path d="M16.4 32.1c0-5.4 3.4-8.8 7.9-8.8 4.4 0 7.2 3.2 7.2 8v1.8H19.9c.3 3 2.2 4.8 5.2 4.8 1.9 0 3.5-.7 4.7-1.9l1.6 2.2c-1.6 1.6-3.9 2.4-6.5 2.4-5.1 0-8.5-3.4-8.5-8.5Zm11.7-1c-.1-2.9-1.5-5-3.9-5-2.3 0-3.9 1.9-4.3 5h8.2Z" fill="url(#exText)" />
            <path d="M34.8 24h3.9l3.7 5.7 3.7-5.7h3.7l-5.4 8.2 5.9 8h-3.8l-4.2-6-4.2 6h-3.7l5.8-8-5.4-8.2Z" fill="url(#exText)" />
        </svg>
    ),
    genai: (
        <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="llmMetalA" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="48%" stopColor="#CBD5E1" />
                    <stop offset="100%" stopColor="#64748B" />
                </linearGradient>
                <linearGradient id="llmTeal" x1="12" y1="10" x2="52" y2="54" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#5EEAD4" />
                    <stop offset="48%" stopColor="#14B8A6" />
                    <stop offset="100%" stopColor="#0284C7" />
                </linearGradient>
                <linearGradient id="llmTealSoft" x1="52" y1="12" x2="12" y2="52" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#34D399" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.35" />
                </linearGradient>
                <radialGradient id="llmCoreDepth" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.28" />
                    <stop offset="65%" stopColor="#0F766E" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
                </radialGradient>
                <filter id="llmCrispGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="0" stdDeviation="2" floodColor="#14B8A6" floodOpacity="0.45" />
                </filter>
            </defs>
            {/* Subtle ambient depth */}
            <circle cx="32" cy="32" r="24" fill="url(#llmCoreDepth)" />
            {/* Architectural outer hex frame */}
            <path
                d="M32 7 53.6 19.5v25L32 57 10.4 44.5v-25L32 7Z"
                stroke="url(#llmMetalA)"
                strokeWidth="1.6"
                strokeOpacity="0.55"
                strokeLinejoin="round"
            />
            {/* Interwoven neural / transformer blossom geometry */}
            <g filter="url(#llmCrispGlow)">
                <path
                    d="M32 14.5c5.8 0 10.5 4.7 10.5 10.5 0 3.7-1.9 6.9-4.8 8.8l-5.7 3.7-5.7-3.7c-2.9-1.9-4.8-5.1-4.8-8.8 0-5.8 4.7-10.5 10.5-10.5Z"
                    stroke="url(#llmTeal)"
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                />
                <path
                    d="M47.2 40.8c-2.9 5-9.3 6.7-14.3 3.8-3.2-1.8-5.1-5.1-5.2-8.6V29l6.1-3.1c3.1-1.5 6.8-1.5 9.9.3 5 2.9 6.7 9.3 3.5 14.6Z"
                    stroke="url(#llmMetalA)"
                    strokeWidth="2"
                    strokeOpacity="0.92"
                    strokeLinejoin="round"
                />
                <path
                    d="M16.8 40.8c-3.2-5.3-1.5-11.7 3.5-14.6 3.1-1.8 6.8-1.8 9.9-.3L36.3 29v7c-.1 3.5-2 6.8-5.2 8.6-5 2.9-11.4 1.2-14.3-3.8Z"
                    stroke="url(#llmTealSoft)"
                    strokeWidth="2"
                    strokeLinejoin="round"
                />
            </g>
            {/* Central precision aperture */}
            <path d="M32 25.5 37.6 28.8v6.4L32 38.5l-5.6-3.3v-6.4L32 25.5Z" fill="#0F172A" stroke="url(#llmMetalA)" strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="32" cy="32" r="2.6" fill="#5EEAD4" />
            {/* Vertex intelligence nodes */}
            <circle cx="32" cy="7" r="2" fill="#FFFFFF" />
            <circle cx="53.6" cy="44.5" r="2" fill="#2DD4BF" />
            <circle cx="10.4" cy="44.5" r="2" fill="#38BDF8" />
        </svg>
    ),
    dashboards: (
        <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="dashTile1" x1="7" y1="7" x2="29" y2="36" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#C084FC" />
                    <stop offset="55%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#4F46E5" />
                </linearGradient>
                <linearGradient id="dashTile2" x1="34" y1="7" x2="57" y2="25" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#67E8F9" />
                    <stop offset="55%" stopColor="#06B6D4" />
                    <stop offset="100%" stopColor="#2563EB" />
                </linearGradient>
                <linearGradient id="dashTile3" x1="34" y1="29" x2="57" y2="57" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F9A8D4" />
                    <stop offset="50%" stopColor="#EC4899" />
                    <stop offset="100%" stopColor="#9333EA" />
                </linearGradient>
                <linearGradient id="dashTile4" x1="7" y1="40" x2="29" y2="57" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#A78BFA" />
                    <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
                <filter id="dashDepth" x="-12%" y="-12%" width="124%" height="130%">
                    <feDropShadow dx="0" dy="2.5" stdDeviation="2" floodColor="#0F172A" floodOpacity="0.45" />
                </filter>
            </defs>
            <g filter="url(#dashDepth)">
                <rect x="7" y="7" width="22" height="29" rx="5.5" fill="url(#dashTile1)" />
                <rect x="35" y="7" width="22" height="18" rx="5.5" fill="url(#dashTile2)" />
                <rect x="35" y="30" width="22" height="27" rx="5.5" fill="url(#dashTile3)" />
                <rect x="7" y="41" width="22" height="16" rx="5.5" fill="url(#dashTile4)" />
            </g>
            {/* Top specular rims */}
            <path d="M12.5 8.5h11M40.5 8.5h11M40.5 31.5h11M12.5 42.5h11" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round" />
            {/* Bar chart micro-detail */}
            <rect x="11.5" y="21" width="3" height="9.5" rx="1.5" fill="#FFFFFF" fillOpacity="0.88" />
            <rect x="16.5" y="15" width="3" height="15.5" rx="1.5" fill="#FFFFFF" />
            <rect x="21.5" y="18.5" width="3" height="12" rx="1.5" fill="#FFFFFF" fillOpacity="0.8" />
            {/* Trend line micro-detail */}
            <path d="M40 49.5 44.5 43l4 3.2L52.5 38" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="52.5" cy="38" r="2" fill="#FFFFFF" />
            {/* KPI dots micro-detail */}
            <circle cx="42" cy="16" r="2.8" fill="#FFFFFF" fillOpacity="0.92" />
            <rect x="47" y="14.5" width="6" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.7" />
            <rect x="12" y="47.5" width="12" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.85" />
        </svg>
    ),
};

/* Maps technologies to relative public assets (no leading slash) or custom SVGs */
const getTechAsset = (techName) => {
    const key = String(techName || "").toLowerCase().trim();
    if (key.includes("react")) {
        return { src: "reactjs.svg", alt: "React", glow: "rgba(97,218,251,0.52)", bar: "from-transparent via-cyan-400 to-transparent" };
    }
    if (key.includes("tailwind")) {
        return { src: "tailwind.svg", alt: "Tailwind CSS", glow: "rgba(56,189,248,0.52)", bar: "from-transparent via-sky-400 to-transparent" };
    }
    if (key.includes("firebase")) {
        return { src: "firebase.svg", alt: "Firebase", glow: "rgba(255,202,40,0.48)", bar: "from-transparent via-amber-400 to-transparent" };
    }
    if (key.includes("html")) {
        return { src: "html.svg", alt: "HTML", glow: "rgba(227,79,38,0.5)", bar: "from-transparent via-orange-400 to-transparent" };
    }
    if (key.includes("css")) {
        return { src: "css.svg", alt: "CSS", glow: "rgba(59,130,246,0.52)", bar: "from-transparent via-blue-400 to-transparent" };
    }
    if (key.includes("javascript") || key === "js") {
        return { src: "javascript.svg", alt: "JavaScript", glow: "rgba(247,223,30,0.46)", bar: "from-transparent via-yellow-300 to-transparent" };
    }
    if (key.includes("node")) {
        return { src: "nodejs.svg", alt: "Node.js", glow: "rgba(104,211,145,0.48)", bar: "from-transparent via-emerald-400 to-transparent" };
    }
    if (key.includes("python") || key === "py") {
        return { src: "python.png", alt: "Python", glow: "rgba(56,189,248,0.48)", bar: "from-transparent via-sky-400 to-transparent" };
    }
    if (key.includes("bootstrap")) {
        return { src: "bootstrap.svg", alt: "Bootstrap", glow: "rgba(139,92,246,0.52)", bar: "from-transparent via-violet-400 to-transparent" };
    }
    if (key.includes("mui") || key.includes("material")) {
        return { src: "MUI.svg", alt: "Material UI", glow: "rgba(56,189,248,0.48)", bar: "from-transparent via-sky-400 to-transparent" };
    }
    if (key.includes("framer")) {
        return { svg: CustomTechSVGs.framer, alt: "Framer Motion", glow: "rgba(232,121,249,0.52)", bar: "from-transparent via-fuchsia-400 to-transparent" };
    }
    if (key.includes("vite")) {
        return { svg: CustomTechSVGs.vite, alt: "Vite", glow: "rgba(189,52,254,0.52)", bar: "from-transparent via-purple-400 to-transparent" };
    }
    if (key === "aos" || key.includes("aos")) {
        return { svg: CustomTechSVGs.aos, alt: "AOS", glow: "rgba(168,85,247,0.52)", bar: "from-transparent via-purple-400 to-transparent" };
    }
    if (key.includes("express")) {
        return { svg: CustomTechSVGs.express, alt: "Express", glow: "rgba(226,232,240,0.36)", bar: "from-transparent via-slate-300 to-transparent" };
    }
    if (key.includes("generative") || key.includes("genai") || key.includes("llm") || key === "ai") {
        return { svg: CustomTechSVGs.genai, alt: "LLM Models", glow: "rgba(20,184,166,0.48)", bar: "from-transparent via-teal-400 to-transparent" };
    }
    if (key.includes("dashboard")) {
        return { svg: CustomTechSVGs.dashboards, alt: "Dashboards", glow: "rgba(34,211,238,0.5)", bar: "from-transparent via-cyan-400 to-transparent" };
    }
    return { svg: null, alt: techName, glow: "rgba(168,85,247,0.4)", bar: "from-transparent via-purple-400 to-transparent" };
};

export const ProjectDetails = ({ projectId, onBack }) => {
    const [resolvedId, setResolvedId] = useState(() => resolveProjectId(projectId));
    const [statusModal, setStatusModal] = useState(null);
    const [imageFailed, setImageFailed] = useState(false);
    const [pointerSpot, setPointerSpot] = useState({ x: 50, y: 50 });

    useEffect(() => {
        const updateFromRoute = () => setResolvedId(resolveProjectId(projectId));
        updateFromRoute();
        window.addEventListener("popstate", updateFromRoute);
        window.addEventListener("hashchange", updateFromRoute);
        return () => {
            window.removeEventListener("popstate", updateFromRoute);
            window.removeEventListener("hashchange", updateFromRoute);
        };
    }, [projectId]);

    const project = projects.find((p) => String(p.id) === String(resolvedId));

    useEffect(() => {
        setImageFailed(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, [resolvedId]);

    useEffect(() => {
        if (!statusModal) return;
        const handleKeyDown = (e) => {
            if (e.key === "Escape") setStatusModal(null);
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [statusModal]);

    const handleCardMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        e.currentTarget.style.setProperty("--mx", `${x}%`);
        e.currentTarget.style.setProperty("--my", `${y}%`);
    };

    const handleBackToHome = () => {
        if (onBack) {
            onBack();
        } else {
            // In react-router-dom, pass onBack={() => navigate("/")}
            window.history.back();
        }
    };

    if (!project) {
        return (
            <div className="min-h-screen bg-[#040410] flex flex-col items-center justify-center text-white px-5">
                <div className="glass-surface rounded-3xl p-8 sm:p-10 text-center max-w-md w-full">
                    <h2 className="text-2xl font-bold mb-5 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        Project Not Found!
                    </h2>
                    <button
                        type="button"
                        onClick={handleBackToHome}
                        className="cursor-pointer w-full sm:w-auto px-7 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:brightness-110 hover:scale-[1.03] hover:shadow-[0_0_28px_rgba(217,70,239,0.45)] transition-all duration-300 font-semibold text-sm text-white"
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    const titleParts = project.title.split(" ");
    const firstTitle = titleParts[0];
    const remainingTitle = titleParts.slice(1).join(" ");
    const isLiveAvailable = hasValidLiveDemo(project.liveLink);
    const isGithubPublic = hasValidGithubRepo(project.githubLink);
    const techCount = project.tech?.length || 0;
    const featuresCount = project.features?.length || 0;

    const handleLiveDemoClick = (e) => {
        if (!isLiveAvailable) {
            e.preventDefault();
            setStatusModal({ type: "live" });
        }
    };

    const handleGithubClick = (e) => {
        if (!isGithubPublic) {
            e.preventDefault();
            setStatusModal({ type: "github" });
        }
    };

    return (
        <div
            onMouseMove={(e) => {
                setPointerSpot({
                    x: (e.clientX / window.innerWidth) * 100,
                    y: (e.clientY / window.innerHeight) * 100,
                });
            }}
            className="min-h-screen bg-[#040410] text-white relative overflow-x-hidden pb-16 sm:pb-24"
        >
            {/* Deep Obsidian Background + Luminous Purple/Pink PCB Traces + Mouse Glow */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute inset-0 bg-[#040410]" />
                <div className="absolute inset-0 bg-pcb-grid opacity-65" />

                <div
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{
                        background: `radial-gradient(600px circle at ${pointerSpot.x}% ${pointerSpot.y}%, rgba(168, 85, 247, 0.14), rgba(236, 72, 153, 0.08) 36%, rgba(34, 211, 238, 0.04) 56%, transparent 74%)`,
                    }}
                />

                <svg
                    className="absolute inset-0 w-full h-full opacity-[0.48]"
                    viewBox="0 0 1440 900"
                    preserveAspectRatio="xMidYMid slice"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                >
                    <defs>
                        <linearGradient id="pcbPurple" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.12" />
                            <stop offset="50%" stopColor="#c084fc" stopOpacity="0.95" />
                            <stop offset="100%" stopColor="#ec4899" stopOpacity="0.16" />
                        </linearGradient>
                        <linearGradient id="pcbPink" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#ec4899" stopOpacity="0.14" />
                            <stop offset="50%" stopColor="#f472b6" stopOpacity="0.92" />
                            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.14" />
                        </linearGradient>
                        <linearGradient id="pcbCyan" x1="100%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.14" />
                            <stop offset="50%" stopColor="#e879f9" stopOpacity="0.88" />
                            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.12" />
                        </linearGradient>
                    </defs>

                    <g stroke="#a855f7" strokeOpacity="0.26" strokeWidth="1.2">
                        <path d="M0 110 H150 L190 150 H320 L360 190 H420" />
                        <path d="M0 132 H138 L178 172 H305 L345 212 H390" />
                        <path d="M0 154 H126 L166 194 H280" />
                        <path d="M0 320 H110 L155 275 H250 L285 310 H360" />
                        <path d="M0 342 H118 L163 297 H238 L273 332 H330" />
                        <path d="M0 540 H160 L205 585 H330 L375 540 H460" />
                        <path d="M0 562 H148 L193 607 H342 L387 562 H430" />
                        <path d="M0 740 H190 L240 690 H370 L420 740 H540" />
                        <path d="M0 762 H202 L252 712 H358 L408 762 H490" />
                    </g>

                    <g stroke="#ec4899" strokeOpacity="0.22" strokeWidth="1.2">
                        <path d="M1440 120 H1280 L1235 165 H1110 L1065 210 H990" />
                        <path d="M1440 142 H1292 L1247 187 H1125 L1080 232 H1030" />
                        <path d="M1440 164 H1304 L1259 209 H1150" />
                        <path d="M1440 370 H1290 L1240 420 H1120 L1075 375 H1000" />
                        <path d="M1440 392 H1300 L1250 442 H1130 L1085 397 H1040" />
                        <path d="M1440 610 H1260 L1215 655 H1090 L1045 610 H960" />
                        <path d="M1440 632 H1272 L1227 677 H1078 L1033 632 H990" />
                        <path d="M1440 780 H1230 L1185 735 H1050 L1005 780 H890" />
                    </g>

                    <g stroke="#22d3ee" strokeOpacity="0.18" strokeWidth="1.1">
                        <path d="M510 0 V90 L555 135 V210" />
                        <path d="M532 0 V82 L577 127 V185" />
                        <path d="M910 0 V75 L865 120 V190" />
                        <path d="M932 0 V85 L887 130 V170" />
                        <path d="M620 900 V810 L665 765 H775 L820 810 V900" />
                        <path d="M642 900 V822 L677 787 H763 L798 822 V900" />
                        <path d="M360 900 V835 L400 795 H465" />
                        <path d="M1080 900 V825 L1040 785 H975" />
                    </g>

                    <path className="pcb-pulse pcb-pulse-1" d="M0 110 H150 L190 150 H320 L360 190 H420" stroke="url(#pcbPurple)" strokeWidth="2.4" strokeLinecap="round" />
                    <path className="pcb-pulse pcb-pulse-2" d="M1440 120 H1280 L1235 165 H1110 L1065 210 H990" stroke="url(#pcbPink)" strokeWidth="2.4" strokeLinecap="round" />
                    <path className="pcb-pulse pcb-pulse-3" d="M0 540 H160 L205 585 H330 L375 540 H460" stroke="url(#pcbCyan)" strokeWidth="2.2" strokeLinecap="round" />
                    <path className="pcb-pulse pcb-pulse-4" d="M1440 610 H1260 L1215 655 H1090 L1045 610 H960" stroke="url(#pcbPurple)" strokeWidth="2.4" strokeLinecap="round" />
                    <path className="pcb-pulse pcb-pulse-5" d="M0 740 H190 L240 690 H370 L420 740 H540" stroke="url(#pcbPink)" strokeWidth="2" strokeLinecap="round" />
                    <path className="pcb-pulse pcb-pulse-6" d="M1440 370 H1290 L1240 420 H1120 L1075 375 H1000" stroke="url(#pcbCyan)" strokeWidth="2" strokeLinecap="round" />

                    <g>
                        {[
                            [420, 190, "#ec4899"], [390, 212, "#a855f7"], [280, 194, "#f472b6"],
                            [360, 310, "#a855f7"], [330, 332, "#22d3ee"], [460, 540, "#ec4899"],
                            [430, 562, "#a855f7"], [540, 740, "#f472b6"], [490, 762, "#c084fc"],
                            [990, 210, "#22d3ee"], [1030, 232, "#ec4899"], [1150, 209, "#a855f7"],
                            [1000, 375, "#ec4899"], [1040, 397, "#c084fc"], [960, 610, "#ec4899"],
                            [990, 632, "#a855f7"], [890, 780, "#f472b6"], [555, 210, "#a855f7"],
                            [865, 190, "#ec4899"], [465, 795, "#a855f7"], [975, 785, "#22d3ee"],
                        ].map(([cx, cy, color], idx) => (
                            <g key={idx}>
                                <circle cx={cx} cy={cy} r="5.5" fill="#040410" stroke={color} strokeOpacity="0.65" strokeWidth="1.2" />
                                <circle cx={cx} cy={cy} r="2.2" fill={color} fillOpacity="0.95" className="pcb-node-pulse" />
                            </g>
                        ))}
                    </g>
                </svg>

                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "radial-gradient(ellipse 74% 68% at 50% 42%, rgba(4,4,16,0.42) 0%, rgba(4,4,16,0.16) 64%, rgba(4,4,16,0.72) 100%)",
                    }}
                />
            </div>

            {/* Clean Borderless Responsive Navbar */}
            <header className="relative z-20 animate-fadeIn">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-4 flex items-center justify-between gap-3">
                    <button
                        type="button"
                        onClick={handleBackToHome}
                        className="group cursor-pointer inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-transparent hover:bg-purple-500/18 text-slate-300 hover:text-white border-0 shadow-none outline-none transition-all duration-300 shrink-0"
                    >
                        <span className="group-hover:-translate-x-1 group-hover:text-pink-300 transition-all duration-300">
                            <SVGIcon.ArrowLeft />
                        </span>
                        <span className="text-xs uppercase tracking-[0.16em] font-semibold">
                            Back
                        </span>
                    </button>

                    <div className="flex items-center gap-3 sm:gap-5 min-w-0">
                        <div className="hidden md:flex items-center gap-2 text-xs tracking-[0.04em] text-slate-500 min-w-0">
                            <span>~/projects</span>
                            <span className="text-white/20">/</span>
                            <span className="text-pink-400 font-medium truncate max-w-[200px]">
                                {project.title}
                            </span>
                        </div>

                        <div className="inline-flex items-center gap-2 text-[10px] sm:text-[10.5px] uppercase tracking-[0.14em] font-semibold text-slate-200 shrink-0">
                            <span
                                className={`w-2 h-2 rounded-full animate-pulse ${
                                    isLiveAvailable
                                        ? "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.95)]"
                                        : "bg-pink-400 shadow-[0_0_12px_rgba(244,114,182,0.95)]"
                                }`}
                            />
                            <span>{isLiveAvailable ? "Live" : "Upcoming"}</span>
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="h-px bg-gradient-to-r from-transparent via-purple-400/20 to-transparent" />
                </div>
            </header>

            <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-14">
                {/* Hero */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
                    {/* Left Content */}
                    <div className="lg:col-span-5 animate-slideInLeft">
                        <div className="group relative inline-flex items-center mb-4 sm:mb-5 rounded-[6px] bg-[#080614]/90 border border-white/[0.11] backdrop-blur-xl shadow-[0_6px_20px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.06)] font-mono uppercase select-none overflow-hidden transition-colors duration-300 hover:border-pink-400/35">
                            <div className="flex items-center gap-2 pl-2.5 pr-3 py-1.5">
                                <span className="w-[3px] h-3 rounded-full bg-pink-400 shadow-[0_0_10px_#f472b6] animate-pulse" />
                                <span className="text-[10px] font-medium tracking-[0.22em] text-slate-300">
                                    Project
                                </span>
                            </div>
                            <div className="self-stretch w-px bg-white/[0.1]" />
                            <div className="px-2.5 py-1.5 bg-pink-500/[0.12] text-[11px] font-bold tabular-nums tracking-[0.18em] text-pink-200 group-hover:bg-pink-500/[0.2] group-hover:text-white transition-colors duration-300">
                                {String(project.id).padStart(2, "0")}
                            </div>
                        </div>

                        <h1 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-bold tracking-normal leading-[1.12] break-words">
                            <span className="bg-gradient-to-b from-zinc-100 to-slate-400 bg-clip-text text-transparent">
                                {firstTitle}
                            </span>{" "}
                            {remainingTitle && (
                                <span className="bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent drop-shadow-[0_0_22px_rgba(217,70,239,0.28)]">
                                    {remainingTitle}
                                </span>
                            )}
                        </h1>

                        <div className="mt-5 sm:mt-7 mb-5 sm:mb-7 w-24 sm:w-28 h-[3px] rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400/35 shadow-[0_0_18px_rgba(236,72,153,0.65)]" />

                        <p className="text-slate-300/90 text-[15px] sm:text-base lg:text-[17px] leading-7 sm:leading-8 max-w-xl font-normal">
                            {project.desc}
                        </p>

                        {/* Action Buttons */}
                        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap gap-3.5 mt-7 sm:mt-9 w-full">

                            {/* Live Demo - Filled Purple */}
                            <a
                                href={project.liveLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={handleLiveDemoClick}
                                className="live-purple-btn group relative w-full sm:w-auto sm:min-w-[168px] h-[56px] px-6 rounded-[14px] inline-flex items-center justify-center gap-4 text-white font-md text-[14px] tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.97]"
                            >
                                <span>Live demo</span>

                                <span className="text-[17px] leading-none transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">
                                    <ArrowUpRight size={19} />
                                </span>
                            </a>


                            {/* GitHub - Purple Outline */}
                            <a
                                href={project.githubLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={handleGithubClick}
                                className="github-purple-btn group relative w-full sm:w-auto sm:min-w-[188px] h-[56px] px-6 rounded-[14px] inline-flex items-center justify-center gap-3 text-white font-md text-[14px] tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.97]"
                            >
                                <span className="transition-transform duration-300 group-hover:scale-110">
                                    <SVGIcon.Github />
                                </span>

                                <span>Source code</span>
                            </a>

                        </div>
                    </div>

                    {/* Right Preview Card — Borderless Frosted Blur + Animated Float */}
                    <div className="lg:col-span-7 animate-slideInRight">
                        <div className="relative group animate-float-subtle transition-transform duration-500 hover:-translate-y-1.5">
                            <div className="absolute -inset-1.5 rounded-[26px] bg-gradient-to-r from-purple-600/35 via-fuchsia-500/30 to-pink-500/35 opacity-30 blur-xl group-hover:opacity-75 group-hover:blur-2xl transition-all duration-700" />

                            <div className="glass-surface relative overflow-hidden rounded-2xl transition-all duration-500 group-hover:shadow-[0_30px_80px_rgba(0,0,0,0.65),0_0_45px_rgba(217,70,239,0.22)]">
                                <div className="flex items-center justify-between gap-2 sm:gap-3 px-3.5 sm:px-4 py-2.5 sm:py-3 bg-[#0d0a22]/85 backdrop-blur-2xl border-b border-white/[0.07]">
                                    <div className="flex items-center gap-1.5 shrink-0">
                                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400/85" />
                                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
                                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" />
                                    </div>

                                    <div className="flex-1 max-w-[240px] mx-auto px-2.5 sm:px-3 py-1 rounded-lg bg-[#060414]/70 border border-white/[0.06] text-center truncate">
                                        <span className="text-[10px] sm:text-[10.5px] tracking-wide text-slate-400 group-hover:text-pink-200/80 transition-colors">
                                            {getPreviewHost(project.liveLink)}
                                        </span>
                                    </div>

                                    <span className="hidden min-[400px]:inline text-[9.5px] sm:text-[10px] uppercase tracking-[0.16em] text-pink-300/85 font-semibold shrink-0">
                                        Preview
                                    </span>
                                </div>

                                <div className="relative overflow-hidden">
                                    <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-r from-transparent via-white/[0.13] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1100ms] ease-out" />

                                    {imageFailed ? (
                                        <ProjectPreviewFallback project={project} />
                                    ) : (
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            onError={() => setImageFailed(true)}
                                            className="relative z-10 w-full h-auto max-h-[520px] object-cover transition-transform duration-700 group-hover:scale-[1.035] group-hover:brightness-105"
                                        />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Live Stats — Separate Borderless Frosted Cards (Super Responsive) */}
                <section className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-5 mt-10 sm:mt-14 animate-fadeInUp animation-delay-200">
                    {/* Technologies */}
                    <div
                        onMouseMove={handleCardMouseMove}
                        className="glass-surface spotlight-card spotlight-purple group/stat relative rounded-2xl p-5 sm:p-6 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:bg-[#151034]/82 hover:border-purple-400/35 hover:shadow-[0_14px_34px_rgba(0,0,0,0.38),0_0_24px_rgba(168,85,247,0.16)]"
                    >
                        <div className="relative z-10 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-4 min-w-0">
                                <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl bg-gradient-to-br from-purple-500/25 to-indigo-500/18 flex items-center justify-center text-purple-300 group-hover/stat:text-white group-hover/stat:scale-110 group-hover/stat:-rotate-6 group-hover/stat:shadow-[0_0_24px_rgba(168,85,247,0.48)] transition-all duration-300">
                                    <SVGIcon.Cpu />
                                </div>

                                <div className="min-w-0">
                                    <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                                        {String(techCount).padStart(2, "0")}
                                    </div>
                                    <div className="text-xs sm:text-[13px] text-slate-400 group-hover/stat:text-purple-200 transition-colors font-medium truncate">
                                        Technologies
                                    </div>
                                </div>
                            </div>

                            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-purple-300/50 group-hover/stat:text-purple-200 transition-colors shrink-0">
                                Stack
                            </span>
                        </div>

                        <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-purple-400 to-transparent scale-x-0 group-hover/stat:scale-x-100 transition-transform duration-500 ease-out" />
                    </div>

                    {/* Key Features */}
                    <div
                        onMouseMove={handleCardMouseMove}
                        className="glass-surface spotlight-card spotlight-pink group/stat relative rounded-2xl p-5 sm:p-6 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:bg-[#1c1030]/82 hover:border-pink-400/35 hover:shadow-[0_14px_34px_rgba(0,0,0,0.38),0_0_24px_rgba(236,72,153,0.16)]"
                    >
                        <div className="relative z-10 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-4 min-w-0">
                                <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl bg-gradient-to-br from-pink-500/25 to-fuchsia-500/18 flex items-center justify-center text-pink-300 group-hover/stat:text-white group-hover/stat:scale-110 group-hover/stat:rotate-6 group-hover/stat:shadow-[0_0_24px_rgba(236,72,153,0.48)] transition-all duration-300">
                                    <SVGIcon.Layers />
                                </div>

                                <div className="min-w-0">
                                    <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                                        {String(featuresCount).padStart(2, "0")}
                                    </div>
                                    <div className="text-xs sm:text-[13px] text-slate-400 group-hover/stat:text-pink-200 transition-colors font-medium truncate">
                                        Key Features
                                    </div>
                                </div>
                            </div>

                            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-pink-300/50 group-hover/stat:text-pink-200 transition-colors shrink-0">
                                Modules
                            </span>
                        </div>

                        <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-pink-400 to-transparent scale-x-0 group-hover/stat:scale-x-100 transition-transform duration-500 ease-out" />
                    </div>

                    {/* Deployment Status */}
                    <div
                        onMouseMove={handleCardMouseMove}
                        className="glass-surface spotlight-card spotlight-cyan group/stat relative rounded-2xl p-5 sm:p-6 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:bg-[#111738]/82 hover:border-cyan-400/32 hover:shadow-[0_14px_34px_rgba(0,0,0,0.38),0_0_24px_rgba(34,211,238,0.14)]"
                    >
                        <div className="relative z-10 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-4 min-w-0">
                                <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl bg-gradient-to-br from-fuchsia-500/22 to-cyan-500/18 flex items-center justify-center text-cyan-200 group-hover/stat:text-white group-hover/stat:scale-110 group-hover/stat:-rotate-6 group-hover/stat:shadow-[0_0_24px_rgba(34,211,238,0.42)] transition-all duration-300">
                                    <SVGIcon.Rocket />
                                </div>

                                <div className="min-w-0">
                                    <div className="text-2xl sm:text-3xl font-bold tracking-normal text-white flex items-center gap-2.5">
                                        <span>{isLiveAvailable ? "LIVE" : "SOON"}</span>
                                        <span
                                            className={`w-2.5 h-2.5 rounded-full animate-pulse ${
                                                isLiveAvailable
                                                    ? "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.95)]"
                                                    : "bg-pink-400 shadow-[0_0_12px_rgba(244,114,182,0.95)]"
                                            }`}
                                        />
                                    </div>
                                    <div className="text-xs sm:text-[13px] text-slate-400 group-hover/stat:text-cyan-200 transition-colors font-medium truncate">
                                        Demo Status
                                    </div>
                                </div>
                            </div>

                            <span className="text-[10px] font-semibold uppercase tracking-normal text-cyan-300/50 group-hover/stat:text-cyan-200 transition-colors shrink-0">
                                Status
                            </span>
                        </div>

                        <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent scale-x-0 group-hover/stat:scale-x-100 transition-transform duration-500 ease-out" />
                    </div>
                </section>

                {/* Features + Technologies Panels — Borderless Premium Frosted Blur */}
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 mt-5 sm:mt-6 animate-fadeInUp animation-delay-400">
                    {/* Key Features */}
                    <div
                        onMouseMove={handleCardMouseMove}
                        className="glass-surface spotlight-card spotlight-purple relative overflow-hidden rounded-2xl p-5 sm:p-7 lg:p-8 transition-all duration-500 hover:border-purple-400/26 hover:shadow-[0_20px_48px_rgba(0,0,0,0.42),0_0_28px_rgba(168,85,247,0.12)]"
                    >
                        <div className="relative z-10 flex items-center justify-between gap-3 mb-6 sm:mb-7">
                            <div className="flex items-center gap-3.5 min-w-0">
                                <div className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-purple-500/28 to-pink-500/22 flex items-center justify-center text-purple-200 shadow-[0_0_20px_rgba(168,85,247,0.28)]">
                                    <SVGIcon.Star />
                                </div>
                                <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white truncate">
                                    Key Features
                                </h2>
                            </div>
                            <span className="shrink-0 inline-flex items-center px-3 py-1 rounded-full bg-purple-500/12 border border-purple-400/20 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-purple-200">
                                {String(featuresCount).padStart(2, "0")} Items
                            </span>
                        </div>

                        <div className="relative z-10 space-y-2.5 sm:space-y-3">
                            {project.features?.map((feature, index) => (
                                <div
                                    key={index}
                                    className="feature-row group/feature relative flex items-start gap-3.5 sm:gap-4 p-3.5 sm:p-4 rounded-xl bg-[#120e2e]/62 border border-white/[0.08] backdrop-blur-xl hover:bg-[#1a133c]/82 hover:border-purple-400/32 hover:shadow-[0_10px_24px_rgba(0,0,0,0.32),0_0_18px_rgba(168,85,247,0.12)]"
                                >
                                    <div className="relative z-10 w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-xl bg-gradient-to-br from-purple-500/22 to-pink-500/18 flex items-center justify-center text-xs font-bold text-purple-200 group-hover/feature:from-purple-500/70 group-hover/feature:to-pink-500/65 group-hover/feature:text-white group-hover/feature:shadow-[0_0_18px_rgba(236,72,153,0.5)] transition-all duration-300">
                                        {String(index + 1).padStart(2, "0")}
                                    </div>

                                    <div className="flex-1 min-w-0 pt-1">
                                        <p className="text-sm sm:text-[15px] text-slate-300 leading-6 group-hover/feature:text-white transition-colors duration-300 break-words">
                                            {feature}
                                        </p>
                                    </div>

                                    <span className="self-center text-pink-300 opacity-0 group-hover/feature:opacity-100 group-hover/feature:translate-x-0 -translate-x-2 transition-all duration-300 text-sm shrink-0">
                                        →
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Technologies Used — Clean Colorful Borderless Tiles */}
                    <div
                        onMouseMove={handleCardMouseMove}
                        className="glass-surface spotlight-card spotlight-pink relative overflow-hidden rounded-2xl p-5 sm:p-7 lg:p-8 transition-all duration-500 hover:border-pink-400/26 hover:shadow-[0_20px_48px_rgba(0,0,0,0.42),0_0_28px_rgba(236,72,153,0.12)]"
                    >
                        <div className="relative z-10 flex items-center justify-between gap-3 mb-6 sm:mb-7">
                            <div className="flex items-center gap-3.5 min-w-0">
                                <div className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-pink-500/28 to-purple-500/22 flex items-center justify-center text-pink-200 shadow-[0_0_20px_rgba(236,72,153,0.28)]">
                                    <SVGIcon.Code2 />
                                </div>
                                <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white truncate">
                                    Technologies Used
                                </h2>
                            </div>
                            <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/12 border border-pink-400/20 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-pink-200">
                                <span className="w-1.5 h-1.5 rounded-full bg-pink-400 shadow-[0_0_8px_#f472b6] animate-pulse" />
                                Active
                            </span>
                        </div>

                        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-8 sm:gap-y-9 pt-3 pb-1">
                            {project.tech?.map((tech, index) => {
                                const asset = getTechAsset(tech);
                                return (
                                    <div
                                        key={index}
                                        className="group/tech relative flex flex-col items-center justify-center gap-3 text-center select-none cursor-default transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2"
                                    >
                                        {/* Soft brand-colored ambient aura on hover (no box behind icon) */}
                                        <span
                                            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-2/3 w-20 h-20 rounded-full blur-2xl opacity-0 scale-75 group-hover/tech:opacity-100 group-hover/tech:scale-110 transition-all duration-500 ease-out"
                                            style={{ backgroundColor: asset.glow }}
                                        />

                                        <div className="relative z-10 flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/tech:scale-115 group-hover/tech:rotate-2 group-hover/tech:drop-shadow-[0_10px_22px_rgba(0,0,0,0.55)]">
                                            {asset.src ? (
                                                <img
                                                    src={asset.src}
                                                    alt={asset.alt}
                                                    loading="lazy"
                                                    className="w-12 h-12 sm:w-14 sm:h-14 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
                                                />
                                            ) : asset.svg ? (
                                                <span className="inline-flex drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]">
                                                    {asset.svg}
                                                </span>
                                            ) : (
                                                <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center text-purple-300/85">
                                                    <SVGIcon.Code2 />
                                                </div>
                                            )}
                                        </div>

                                        <div className="relative z-10 flex flex-col items-center gap-1.5">
                                            <span className="text-xs sm:text-[13.5px] font-medium tracking-wide text-slate-300 group-hover/tech:text-white leading-tight break-words transition-colors duration-300">
                                                {tech}
                                            </span>
                                            <span
                                                className={`h-[1.5px] w-10 rounded-full bg-gradient-to-r ${asset.bar} scale-x-0 opacity-0 group-hover/tech:scale-x-100 group-hover/tech:opacity-100 transition-all duration-500 ease-out`}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            </main>

            {/* Borderless Frosted Status Modal */}
            {statusModal && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="status-modal-title"
                    onClick={() => setStatusModal(null)}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020108]/82 backdrop-blur-xl animate-backdropIn"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-[435px] animate-modalZoomIn"
                    >
                        <div
                            className={`absolute -inset-1 rounded-[26px] blur-xl opacity-55 ${
                                statusModal.type === "live"
                                    ? "bg-gradient-to-br from-purple-500 via-fuchsia-500 to-pink-500"
                                    : "bg-gradient-to-br from-purple-500 via-indigo-500 to-cyan-400"
                            }`}
                        />

                        <div className="glass-modal relative rounded-3xl p-6 sm:p-8">
                            <button
                                type="button"
                                onClick={() => setStatusModal(null)}
                                aria-label="Close modal"
                                className="cursor-pointer absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.09] hover:bg-pink-500/18 hover:border-pink-400/35 flex items-center justify-center text-slate-300 hover:text-white hover:rotate-90 transition-all duration-300"
                            >
                                <SVGIcon.Close />
                            </button>

                            <div className="flex justify-center mb-5 animate-stagger-1">
                                <span
                                    className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.18em] ${
                                        statusModal.type === "live"
                                            ? "bg-pink-500/18 text-pink-200"
                                            : "bg-purple-500/18 text-purple-200"
                                    }`}
                                >
                                    <span
                                        className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                                            statusModal.type === "live" ? "bg-pink-400" : "bg-cyan-400"
                                        }`}
                                    />
                                    {statusModal.type === "live"
                                        ? "Deployment • Upcoming"
                                        : "Access • Private Repo"}
                                </span>
                            </div>

                            <div className="flex justify-center mb-6 animate-stagger-1">
                                <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
                                    <div
                                        className={`absolute inset-0 rounded-full blur-xl opacity-55 animate-pulse-soft ${
                                            statusModal.type === "live" ? "bg-pink-500/50" : "bg-purple-500/50"
                                        }`}
                                    />
                                    <div
                                        className={`relative w-16 h-16 rounded-2xl flex items-center justify-center ${
                                            statusModal.type === "live"
                                                ? "bg-gradient-to-br from-purple-500/35 to-pink-500/28 text-pink-100 shadow-[0_0_28px_rgba(236,72,153,0.4)]"
                                                : "bg-gradient-to-br from-purple-500/35 to-cyan-500/22 text-purple-100 shadow-[0_0_28px_rgba(168,85,247,0.4)]"
                                        }`}
                                    >
                                        <span className="inline-flex animate-icon-wiggle">
                                            {statusModal.type === "live" ? (
                                                <SVGIcon.GlobeSoon />
                                            ) : (
                                                <SVGIcon.ShieldLock />
                                            )}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="text-center animate-stagger-2">
                                <h3
                                    id="status-modal-title"
                                    className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-2.5"
                                >
                                    {statusModal.type === "live"
                                        ? "Live Demo Not Available"
                                        : "GitHub Source Code is Private"}
                                </h3>

                                <p className="text-sm text-slate-300/85 leading-7 mb-6">
                                    {statusModal.type === "live"
                                        ? "This project isn't live on the internet yet. We're polishing the final details and it will be deployed soon!"
                                        : "The source code for this project is private on GitHub to protect proprietary work. You can still explore the project details and features."}
                                </p>

                                <div className="flex items-center justify-center gap-2 flex-wrap mb-7">
                                    {statusModal.type === "live" ? (
                                        <>
                                            <span className="px-3 py-1 rounded-full bg-purple-500/16 text-xs text-purple-200 font-medium">
                                                In Active Polish
                                            </span>
                                            <span className="px-3 py-1 rounded-full bg-pink-500/16 text-xs text-pink-200 font-medium">
                                                Launching Soon
                                            </span>
                                        </>
                                    ) : (
                                        <>
                                            <span className="px-3 py-1 rounded-full bg-purple-500/16 text-xs text-purple-200 font-medium">
                                                Private Repository
                                            </span>
                                            <span className="px-3 py-1 rounded-full bg-cyan-500/16 text-xs text-cyan-200 font-medium">
                                                Protected Source
                                            </span>
                                        </>
                                    )}
                                </div>
                            </div>

                            <div className="animate-stagger-3">
                                <button
                                    type="button"
                                    onClick={() => setStatusModal(null)}
                                    className={`group/btn cursor-pointer relative overflow-hidden w-full h-12 px-6 rounded-2xl font-semibold text-sm text-white flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] ${
                                        statusModal.type === "live"
                                            ? "bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 hover:shadow-[0_12px_36px_rgba(236,72,153,0.5)]"
                                            : "bg-gradient-to-r from-purple-600 via-indigo-500 to-cyan-500 hover:shadow-[0_12px_36px_rgba(168,85,247,0.5)]"
                                    }`}
                                >
                                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                                    <span className="relative z-10 flex items-center gap-2">
                                        <SVGIcon.CheckCircle />
                                        <span>Got it, Back to Project</span>
                                    </span>
                                    <span className="relative z-10 transition-transform duration-300 group-hover/btn:translate-x-1">
                                        →
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                /* Clean Uniform Frosted Glass Surfaces — Crisp Even 1px Borders */
                .glass-surface {
                    background: rgba(13, 10, 32, 0.70);
                    border: 1px solid rgba(255, 255, 255, 0.085);
                    backdrop-filter: blur(24px) saturate(140%);
                    -webkit-backdrop-filter: blur(24px) saturate(140%);
                    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.36);
                }

                .glass-btn {
                    background: rgba(15, 11, 38, 0.76);
                    border: 1px solid rgba(255, 255, 255, 0.10);
                    backdrop-filter: blur(20px);
                    -webkit-backdrop-filter: blur(20px);
                    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.30);
                }
                .glass-btn-pink:hover {
                    background: linear-gradient(135deg, rgba(88, 28, 135, 0.82), rgba(131, 24, 67, 0.78));
                    border-color: rgba(244, 114, 182, 0.42);
                    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.40), 0 0 26px rgba(236, 72, 153, 0.28);
                }
                .glass-btn-purple:hover {
                    background: linear-gradient(135deg, rgba(59, 7, 100, 0.85), rgba(76, 29, 149, 0.82));
                    border-color: rgba(192, 132, 252, 0.42);
                    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.40), 0 0 26px rgba(168, 85, 247, 0.28);
                }

                .glass-modal {
                    background: rgba(13, 10, 32, 0.88);
                    border: 1px solid rgba(255, 255, 255, 0.11);
                    backdrop-filter: blur(28px) saturate(145%);
                    -webkit-backdrop-filter: blur(28px) saturate(145%);
                    box-shadow: 0 24px 68px rgba(0, 0, 0, 0.62);
                }

                .glass-sheen {
                    position: absolute;
                    inset: 0;
                    pointer-events: none;
                    background: linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.18) 50%, transparent 80%);
                    transform: translate3d(-125%, 0, 0);
                    transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
                }
                .group:hover .glass-sheen {
                    transform: translate3d(125%, 0, 0);
                }

                .spotlight-card::before {
                    content: "";
                    position: absolute;
                    inset: 0;
                    pointer-events: none;
                    opacity: 0;
                    transition: opacity 0.35s ease;
                }
                .spotlight-purple::before {
                    background: radial-gradient(340px circle at var(--mx, 50%) var(--my, 50%), rgba(168, 85, 247, 0.16), transparent 65%);
                }
                .spotlight-pink::before {
                    background: radial-gradient(340px circle at var(--mx, 50%) var(--my, 50%), rgba(236, 72, 153, 0.15), transparent 65%);
                }
                .spotlight-cyan::before {
                    background: radial-gradient(340px circle at var(--mx, 50%) var(--my, 50%), rgba(34, 211, 238, 0.14), transparent 65%);
                }
                .spotlight-card:hover::before {
                    opacity: 1;
                }

                .bg-pcb-grid {
                    background-image:
                        linear-gradient(rgba(168, 85, 247, 0.055) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(236, 72, 153, 0.045) 1px, transparent 1px);
                    background-size: 48px 48px;
                    -webkit-mask-image: radial-gradient(ellipse 90% 85% at 50% 45%, #000 32%, transparent 100%);
                    mask-image: radial-gradient(ellipse 90% 85% at 50% 45%, #000 32%, transparent 100%);
                }

                .bg-pcb-grid-fine {
                    background-image:
                        linear-gradient(rgba(168, 85, 247, 0.07) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(236, 72, 153, 0.06) 1px, transparent 1px);
                    background-size: 28px 28px;
                }

                @keyframes pcbPulseFlow {
                    0% { stroke-dashoffset: 620; opacity: 0; }
                    12% { opacity: 1; }
                    82% { opacity: 1; }
                    100% { stroke-dashoffset: -120; opacity: 0; }
                }
                .pcb-pulse {
                    stroke-dasharray: 95 560;
                    animation: pcbPulseFlow 6.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
                }
                .pcb-pulse-1 { animation-duration: 5.8s; animation-delay: 0s; }
                .pcb-pulse-2 { animation-duration: 6.8s; animation-delay: 1.2s; }
                .pcb-pulse-3 { animation-duration: 6.4s; animation-delay: 2.3s; }
                .pcb-pulse-4 { animation-duration: 7.4s; animation-delay: 0.7s; }
                .pcb-pulse-5 { animation-duration: 7.8s; animation-delay: 2.9s; }
                .pcb-pulse-6 { animation-duration: 6.6s; animation-delay: 3.6s; }

                @keyframes pcbNodePulse {
                    0%, 100% { opacity: 0.45; }
                    50% { opacity: 1; }
                }
                .pcb-node-pulse {
                    animation: pcbNodePulse 2.8s ease-in-out infinite;
                }

                .feature-row {
                    transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
                                background-color 0.28s ease,
                                border-color 0.28s ease,
                                box-shadow 0.28s ease;
                    will-change: transform;
                }
                .feature-row:hover {
                    transform: translate3d(5px, 0, 0);
                }

                .tech-tile {
                    transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1),
                                background-color 0.28s ease,
                                border-color 0.28s ease,
                                box-shadow 0.28s ease;
                    will-change: transform;
                }
                .tech-tile:hover {
                    transform: translate3d(0, -6px, 0) scale(1.02);
                }
                .tech-sweep {
                    transform: translate3d(-100%, 0, 0);
                    transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
                }
                .tech-tile:hover .tech-sweep {
                    transform: translate3d(100%, 0, 0);
                }

                @keyframes floatSubtle {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-6px); }
                }
                @keyframes pulseSoft {
                    0%, 100% { transform: scale(0.95); opacity: 0.5; }
                    50% { transform: scale(1.08); opacity: 0.9; }
                }
                @keyframes iconWiggle {
                    0%, 100% { transform: rotate(0deg) scale(1); }
                    15% { transform: rotate(-14deg) scale(1.08); }
                    30% { transform: rotate(14deg) scale(1.08); }
                    45% { transform: rotate(-10deg) scale(1.04); }
                    60% { transform: rotate(10deg) scale(1.04); }
                    75% { transform: rotate(-4deg) scale(1.02); }
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(22px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes slideInLeft {
                    from { opacity: 0; transform: translateX(-28px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                @keyframes slideInRight {
                    from { opacity: 0; transform: translateX(28px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                @keyframes backdropIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes modalZoomIn {
                    from { opacity: 0; transform: scale(0.9) translateY(20px); }
                    to { opacity: 1; transform: scale(1) translateY(0); }
                }
                @keyframes staggerReveal {
                    from { opacity: 0; transform: translateY(12px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .animate-float-subtle { animation: floatSubtle 6s ease-in-out infinite; }
                .animate-pulse-soft { animation: pulseSoft 7s ease-in-out infinite; }
                .animate-icon-wiggle { animation: iconWiggle 1.8s ease-in-out infinite; }
                .animation-delay-200 { animation-delay: 0.14s; }
                .animation-delay-400 { animation-delay: 0.28s; }
                .animate-fadeIn { animation: fadeIn 0.65s ease-out both; }
                .animate-fadeInUp { animation: fadeInUp 0.72s ease-out both; }
                .animate-slideInLeft { animation: slideInLeft 0.75s cubic-bezier(0.22, 1, 0.36, 1) both; }
                .animate-slideInRight { animation: slideInRight 0.75s cubic-bezier(0.22, 1, 0.36, 1) both; }
                .animate-backdropIn { animation: backdropIn 0.22s ease-out both; }
                .animate-modalZoomIn { animation: modalZoomIn 0.36s cubic-bezier(0.16, 1, 0.3, 1) both; }
                .animate-stagger-1 { animation: staggerReveal 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.08s both; }
                .animate-stagger-2 { animation: staggerReveal 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.16s both; }
                .animate-stagger-3 { animation: staggerReveal 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.24s both; }
            `}</style>
        </div>
    );
};

export default function App() {
    return <ProjectDetails />;
}