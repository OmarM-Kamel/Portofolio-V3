import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code, Award, Zap, ChevronDown } from "lucide-react";
import ProjectCard from "../Components/ProjectCard";
import CertificateCard from "../Components/CertifcateCard";
import AOS from "aos";
import "aos/dist/aos.css";

const projects = [
    {
        id: 1,
        title: "Premium Web Dock",
        image: "Screenshot (192).png",
        desc: "Developed an ultra-premium, system feature section designed for next-gen SaaS platforms.",
        liveLink: "https://webdock.vercel.app/",
        detailsLink: "#/project/1"
    },
    {
        id: 2,
        title: "QR Code Generator",
        image: "QRCode.png",
        desc: "An elegant, glassmorphic web app that instantly converts text or URLs into QR codes, featuring quick downloading and native sharing.",
        liveLink: "https://omarm-kamel.github.io/QR-Code/",
        detailsLink: "#/project/2"
    },
    {
        id: 3,
        title: "Ai Solutions",
        image: "Screenshot (34).png",
        desc: "NEXA Solution is an all-in-one IT support and digital solutions platform helping businesses and individuals solve technical challenges quickly and effectively. It offers computer and network repair, preventive IT maintenance, CCTV installation, responsive website development, IT consulting, and certified pre-owned laptops backed by 24/7 support.",
        liveLink: "https://github.com/OmarM-Kamel/AI_IT-Solution",
        detailsLink: "#/project/3"
    },
    {
        id: 4,
        title: "Crop Care Ai",
        image: "CropCareAi.png",
        desc: "A platform dedicated to revolutionizing agriculture and simplifying farming for everyone.",
        liveLink: "https://omarm-kamel.github.io/Crop-Care-Ai/",
        detailsLink: "#/project/4"
    },
    {
        id: 5,
        title: "Crop-Care With Py",
        image: "MVP.png",
        desc: "A Early Prototype MVP For Crop Care AI With Python",
        liveLink: "https://colab.research.google.com/drive/1xJKbtKCb3ovfxXJqGfRY-BmY_t53RFu7?usp=sharing",
        detailsLink: "#/project/5"
    },
    {
        id: 6,
        title: "ContCreator",
        image: "cont-creator.jpeg",
        desc: "Techook Studio is a next-gen AI content studio built in a sleek dark workspace for creators looking to make scroll-stopping content. It brings essential creative tools together in one place—letting users generate hooks, design engaging stories, and organize content plans in a few clicks—alongside AI chatbots, studio workflows, documentation, and a free get-started experience with no credit card required.",
        liveLink: "#",
        detailsLink: "#/project/6"
    },
];

const certificates = [
    {
        id: 1,
        title: "Computer Course",
        issuer: "Almentor Computer Course LV2",
        image: "Certifcate1.jpeg",
        link: "#"
    },
    {
        id: 2,
        title: "Data Orgnization",
        issuer: "Data Orgnization from huawei",
        image: "Hwawi.png",
        link: "#"
    },
    {
        id: 3,
        title: "Data Management",
        issuer: "Data Management from huawei",
        image: "photo - Copy.png",
        link: "#"
    },
    {
        id: 4,
        title: "Python Basics",
        issuer: "Huawei",
        image: "Py.png",
        link: "#"
    },
    {
        id: 5,
        title: "CRA Training Program [Data Orgnization]",
        issuer: "Huawei",
        image: "Data.png",
        link: "#"
    },
    {
        id: 6,
        title: "CRA Training Program [Data Management]",
        issuer: "IBM",
        image: "Info.png",
        link: "#"
    },
    {
        id: 7,
        title: "OverView Of Ai",
        issuer: "Huawei",
        image: "Ai.png",
        link: "#"
    },
    {
        id: 8,
        title: "Ai & Data Analysis",
        issuer: "ISchool",
        image: "Cirtificate2.jpeg",
        link: "#"
    },
];

const techIcons = {
    express: (
        <svg viewBox="0 0 64 64" className="w-8 h-8" fill="none" aria-hidden="true">
            <text
                x="32"
                y="42"
                textAnchor="middle"
                fill="#f8fafc"
                fontSize="30"
                fontWeight="700"
                fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
                letterSpacing="-2"
            >
                ex
            </text>
            <path
                d="M14 48.5H50"
                stroke="#34d399"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeOpacity="0.9"
            />
        </svg>
    ),
    vercel: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" aria-hidden="true">
            <path d="M12 2L24 21H0L12 2Z" />
        </svg>
    ),
    git: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#ff5a3c]" aria-hidden="true">
            <path d="M23.546 10.93L13.067.452a1.55 1.55 0 0 0-2.188 0L8.708 2.627l2.76 2.76a1.838 1.838 0 0 1 2.327 2.341l2.66 2.66a1.838 1.838 0 0 1 1.9 3.039 1.837 1.837 0 0 1-2.6-2.597l-2.48-2.48v6.53a1.838 1.838 0 0 1-1.51 3.12 1.837 1.837 0 0 1-1.3-3.133V8.27a1.838 1.838 0 0 1-.998-2.41L7.34 3.74.452 10.628a1.55 1.55 0 0 0 0 2.188l10.48 10.48a1.55 1.55 0 0 0 2.186 0l10.428-10.428a1.55 1.55 0 0 0 0-2.188z" />
        </svg>
    ),
    github: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white" aria-hidden="true">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
    ),
    genai: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
            <defs>
                <linearGradient id="genAiIconGrad" x1="15%" y1="85%" x2="85%" y2="15%">
                    <stop offset="0%" stopColor="#1BA1E3" />
                    <stop offset="28%" stopColor="#4E82EE" />
                    <stop offset="62%" stopColor="#9B72CB" />
                    <stop offset="100%" stopColor="#D96570" />
                </linearGradient>
                <linearGradient id="genAiSmallGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#9B72CB" />
                    <stop offset="100%" stopColor="#D96570" />
                </linearGradient>
            </defs>
            <path
                d="M12 2.2C12.35 7.45 16.55 11.65 21.8 12C16.55 12.35 12.35 16.55 12 21.8C11.65 16.55 7.45 12.35 2.2 12C7.45 11.65 11.65 7.45 12 2.2Z"
                fill="url(#genAiIconGrad)"
            />
            <path
                d="M19 2.5C19.18 4.45 20.55 5.82 22.5 6C20.55 6.18 19.18 7.55 19 9.5C18.82 7.55 17.45 6.18 15.5 6C17.45 5.82 18.82 4.45 19 2.5Z"
                fill="url(#genAiSmallGrad)"
            />
            <circle cx="5.2" cy="18.8" r="1.4" fill="#4E82EE" />
        </svg>
    ),
};

const allTech = [
    { name: "HTML5", category: "Markup", percent: 95, icon: "html.svg", accentHex: "#fb923c", rgb: "251, 146, 60" },
    { name: "CSS3", category: "Styling", percent: 90, icon: "css.svg", accentHex: "#38bdf8", rgb: "56, 189, 248" },
    { name: "JavaScript", category: "Language", percent: 85, icon: "javascript.svg", accentHex: "#fde047", rgb: "253, 224, 71" },
    { name: "Tailwind CSS", category: "CSS Framework", percent: 90, icon: "tailwind.svg", accentHex: "#22d3ee", rgb: "34, 211, 238" },
    { name: "Bootstrap", category: "UI Framework", percent: 85, icon: "bootstrap.svg", accentHex: "#c084fc", rgb: "192, 132, 252" },
    { name: "Python", category: "Language", percent: 92, icon: "python.png", accentHex: "#60a5fa", rgb: "96, 165, 250" },
    { name: "React", category: "UI Library", percent: 90, icon: "reactjs.svg", accentHex: "#38bdf8", rgb: "56, 189, 248" },
    { name: "Node.js", category: "JS Runtime", percent: 85, icon: "nodejs.svg", accentHex: "#4ade80", rgb: "74, 222, 128" },
    { name: "Express.js", category: "Backend Framework", percent: 82, svg: techIcons.express, accentHex: "#34d399", rgb: "52, 211, 153" },
    { name: "Firebase", category: "Backend Services", percent: 80, icon: "firebase.svg", accentHex: "#fbbf24", rgb: "251, 191, 36" },
    { name: "Material UI", category: "Component Library", percent: 88, icon: "MUI.svg", accentHex: "#818cf8", rgb: "129, 140, 248" },
    { name: "Git", category: "Version Control", percent: 85, svg: techIcons.git, accentHex: "#ff6b4a", rgb: "255, 107, 74" },
    {
        name: "GitHub",
        category: "Code Hosting",
        percent: 88,
        svg: techIcons.github,
        accentHex: "#cbd5e1",
        rgb: "51, 65, 85",
        cardBg: "#0a0c12",
        badgeBg: "linear-gradient(145deg, #0d1117, #161b22)",
        barGradient: "linear-gradient(90deg, #334155, #cbd5e1)",
    },
    {
        name: "Vercel",
        category: "Deployment",
        percent: 90,
        svg: techIcons.vercel,
        accentHex: "#e4e4e7",
        rgb: "39, 39, 42",
        cardBg: "#050507",
        badgeBg: "linear-gradient(145deg, #000000, #141418)",
        barGradient: "linear-gradient(90deg, #3f3f46, #f4f4f5)",
    },
    { name: "Generative AI", category: "AI & LLMs", percent: 86, svg: techIcons.genai, accentHex: "#e879f9", rgb: "232, 121, 249" },
];

const Portfolio = () => {
    const [activeTab, setActiveTab] = useState("projects");
    const [visibleCerts, setVisibleCerts] = useState(6);
    const tabs = [
        { id: "projects", label: "Projects", icon: Code },
        { id: "certificates", label: "Certificates", icon: Award },
        { id: "skills", label: "Tech Stack", icon: Zap },
    ];

    const [showAllProjects, setShowAllProjects] = useState(false);

    const visibleProjects = showAllProjects
        ? projects
        : projects.slice(0, 6);

    return (
        <section className="w-full py-20 text-white overflow-hidden" id="portofolio">
            <div className="max-w-6xl mx-auto px-6 relative">

            {/* 🔥 Title Section */}
            <div className="relative text-center pb-12 sm:pb-16 pt-2 px-3 sm:px-6 bg-transparent" data-aos="fade-up" data-aos-duration="1000">
                <style>{`
                    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

                    .font-digital {
                        font-family: 'Orbitron', ui-sans-serif, system-ui, sans-serif;
                    }
                    .font-digital-mono {
                        font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
                    }

                    /* Balanced digital gradient flow (one notch brighter, no white wash) */
                    @keyframes digitalGradientFlow {
                        0% { background-position: 0% 50%; }
                        50% { background-position: 100% 50%; }
                        100% { background-position: 0% 50%; }
                    }
                    .digital-heading {
                        background: linear-gradient(
                            105deg,
                            #6366f1 0%,
                            #818cf8 24%,
                            #9333ea 48%,
                            #22d3ee 74%,
                            #6366f1 100%
                        );
                        background-size: 220% auto;
                        -webkit-background-clip: text;
                        background-clip: text;
                        -webkit-text-fill-color: transparent;
                        animation: digitalGradientFlow 6.5s ease-in-out infinite;
                    }

                    /* Transparent chamfered cyber badge + laser scan */
                    .digital-badge {
                        clip-path: polygon(10px 0%, 100% 0%, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0% 100%, 0% 10px);
                        background: transparent;
                        border: 1px solid rgba(129, 140, 248, 0.45);
                    }
                    @keyframes badgeScan {
                        0% { transform: translate3d(-120%, 0, 0); }
                        100% { transform: translate3d(220%, 0, 0); }
                    }
                    .digital-badge-scan {
                        animation: badgeScan 3.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
                    }

                    /* Blinking terminal cursor */
                    @keyframes digitalBlink {
                        0%, 49% { opacity: 1; }
                        50%, 100% { opacity: 0; }
                    }
                    .digital-cursor {
                        animation: digitalBlink 1.1s steps(1) infinite;
                    }

                    /* Equalizer signal bars inside badge */
                    @keyframes signalBar {
                        0%, 100% { transform: scaleY(0.35); opacity: 0.65; }
                        50% { transform: scaleY(1); opacity: 1; }
                    }
                    .signal-bar-1 { animation: signalBar 1.1s ease-in-out infinite; }
                    .signal-bar-2 { animation: signalBar 1.1s ease-in-out 0.18s infinite; }
                    .signal-bar-3 { animation: signalBar 1.1s ease-in-out 0.36s infinite; }

                    /* Full-height scanline (works cleanly on both 2-line mobile & 1-line desktop) */
                    @keyframes titleLaser {
                        0% { top: 0%; opacity: 0; }
                        15% { opacity: 0.75; }
                        85% { opacity: 0.75; }
                        100% { top: 100%; opacity: 0; }
                    }
                    .title-laser-line {
                        animation: titleLaser 4s ease-in-out infinite;
                    }

                    /* Divider energy beam */
                    @keyframes beamSweep {
                        0% { transform: translate3d(-100%, 0, 0); }
                        100% { transform: translate3d(100%, 0, 0); }
                    }
                    .divider-beam {
                        animation: beamSweep 3.4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
                    }

                    /* Subtle HUD corner breathing */
                    @keyframes cornerPulse {
                        0%, 100% { opacity: 0.5; }
                        50% { opacity: 1; }
                    }
                    .hud-corner {
                        animation: cornerPulse 2.8s ease-in-out infinite;
                    }
                `}</style>

                {/* Digital Cyber Badge */}
                <div className="relative inline-flex items-center justify-center gap-2 sm:gap-3 mb-5 sm:mb-7 max-w-full">
                    <span className="hidden sm:block w-10 md:w-16 h-px bg-gradient-to-r from-transparent via-[#6366f1]/50 to-[#818cf8]/85" />

                    <div className="digital-badge relative overflow-hidden inline-flex items-center gap-2 sm:gap-2.5 px-3 sm:px-4 py-1.5 max-w-full">
                        {/* Moving scan highlight across badge */}
                        <div
                            className="digital-badge-scan pointer-events-none absolute inset-y-0 left-0 w-1/3"
                            style={{
                                background: "linear-gradient(90deg, transparent, rgba(34, 211, 238, 0.28), transparent)",
                            }}
                        />

                        {/* Animated signal bars */}
                        <span className="relative z-10 inline-flex items-end gap-[2px] h-3 shrink-0" aria-hidden="true">
                            <span className="signal-bar-1 w-[2px] h-3 rounded-full bg-[#22d3ee] origin-bottom" />
                            <span className="signal-bar-2 w-[2px] h-3 rounded-full bg-[#818cf8] origin-bottom" />
                            <span className="signal-bar-3 w-[2px] h-3 rounded-full bg-[#a855f7] origin-bottom" />
                        </span>

                        <span className="font-digital-mono relative z-10 text-[9.5px] sm:text-[11px] font-medium uppercase tracking-[0.14em] sm:tracking-[0.22em] text-[#c7d2fe] whitespace-nowrap">
                            SYS_01 // PORTFOLIO.INDEX
                        </span>

                        <span className="digital-cursor relative z-10 inline-block w-[5px] sm:w-[6px] h-[10px] sm:h-[11px] bg-[#22d3ee] shrink-0" />
                    </div>

                    <span className="hidden sm:block w-10 md:w-16 h-px bg-gradient-to-l from-transparent via-[#9333ea]/50 to-[#22d3ee]/85" />
                </div>

                {/* Main Digital Heading with HUD Frame & Scan Line */}
                <div className="relative block w-fit max-w-full mx-auto px-5 sm:px-10 md:px-12 py-3 sm:py-4 overflow-hidden bg-transparent">
                    {/* Corner HUD brackets */}
                    <span className="hud-corner absolute top-0 left-0 w-3 h-3 sm:w-4 sm:h-4 border-t-2 border-l-2 border-[#6366f1] pointer-events-none" />
                    <span className="hud-corner absolute top-0 right-0 w-3 h-3 sm:w-4 sm:h-4 border-t-2 border-r-2 border-[#a855f7] pointer-events-none" />
                    <span className="hud-corner absolute bottom-0 left-0 w-3 h-3 sm:w-4 sm:h-4 border-b-2 border-l-2 border-[#9333ea] pointer-events-none" />
                    <span className="hud-corner absolute bottom-0 right-0 w-3 h-3 sm:w-4 sm:h-4 border-b-2 border-r-2 border-[#22d3ee] pointer-events-none" />

                    {/* Full-height laser scan line */}
                    <div
                        className="title-laser-line pointer-events-none absolute inset-x-0 h-[1.5px]"
                        style={{
                            background: "linear-gradient(90deg, transparent, rgba(34, 211, 238, 0.8), rgba(129, 140, 248, 0.8), transparent)",
                        }}
                    />

                    <h2 className="font-digital digital-heading text-[clamp(1.75rem,7.2vw,3.1rem)] font-bold uppercase tracking-[0.1em] sm:tracking-[0.14em] md:tracking-[0.12em] leading-[1.2] sm:leading-[1.18] select-none">
                        <span className="block sm:inline">Portfolio</span>
                        <span className="block sm:inline sm:ml-4 md:ml-5">Showcase</span>
                    </h2>
                </div>

                {/* Animated Digital Divider */}
                <div className="relative flex items-center justify-center gap-2.5 sm:gap-3.5 mt-4 sm:mt-6 mb-4 sm:mb-5">
                    <div className="relative w-14 sm:w-28 md:w-36 h-[1.5px] bg-[#312e81]/60 overflow-hidden rounded-full">
                        <div
                            className="divider-beam absolute inset-0"
                            style={{
                                background: "linear-gradient(90deg, transparent, #818cf8, #22d3ee, transparent)",
                            }}
                        />
                    </div>

                    <span className="font-digital-mono text-[10px] sm:text-[11px] tracking-[0.22em] text-[#818cf8] uppercase select-none">
                        &lt;/&gt;
                    </span>

                    <div className="relative w-14 sm:w-28 md:w-36 h-[1.5px] bg-[#312e81]/60 overflow-hidden rounded-full">
                        <div
                            className="divider-beam absolute inset-0"
                            style={{
                                background: "linear-gradient(90deg, transparent, #a855f7, #22d3ee, transparent)",
                            }}
                        />
                    </div>
                </div>

                {/* Subtitle */}
                <p className="relative text-slate-400/90 max-w-[95%] sm:max-w-xl md:max-w-2xl mx-auto text-[13.5px] sm:text-[15px] md:text-base leading-relaxed tracking-[0.015em]">
                    Explore my journey through projects, certifications, and technical expertise.
                    Each section represents a milestone in my continuous learning path.
                </p>
            </div>

                <div
                    className="w-full mb-8 lg:w-[103%] lg:-ml-[1.5%] xl:w-[106%] xl:-ml-[3%]"
                    data-aos="fade-up"
                    data-aos-duration="1000"
                >
                <div className="relative flex items-center w-full gap-2 p-1.5 md:p-2 rounded-2xl bg-gradient-to-br from-[#11132b]/90 via-[#0b1024]/90 to-[#071426]/90 border border-white/10 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.35)] overflow-hidden">

                    {/* Ambient Glow */}
                    <div className="absolute -top-20 left-1/4 w-64 h-32 bg-purple-600/20 blur-[70px] rounded-full pointer-events-none" />
                    <div className="absolute -bottom-20 right-1/4 w-64 h-32 bg-blue-600/15 blur-[70px] rounded-full pointer-events-none" />

                    {tabs.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;

                    return (
                        <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`relative z-10 flex-1 min-w-0 flex flex-col items-center justify-center gap-1 md:gap-2 min-h-[65px] md:min-h-[85px] px-2 md:px-4 py-2 rounded-xl md:rounded-2xl cursor-pointer select-none font-bold transition-all duration-300 group text-[11px] sm:text-sm md:text-base whitespace-nowrap ${
                            isActive
                            ? "text-white"
                            : "text-gray-400 hover:text-white"
                        }`}
                        >
                        {isActive && (
                            <motion.div
                            layoutId="activeTabGlow"
                            className="absolute inset-0 rounded-xl md:rounded-2xl bg-gradient-to-br from-purple-500/25 via-indigo-500/15 to-blue-500/10 border border-purple-400/30 shadow-[0_0_30px_rgba(139,92,246,0.18)]"
                            transition={{
                                type: "spring",
                                stiffness: 350,
                                damping: 30,
                            }}
                            />
                        )}

                        <div className="absolute inset-0 rounded-xl md:rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                        <Icon
                            className={`relative z-10 w-5 h-5 md:w-6 md:h-6 transition-all duration-300 ${
                            isActive
                                ? "text-purple-300 drop-shadow-[0_0_10px_rgba(168,85,247,0.7)]"
                                : "text-gray-400 group-hover:text-purple-300"
                            }`}
                            strokeWidth={1.8}
                        />

                        <span className="relative z-10 tracking-wide">
                            {item.label}
                        </span>

                        {isActive && (
                            <motion.div
                            layoutId="activeIndicator"
                            className="absolute bottom-1.5 md:bottom-2 w-8 md:w-12 h-[2px] rounded-full bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 shadow-[0_0_10px_rgba(168,85,247,0.8)]"
                            transition={{
                                type: "spring",
                                stiffness: 350,
                                damping: 30,
                            }}
                            />
                        )}
                        </button>
                    );
                    })}
                </div>
                </div>
                {/* Content Area */}
                <div className="min-h-[500px]">
                    <AnimatePresence mode="wait">

                        {/* Projects Grid */}
                        {activeTab === "projects" && (
                            <motion.div
                                key="projects-tab"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.5 }}
                                className="flex flex-col items-center w-full"
                            >
                                <motion.div
                                    layout
                                    className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-3 xl:gap-5 max-w-7xl mx-auto w-full"
                                >
                                    <AnimatePresence mode="popLayout">
                                        {visibleProjects.map((project) => (
                                            <motion.div
                                                key={project.id}
                                                layout
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.9 }}
                                                transition={{ duration: 0.3 }}
                                                className="w-full"
                                            >
                                                <ProjectCard project={project} />
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </motion.div>

                                {projects.length > 6 && (
                                    <motion.div
                                        layout
                                        className="flex justify-start w-full max-w-7xl mx-auto mt-10 px-1"
                                    >
                                        <button
                                            onClick={() => setShowAllProjects(!showAllProjects)}
                                            className="
                                                relative flex items-center gap-2 px-4 py-2 rounded-md
                                                text-white font-semibold
                                                bg-white/5 border border-white/10
                                                backdrop-blur-xl
                                                hover:bg-white/10
                                                hover:border-purple-500/40
                                                transition-all duration-300
                                                hover:scale-105
                                                shadow-lg overflow-hidden group cursor-pointer
                                            "
                                        >
                                            <span className="
                                                absolute inset-0
                                                bg-gradient-to-r from-purple-500/10 to-blue-500/10
                                                opacity-0 group-hover:opacity-100
                                                transition-opacity duration-300
                                            " />

                                            <span className="relative z-10 text-sm">
                                                {showAllProjects ? "Show Less" : "Show More"}
                                            </span>

                                            <ChevronDown
                                                className={`
                                                    relative z-10 w-5 h-5
                                                    transition-transform duration-300
                                                    ${showAllProjects ? "rotate-180" : "rotate-0"}
                                                `}
                                            />
                                        </button>
                                    </motion.div>
                                )}
                            </motion.div>
                        )}

                        {/* 💎 Tech Stack Section */}
                        {activeTab === "skills" && (
                            <motion.div
                                key="skills"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{ duration: 0.4 }}
                                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-4 w-full"
                            >
                                <style>{`
                                    .tech-card {
                                        transform: translate3d(0, 0, 0);
                                        transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1),
                                                    box-shadow 0.38s cubic-bezier(0.22, 1, 0.36, 1);
                                        will-change: transform;
                                        backface-visibility: hidden;
                                        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
                                    }
                                    .tech-card:hover {
                                        transform: translate3d(0, -6px, 0);
                                        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.55);
                                    }
                                    @keyframes techIconTilt {
                                        0% { transform: rotate(0deg); }
                                        25% { transform: rotate(10deg); }
                                        55% { transform: rotate(-7deg); }
                                        80% { transform: rotate(3deg); }
                                        100% { transform: rotate(0deg); }
                                    }
                                    .tech-card:hover .tech-icon-tilt {
                                        animation: techIconTilt 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
                                    }
                                    .tech-card-wash {
                                        transition: opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1);
                                    }
                                    .tech-card-sweep {
                                        transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
                                    }
                                `}</style>
                                {allTech.map((tech, i) => (
                                    <motion.div
                                        key={tech.name}
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.35, delay: i * 0.025, ease: "easeOut" }}
                                    >
                                        <div
                                            className="tech-card relative group rounded-2xl p-4 backdrop-blur-xl overflow-hidden border-0 cursor-default"
                                            style={{
                                                backgroundColor: tech.cardBg || "rgba(18, 14, 46, 0.90)",
                                            }}
                                        >
                                        {/* Base ambient gradient per tech */}
                                        <div
                                            className="absolute inset-0 opacity-85 transition-opacity duration-500 pointer-events-none"
                                            style={{
                                                background: `radial-gradient(135px circle at 20% 42%, rgba(${tech.rgb}, ${tech.cardBg ? 0.28 : 0.18}), transparent 72%), linear-gradient(135deg, rgba(${tech.rgb}, ${tech.cardBg ? 0.18 : 0.09}) 0%, transparent 60%)`,
                                            }}
                                        />

                                        {/* Richer color wash on hover */}
                                        <div
                                            className="tech-card-wash absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
                                            style={{
                                                background: `radial-gradient(175px circle at 18% 42%, rgba(${tech.rgb}, ${tech.cardBg ? 0.45 : 0.30}), transparent 68%), linear-gradient(125deg, rgba(${tech.rgb}, ${tech.cardBg ? 0.25 : 0.14}) 0%, transparent 65%)`,
                                            }}
                                        />

                                        {/* Subtle top light sweep on hover */}
                                        <div
                                            className="absolute inset-x-0 top-0 h-[1.5px] -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none"
                                            style={{
                                                background: `linear-gradient(90deg, transparent, ${tech.accentHex}, transparent)`,
                                            }}
                                        />

                                        {/* Static faint top sheen */}
                                        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent pointer-events-none" />

                                        {/* Creative orbital SVG accent */}
                                        <svg
                                            viewBox="0 0 110 80"
                                            fill="none"
                                            className="absolute right-0 bottom-0 w-24 h-[72px] opacity-20 group-hover:opacity-55 transition-opacity duration-500 ease-out pointer-events-none"
                                            aria-hidden="true"
                                        >
                                            <path
                                                d="M110 14C78 14 52 40 52 72"
                                                stroke={tech.accentHex}
                                                strokeWidth="0.95"
                                                strokeDasharray="2 3"
                                            />
                                            <path
                                                d="M110 34C90 34 74 50 74 70"
                                                stroke={tech.accentHex}
                                                strokeWidth="0.95"
                                                strokeOpacity="0.85"
                                            />
                                            <path
                                                d="M110 54C100 54 92 62 92 72"
                                                stroke={tech.accentHex}
                                                strokeWidth="0.95"
                                                strokeOpacity="0.6"
                                            />
                                            <circle cx="52" cy="72" r="2.1" fill={tech.accentHex} />
                                            <circle cx="74" cy="70" r="1.7" fill={tech.accentHex} fillOpacity="0.85" />
                                            <circle cx="88" cy="26" r="1.35" fill={tech.accentHex} fillOpacity="0.75" />
                                            <circle cx="98" cy="44" r="1.15" fill={tech.accentHex} fillOpacity="0.55" />
                                        </svg>

                                        {/* Card Content */}
                                        <div className="relative z-10 flex flex-col gap-3.5">
                                            {/* Top row: Icon + Title/Category + Percent */}
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className="relative w-11 h-11 shrink-0 rounded-xl flex items-center justify-center transition-shadow duration-300 ease-out"
                                                    style={{
                                                        background:
                                                            tech.badgeBg ||
                                                            `linear-gradient(145deg, rgba(${tech.rgb}, 0.22), rgba(255, 255, 255, 0.04))`,
                                                        boxShadow: `inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 6px 18px rgba(${tech.rgb}, 0.16)`,
                                                    }}
                                                >
                                                    {/* Soft icon backglow on hover */}
                                                    <div
                                                        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-65 blur-md transition-opacity duration-300 pointer-events-none"
                                                        style={{ backgroundColor: `rgba(${tech.rgb}, 0.4)` }}
                                                    />

                                                    {tech.svg ? (
                                                        <div className="relative z-10 flex items-center justify-center tech-icon-tilt origin-center will-change-transform drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                                                            {tech.svg}
                                                        </div>
                                                    ) : (
                                                        <img
                                                            src={tech.icon}
                                                            alt={tech.name}
                                                            className="relative z-10 w-6 h-6 object-contain tech-icon-tilt origin-center will-change-transform drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
                                                        />
                                                    )}
                                                </div>

                                                <div className="min-w-0 flex-1">
                                                    <div className="flex items-center justify-between gap-2">
                                                        <h3 className="text-sm sm:text-[15px] font-semibold text-white tracking-wide truncate">
                                                            {tech.name}
                                                        </h3>
                                                        <span
                                                            className="text-[11px] font-mono font-semibold tabular-nums shrink-0 opacity-85 group-hover:opacity-100 transition-opacity"
                                                            style={{ color: tech.accentHex }}
                                                        >
                                                            {tech.percent}%
                                                        </span>
                                                    </div>
                                                    <p className="text-[11px] font-mono tracking-wide text-slate-300/75 group-hover:text-white/85 transition-colors duration-300 truncate mt-0.5">
                                                        {tech.category}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Slim sleek progress bar */}
                                            <div className="w-full h-[3px] rounded-full bg-white/[0.08] overflow-visible relative">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${tech.percent}%` }}
                                                    transition={{
                                                        duration: 0.9,
                                                        delay: 0.08 + i * 0.03,
                                                        ease: [0.22, 1, 0.36, 1],
                                                    }}
                                                    className="h-full rounded-full relative"
                                                    style={{
                                                        background:
                                                            tech.barGradient ||
                                                            `linear-gradient(90deg, rgba(${tech.rgb}, 0.55), ${tech.accentHex})`,
                                                        boxShadow: `0 0 10px rgba(${tech.rgb}, 0.45)`,
                                                    }}
                                                >
                                                    <span
                                                        className="absolute right-0 top-1/2 -translate-y-1/2 w-[5px] h-[5px] rounded-full bg-white opacity-80 group-hover:opacity-100 transition-opacity duration-300 ease-out"
                                                        style={{ boxShadow: `0 0 8px ${tech.accentHex}` }}
                                                    />
                                                </motion.div>
                                            </div>
                                        </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        )}

                        {/* Certificates Grid */}
                        {activeTab === "certificates" && (
                            <motion.div
                                key="certs-tab"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="flex flex-col items-center w-full"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:gap-5 gap-4 w-full">
                                    {certificates.slice(0, visibleCerts).map((cert) => (
                                        <CertificateCard key={cert.id} cert={cert} />
                                    ))}
                                </div>

                                {certificates.length > 6 && (
                                    <div className="flex mt-10 w-full justify-start">
                                        <button
                                            onClick={() =>
                                                setVisibleCerts(
                                                    visibleCerts === certificates.length ? 6 : certificates.length
                                                )
                                            }
                                            className="relative flex items-center gap-2 px-4 py-2 rounded-md text-white font-semibold 
                                    bg-white/5 border border-white/10 backdrop-blur-xl
                                    hover:bg-white/10 hover:border-purple-500/40
                                    transition-all duration-300 hover:scale-105
                                    shadow-lg overflow-hidden group cursor-pointer"
                                        >
                                            <span className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md" />
                                            <span className="relative z-10 text-sm">
                                                {visibleCerts === certificates.length ? "Show Less" : "Show More"}
                                            </span>
                                            <ChevronDown
                                                className={`relative z-10 w-5 h-5 transition-transform duration-300 ${visibleCerts === certificates.length ? "rotate-180" : "rotate-0"
                                                    }`}
                                            />
                                        </button>
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

            </div>
        </section>
    );
};

export default Portfolio;