import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const SVGIcon = {
    ArrowLeft: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
        </svg>
    ),

    ExternalLink: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
    ),

    Github: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
            <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
    ),

    Star: ({ className = "" }) => (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
    ),

    Code2: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m18 16 4-4-4-4" />
            <path d="m6 8-4 4 4 4" />
            <path d="m14.5 4-5 16" />
        </svg>
    ),

    Layers: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.83 6.18a2 2 0 0 0 0 3.64l8.34 4a2 2 0 0 0 1.66 0l8.34-4a2 2 0 0 0 0-3.64Z" />
            <path d="m3.6 13.6 7.74 3.72a2 2 0 0 0 1.32 0l7.74-3.72" />
            <path d="m3.6 18.6 7.74 3.72a2 2 0 0 0 1.32 0l7.74-3.72" />
        </svg>
    ),

    Cpu: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
            <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6.05 11a22.35 22.35 0 0 1-3.95 2z" />
            <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
            <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        </svg>
    ),

    Zap: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
    ),

    ShieldLock: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <rect width="8" height="6" x="8" y="11" rx="1.5" />
            <path d="M10 11V9a2 2 0 1 1 4 0v2" />
        </svg>
    ),

    GlobeSoon: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9.5" />
            <path d="M12 2.5a14.5 14.5 0 0 0 0 19 14.5 14.5 0 0 0 0-19" />
            <path d="M2.5 12h19" />
            <path d="M12 7v5l3 2" />
        </svg>
    ),

    Sparkles: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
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
};

const projects = [
    {
        id: 1,
        title: "Premium Web Link",
        image: "Screenshot (192).png",
        desc: "An ultra-premium, production-ready system feature ecosystem designed for next-generation SaaS platforms and modern digital products. The goal was to transform traditional, static About and Features sections into an immersive, highly interactive visual experience that balances minimalist aesthetics with cutting-edge front-end performance.",
        tech: ["React.js", "Tailwind CSS", "Framer Motion", "Firebase", "Aos"],
        stats: { techCount: 5, featuresCount: 4 },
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
        stats: { techCount: 3, featuresCount: 3 },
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
        desc: "NEXA Solution is a comprehensive IT partner and digital solutions platform designed to help businesses and individuals optimize their technology infrastructure, strengthen security, and accelerate digital transformation with reliable, cost-effective services.Backed by 8+ years of experience, 1,200+ completed projects, and 500+ happy clients, the platform partners with leading technology brands including Lenovo, Acer, Asus, Cisco, MikroTik, and TP-Link, while providing 24/7 technical support. Note: NEXA Solution is a training and portfolio concept project built to practice and demonstrate modern front-end web design and UI/UX skills—it does not represent a real, active commercial company.",
        tech: ["HTML", "CSS", "JavaScript"],
        stats: { techCount: 3, featuresCount: 3 },
        features: [
            "Comprehensive IT Services Showcase: Dedicated cards detailing six core service areas (Computer Services, IT Maintenance, CCTV Installation, Website Development.",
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
        stats: { techCount: 4, featuresCount: 4 },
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
        stats: { techCount: 1, featuresCount: 5 },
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
        tech: ["Vite", "React", "Tailwind", "Express", "Node"],  
        stats: { techCount: 4, featuresCount: 5 },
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

const ProjectDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [statusModal, setStatusModal] = useState(null); // { type: 'live' | 'github' }

    const project = projects.find((p) => String(p.id) === String(id));

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    useEffect(() => {
        if (!statusModal) return;
        const handleKeyDown = (e) => {
            if (e.key === "Escape") setStatusModal(null);
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [statusModal]);

    if (!project) {
        return (
            <div className="min-h-screen bg-[#020106] flex flex-col items-center justify-center text-white px-5">
                <h2 className="text-3xl font-bold mb-5 text-purple-400">
                    Project Not Found!
                </h2>

                <button onClick={() => navigate("/")} className="cursor-pointer px-7 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 hover:scale-105 hover:shadow-[0_0_30px_rgba(168,85,247,0.45)] transition-all duration-300 font-semibold">
                    Back to Home
                </button>
            </div>
        );
    }

    const titleParts = project.title.split(" ");
    const firstTitle = titleParts[0];
    const remainingTitle = titleParts.slice(1).join(" ");
    const isLiveAvailable = hasValidLiveDemo(project.liveLink);
    const isGithubPublic = hasValidGithubRepo(project.githubLink);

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
        <div className="min-h-screen bg-[#04040e] text-white relative overflow-hidden pb-24  ">

        <div className="fixed inset-0">
            <div className="absolute -inset-[10px] opacity-20">
                <div className="absolute top-0 -left-4 w-72 md:w-96 h-72 md:h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />
                <div className="absolute top-0 -right-4 w-72 md:w-96 h-72 md:h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" />
                <div className="absolute -bottom-8 left-20 w-72 md:w-96 h-72 md:h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000" />
            </div>
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.02]" />
         </div>

            <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-8 sm:pt-10">

                {/* Header */}
                <header className="flex flex-wrap items-center justify-between gap-4 mb-12 animate-fadeIn">

                    <button onClick={() => navigate(-1)} className="group cursor-pointer inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.04] backdrop-blur-xl border border-white/[0.09] text-gray-300 hover:text-white hover:border-purple-400/50 hover:bg-purple-500/[0.1] hover:shadow-[0_0_35px_rgba(168,85,247,0.25)] hover:-translate-x-1 transition-all duration-400">
                        <span className="group-hover:-translate-x-1.5 group-hover:text-purple-300 transition-all duration-300">
                            <SVGIcon.ArrowLeft />
                        </span>

                        <span className="text-sm font-semibold tracking-wide">
                            Back
                        </span>
                    </button>

                    <div className="flex items-center gap-4">
                        <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl text-xs font-medium">
                            <span className={`w-2 h-2 rounded-full ${isLiveAvailable ? "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)] animate-pulse" : "bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.9)] animate-pulse"}`} />
                            <span className="text-gray-300">
                                {isLiveAvailable ? "Live & Deployed" : "Upcoming Release"}
                            </span>
                        </div>

                        <div className="hidden md:flex items-center gap-3 text-sm text-gray-500">
                            <span>Projects</span>
                            <span className="text-white/20">/</span>
                            <span className="text-purple-400 font-medium">{project.title}</span>
                        </div>
                    </div>

                </header>

                {/* Hero */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

                    {/* Left */}
                    <div className="lg:col-span-5 animate-slideInLeft">

                        {/* <div className="flex items-center gap-3 mb-7">
                            <div className="w-20 h-[3px] rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-400 to-pink-500 shadow-[0_0_15px_rgba(168,85,247,0.9)]" />
                            <div className="w-2 h-2 rounded-full bg-pink-400 shadow-[0_0_15px_rgba(236,72,153,1)] animate-pulse" />
                            <span className="ml-1 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-400/20 text-[10px] uppercase tracking-[0.2em] text-purple-300 font-semibold">
                                <SVGIcon.Sparkles />
                                Featured Work
                            </span>
                        </div> */}

                        <div className="relative mt-2">
                            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.08] text-zinc-50">
                            <span className="bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
                                {firstTitle}
                            </span>{" "}
                            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-500 bg-clip-text text-transparent">
                                {remainingTitle}
                            </span>
                            </h1>
                            <div className="absolute -inset-x-5 -inset-y-5 -z-10 bg-purple-600/15 blur-3xl opacity-50 pointer-events-none" />
                        </div>

                        <div className="mt-8 mb-7 w-28 h-[3px] rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-transparent shadow-[0_0_18px_rgba(168,85,247,0.8)]" />

                        <p className="text-gray-300/90 text-base sm:text-lg leading-8 max-w-xl font-medium">
                            {project.desc}
                        </p>

                        <div className="flex flex-row flex-nowrap gap-3 sm:gap-4 mt-9 w-full sm:w-auto">

                            {/* Live Demo */}
                            <a
                                href={project.liveLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={handleLiveDemoClick}
                                className="group relative flex-1 sm:flex-none sm:w-[195px] h-[68px] inline-flex items-center gap-3 px-2.5 py-2 rounded-2xl overflow-hidden bg-gradient-to-br from-white/[0.08] via-purple-500/[0.06] to-white/[0.025] border border-purple-400/30 backdrop-blur-xl text-white font-semibold shadow-[0_15px_45px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.1)] hover:-translate-y-1.5 hover:scale-[1.025] hover:border-purple-400/60 hover:shadow-[0_20px_60px_rgba(168,85,247,0.28)] transition-all duration-500"
                            >
                                {/* Premium Ambient Glow */}
                                <span className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-purple-500/45 via-fuchsia-500/25 to-pink-500/35 opacity-35 group-hover:opacity-70 blur-lg transition-all duration-700" />

                                {/* Soft Inner Gradient */}
                                <span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/[0.08] via-transparent to-fuchsia-500/[0.05] opacity-100 group-hover:opacity-0 transition-opacity duration-700" />

                                {/* Animated Border */}
                                <span className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-400/35 via-fuchsia-400/20 to-pink-400/30 opacity-0 group-hover:opacity-70 transition-opacity duration-500" />

                                {/* Shine */}
                                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1100ms]" />

                                {/* Icon */}
                                <span className="relative z-10 w-11 h-11 flex-shrink-0 flex items-center justify-center text-purple-300 group-hover:text-white group-hover:rotate-6 group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(168,85,247,0.65)] transition-all duration-500">
                                    <SVGIcon.ExternalLink />
                                </span>

                                {/* Text */}
                                <span className="relative z-10 flex min-w-0 flex-col leading-tight text-left">
                                    <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-purple-300/80 font-bold group-hover:text-purple-200 transition-colors duration-300">
                                        {isLiveAvailable ? "Explore" : "Preview"}
                                    </span>

                                    <span className="text-xs sm:text-sm font-bold text-white whitespace-nowrap">
                                        Live Demo
                                    </span>
                                </span>

                                {/* Arrow */}
                                <span className="relative z-10 ml-auto mr-2 text-purple-300 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                                    →
                                </span>

                            </a>


                            {/* GitHub */}
                            <a
                                href={project.githubLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={handleGithubClick}
                                className="group relative flex-1 sm:flex-none sm:w-[195px] h-[68px] inline-flex items-center gap-3 px-2.5 py-2 rounded-2xl overflow-hidden bg-gradient-to-br from-white/[0.07] via-cyan-500/[0.045] to-white/[0.02] border border-cyan-400/25 backdrop-blur-xl text-white font-semibold shadow-[0_15px_45px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.1)] hover:-translate-y-1.5 hover:scale-[1.025] hover:border-cyan-400/55 hover:shadow-[0_20px_60px_rgba(34,211,238,0.2)] transition-all duration-500"
                            >
                                {/* Premium Ambient Glow */}
                                <span className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-cyan-400/35 via-blue-500/20 to-purple-500/30 opacity-30 group-hover:opacity-65 blur-lg transition-all duration-700" />

                                {/* Soft Inner Gradient */}
                                <span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/[0.06] via-transparent to-purple-500/[0.05] opacity-100 group-hover:opacity-0 transition-opacity duration-700" />

                                {/* Animated Border */}
                                <span className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/30 via-blue-500/20 to-purple-500/30 opacity-0 group-hover:opacity-65 transition-opacity duration-500" />

                                {/* Shine */}
                                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1100ms]" />

                                {/* Icon */}
                                <span className="relative z-10 w-11 h-11 flex-shrink-0 flex items-center justify-center text-cyan-300 group-hover:text-white group-hover:-rotate-6 group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(34,211,238,0.55)] transition-all duration-500">
                                    <SVGIcon.Github />
                                </span>

                                {/* Text */}
                                <span className="relative z-10 flex min-w-0 flex-col leading-tight text-left">
                                    <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-cyan-300/75 font-bold group-hover:text-cyan-200 transition-colors duration-300">
                                        {isGithubPublic ? "Source" : "Repository"}
                                    </span>

                                    <span className="text-xs sm:text-sm font-bold text-white whitespace-nowrap">
                                        GitHub
                                    </span>
                                </span>

                                {/* Arrow */}
                                <span className="relative z-10 ml-auto mr-2 text-cyan-300 opacity-55 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                                    ↗
                                </span>

                            </a>

                        </div>
                    </div>

                    {/* Right Image Showcase */}
                    <div className="lg:col-span-7 animate-slideInRight">
                        <div className="relative group animate-float-subtle">

                            <div className="absolute -inset-1.5 rounded-[30px] bg-gradient-to-r from-purple-600 via-fuchsia-500 to-cyan-400 opacity-35 blur-xl group-hover:opacity-85 group-hover:blur-2xl transition-all duration-1000" />

                            <div className="absolute -inset-[1px] rounded-[27px] bg-gradient-to-r from-purple-500/60 via-pink-500/45 to-cyan-400/55 opacity-75 group-hover:opacity-100 transition-all duration-700" />

                            <div className="relative overflow-hidden rounded-[26px] bg-[#070612]/90 backdrop-blur-2xl border border-white/[0.1] shadow-[0_30px_100px_rgba(0,0,0,0.65)] group-hover:shadow-[0_35px_120px_rgba(168,85,247,0.22)] transition-all duration-700">

                                {/* Studio Browser Top Bar */}
                                <div className="relative z-20 flex items-center justify-between px-4 py-2.5 bg-white/[0.03] border-b border-white/[0.07]">
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                                    </div>
                                    <span className="text-[11px] font-medium tracking-wider text-gray-400/90">
                                        {project.title}
                                    </span>
                                    <span className="text-[10px] uppercase tracking-widest text-purple-300/70 font-semibold">
                                        Preview
                                    </span>
                                </div>

                                <div className="relative overflow-hidden">
                                    <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-r from-transparent via-white/[0.12] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1400ms]" />

                                    <img src={project.image} alt={project.title} className="relative z-10 w-full h-auto max-h-[540px] object-cover transition-all duration-[1200ms] group-hover:scale-[1.035] group-hover:brightness-110" />
                                </div>

                            </div>
                        </div>
                    </div>

                </section>

                {/* Stats */}
                <section className="mt-16 animate-fadeInUp animation-delay-200" data-aos="fade-up">

                    <div className="relative group rounded-2xl overflow-hidden bg-white/[0.03] backdrop-blur-2xl border border-white/[0.09] shadow-[0_20px_70px_rgba(0,0,0,0.4)] hover:border-white/[0.16] transition-all duration-700">

                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/[0.06] via-cyan-500/[0.045] to-pink-500/[0.06] pointer-events-none" />

                        <div className="relative grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">

                            {/* Technologies */}
                            <div className="group/stat relative p-7 overflow-hidden">
                                <div className="absolute inset-0 bg-purple-500/[0.03] opacity-0 group-hover/stat:opacity-100 transition-opacity duration-700" />

                                <div className="relative flex items-center gap-5">

                                    <div className="relative w-16 h-16 flex-shrink-0">
                                        <div className="absolute inset-0 rounded-[22px] bg-purple-500/20 blur-xl opacity-40 group-hover/stat:opacity-100 group-hover/stat:scale-125 transition-all duration-700" />
                                        <div className="absolute inset-0 rounded-[20px] border border-purple-400/25 group-hover/stat:border-purple-300/70 group-hover/stat:rotate-180 transition-all duration-[1200ms]" />
                                        <div className="absolute inset-[5px] rounded-[16px] border border-dashed border-purple-400/25 group-hover/stat:rotate-[-180deg] transition-all duration-[1600ms]" />
                                        <div className="absolute inset-[11px] rounded-xl bg-gradient-to-br from-purple-500/25 to-fuchsia-500/10 backdrop-blur-xl flex items-center justify-center text-purple-300 group-hover/stat:text-white group-hover/stat:scale-110 transition-all duration-500">
                                            <SVGIcon.Cpu />
                                        </div>
                                        <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-purple-300 shadow-[0_0_12px_rgba(192,132,252,1)] group-hover/stat:scale-150 transition-all duration-300" />
                                    </div>

                                    <div>
                                        <div className="text-3xl font-black tracking-tight">
                                            {project.stats?.techCount || 0}
                                        </div>

                                        <div className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-bold mt-1">
                                            Technologies
                                        </div>
                                    </div>

                                </div>

                                <div className="absolute bottom-0 left-7 right-7 h-px bg-gradient-to-r from-transparent via-purple-400/60 to-transparent scale-x-0 group-hover/stat:scale-x-100 transition-transform duration-700" />
                            </div>

                            {/* Features */}
                            <div className="group/stat relative p-7 overflow-hidden">
                                <div className="absolute inset-0 bg-cyan-500/[0.03] opacity-0 group-hover/stat:opacity-100 transition-opacity duration-700" />

                                <div className="relative flex items-center gap-5">

                                    <div className="relative w-16 h-16 flex-shrink-0">
                                        <div className="absolute inset-0 rounded-full bg-cyan-400/15 blur-xl opacity-40 group-hover/stat:opacity-100 group-hover/stat:scale-125 transition-all duration-700" />
                                        <div className="absolute inset-1 rounded-full border border-cyan-400/25 group-hover/stat:border-cyan-300/70 transition-all duration-500" />
                                        <div className="absolute inset-3 rounded-full border border-cyan-300/25 border-dashed group-hover/stat:rotate-180 transition-transform duration-[1200ms]" />
                                        <div className="absolute inset-[13px] rounded-full bg-cyan-400/15 flex items-center justify-center text-cyan-300 group-hover/stat:text-white group-hover/stat:scale-110 transition-all duration-500">
                                            <SVGIcon.Layers />
                                        </div>
                                        <div className="absolute top-0 left-1/2 w-1 h-1 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,1)] group-hover/stat:-translate-y-2 transition-transform duration-500" />
                                    </div>

                                    <div>
                                        <div className="text-3xl font-black tracking-tight">
                                            {project.stats?.featuresCount || 0}
                                        </div>

                                        <div className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-bold mt-1">
                                            Key Features
                                        </div>
                                    </div>

                                </div>

                                <div className="absolute bottom-0 left-7 right-7 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent scale-x-0 group-hover/stat:scale-x-100 transition-transform duration-700" />
                            </div>

                            {/* Deployment Status */}
                            <div className="group/stat relative p-7 overflow-hidden">
                                <div className="absolute inset-0 bg-pink-500/[0.03] opacity-0 group-hover/stat:opacity-100 transition-opacity duration-700" />

                                <div className="relative flex items-center gap-5">

                                    <div className="relative w-16 h-16 flex-shrink-0">
                                        <div className="absolute inset-0 rounded-[22px] bg-pink-500/20 blur-xl opacity-40 group-hover/stat:opacity-100 group-hover/stat:scale-125 transition-all duration-700" />
                                        <div className="absolute inset-0 rounded-[20px] border border-pink-400/25 group-hover/stat:border-pink-300/70 group-hover/stat:rotate-[-180deg] transition-all duration-[1200ms]" />
                                        <div className="absolute inset-[6px] rounded-[16px] border border-pink-400/25 group-hover/stat:rotate-180 transition-all duration-[1400ms]" />
                                        <div className="absolute inset-[13px] rounded-xl bg-gradient-to-br from-pink-500/25 to-purple-500/10 flex items-center justify-center text-pink-300 group-hover/stat:text-white group-hover/stat:scale-110 transition-all duration-500">
                                            <SVGIcon.Rocket />
                                        </div>
                                        <div className="absolute bottom-0 left-1/2 w-1.5 h-1.5 rounded-full bg-pink-300 shadow-[0_0_12px_rgba(244,114,182,1)] group-hover/stat:translate-y-2 transition-transform duration-500" />
                                    </div>

                                    <div>
                                        <div className="text-3xl font-black tracking-tight">
                                            {isLiveAvailable ? "Live" : "Soon"}
                                        </div>

                                        <div className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-bold mt-1">
                                            Demo Status
                                        </div>
                                    </div>

                                </div>

                                <div className="absolute bottom-0 left-7 right-7 h-px bg-gradient-to-r from-transparent via-pink-400/60 to-transparent scale-x-0 group-hover/stat:scale-x-100 transition-transform duration-700" />
                            </div>

                        </div>
                    </div>
                </section>

                {/* Features + Technologies */}
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-7 animate-fadeInUp animation-delay-400" data-aos="fade-up">

                    {/* Features */}
                    <div className="relative group overflow-hidden rounded-2xl bg-white/[0.03] backdrop-blur-2xl border border-white/[0.09] p-7 md:p-9 hover:border-purple-500/45 hover:bg-white/[0.04] hover:-translate-y-1 shadow-[0_20px_70px_rgba(0,0,0,0.35)] hover:shadow-[0_25px_80px_rgba(168,85,247,0.16)] transition-all duration-700">

                        <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-purple-600/15 blur-[80px] group-hover:bg-purple-600/30 transition-all duration-700" />

                        <div className="relative flex items-center gap-4 mb-8 pb-5 border-b border-white/[0.07]">

                            <div className="w-11 h-11 rounded-xl bg-purple-500/[0.1] border border-purple-500/25 flex items-center justify-center text-purple-400 shadow-[0_0_25px_rgba(168,85,247,0.15)] group-hover:shadow-[0_0_35px_rgba(168,85,247,0.3)] transition-all duration-500">
                                <SVGIcon.Star />
                            </div>

                            <h2 className="text-xl md:text-2xl font-bold">
                                Key Features
                            </h2>

                        </div>

                        <div className="relative space-y-7">

                            {project.features?.map((feature, index) => (
                                <div key={index} className="group/feature flex items-start gap-4">

                                    <div className="relative flex-shrink-0 w-12 h-12 group-hover/feature:translate-x-1 transition-transform duration-500">

                                        <div className="absolute inset-0 rounded-2xl bg-purple-500/20 blur-xl opacity-0 group-hover/feature:opacity-100 transition-opacity duration-500" />

                                        <div className="absolute left-1/2 -translate-x-1/2 -top-2 -bottom-2 w-px bg-gradient-to-b from-transparent via-purple-400/70 to-transparent opacity-30 group-hover/feature:opacity-100 transition-opacity duration-500" />

                                        <div className="absolute inset-1 rounded-[15px] border border-white/[0.08] rotate-45 group-hover/feature:rotate-[135deg] group-hover/feature:border-purple-400/50 transition-all duration-700" />

                                        <div className="absolute inset-2 rounded-xl bg-gradient-to-br from-purple-500/15 to-fuchsia-500/5 backdrop-blur-xl border border-purple-400/20 flex items-center justify-center text-purple-300 group-hover/feature:text-white group-hover/feature:bg-purple-500/20 group-hover/feature:scale-110 transition-all duration-500">
                                            {index === 0 ? <SVGIcon.Zap /> : index === 1 ? <SVGIcon.ExternalLink /> : <SVGIcon.Layers />}
                                        </div>

                                        <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-purple-300 shadow-[0_0_12px_rgba(192,132,252,1)] opacity-40 group-hover/feature:opacity-100 group-hover/feature:scale-150 transition-all duration-500" />

                                    </div>

                                    <div className="pt-1">
                                        <p className="text-sm md:text-base text-gray-300 leading-7 group-hover/feature:text-white transition-colors duration-300">
                                            {feature}
                                        </p>
                                    </div>

                                </div>
                            ))}

                        </div>
                    </div>

                    {/* Technologies */}
                    <div className="relative group overflow-hidden rounded-2xl bg-white/[0.03] backdrop-blur-2xl border border-white/[0.09] p-7 md:p-9 hover:border-cyan-500/45 hover:bg-white/[0.04] hover:-translate-y-1 shadow-[0_20px_70px_rgba(0,0,0,0.35)] hover:shadow-[0_25px_80px_rgba(34,211,238,0.14)] transition-all duration-700">

                        <div className="absolute -bottom-24 -right-24 w-56 h-56 rounded-full bg-cyan-500/15 blur-[90px] group-hover:bg-cyan-500/30 transition-all duration-700" />

                        <div className="relative flex items-center gap-4 mb-8 pb-5 border-b border-white/[0.07]">

                            <div className="w-11 h-11 rounded-xl bg-cyan-500/[0.1] border border-cyan-500/25 flex items-center justify-center text-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.15)] group-hover:shadow-[0_0_35px_rgba(34,211,238,0.3)] transition-all duration-500">
                                <SVGIcon.Code2 />
                            </div>

                            <h2 className="text-xl md:text-2xl font-bold">
                                Technologies Used
                            </h2>

                        </div>

                        <div className="relative grid grid-cols-2 sm:grid-cols-3 gap-4">

                            {project.tech?.map((tech, index) => (
                                <div key={index} className="group/tech relative min-h-[135px] rounded-[22px] bg-[#07070f]/75 border border-white/[0.08] flex flex-col items-center justify-center gap-4 overflow-hidden transition-all duration-700 hover:-translate-y-2 hover:border-cyan-300/45 hover:bg-[#0b0b16]/95 hover:shadow-[0_20px_60px_rgba(34,211,238,0.15)]">

                                    <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-cyan-400/10 blur-[60px] opacity-0 group-hover/tech:opacity-100 group-hover/tech:translate-x-32 group-hover/tech:translate-y-32 transition-all duration-1000" />

                                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent opacity-0 group-hover/tech:opacity-100 group-hover/tech:translate-x-10 transition-all duration-700" />

                                    <div className="absolute top-3 left-3 w-2 h-2 border-l border-t border-cyan-400/40 group-hover/tech:border-cyan-300 transition-colors" />
                                    <div className="absolute top-3 right-3 w-2 h-2 border-r border-t border-cyan-400/40 group-hover/tech:border-cyan-300 transition-colors" />
                                    <div className="absolute bottom-3 left-3 w-2 h-2 border-l border-b border-cyan-400/20" />
                                    <div className="absolute bottom-3 right-3 w-2 h-2 border-r border-b border-cyan-400/20" />

                                    <div className="relative w-14 h-14">

                                        <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-xl opacity-0 group-hover/tech:opacity-100 group-hover/tech:scale-125 transition-all duration-700" />

                                        <div className="absolute inset-0 rounded-full border border-cyan-400/15 border-dashed group-hover/tech:rotate-180 transition-transform duration-[1400ms]" />

                                        <div className="absolute inset-2 rounded-2xl bg-gradient-to-br from-cyan-400/15 to-blue-500/5 border border-cyan-400/20 backdrop-blur-xl flex items-center justify-center text-cyan-300 group-hover/tech:text-white group-hover/tech:border-cyan-300/60 group-hover/tech:scale-110 transition-all duration-500">
                                            <SVGIcon.Code2 />
                                        </div>

                                        <div className="absolute top-0 right-1 w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,1)] opacity-40 group-hover/tech:opacity-100 group-hover/tech:scale-150 transition-all duration-500" />

                                    </div>

                                    <span className="relative text-sm font-semibold tracking-wide text-gray-300 group-hover/tech:text-white transition-colors duration-300">
                                        {tech}
                                    </span>

                                    <span className="absolute bottom-2 text-[7px] uppercase tracking-[0.35em] text-cyan-400/0 group-hover/tech:text-cyan-400/75 transition-colors duration-500">
                                        ACTIVE
                                    </span>

                                </div>
                            ))}

                        </div>
                    </div>

                </section>
            </div>

            {/* Luxury Non-Traditional Status Modal Card */}
            {statusModal && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="status-modal-title"
                    onClick={() => setStatusModal(null)}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020107]/80 backdrop-blur-xl animate-backdropIn"
                >
                    <div
                        data-aos="zoom-in-up"
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-[440px] group/modal animate-modalZoomIn"
                    >
                        {/* Outer Glowing Gradient Halo */}
                        <div
                            className={`absolute -inset-[2px] rounded-[32px] blur-md opacity-75 transition-all duration-700 ${
                                statusModal.type === "live"
                                    ? "bg-gradient-to-br from-purple-500 via-fuchsia-500 to-pink-500"
                                    : "bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500"
                            }`}
                        />

                        {/* Crisp Gradient Border Frame */}
                        <div
                            className={`relative rounded-[30px] p-[1px] ${
                                statusModal.type === "live"
                                    ? "bg-gradient-to-br from-purple-400/70 via-fuchsia-500/40 to-pink-400/60"
                                    : "bg-gradient-to-br from-cyan-400/70 via-blue-500/40 to-purple-400/60"
                            }`}
                        >
                            {/* Inner Frosted Obsidian Surface */}
                            <div className="relative overflow-hidden rounded-[29px] bg-[#080714]/95 backdrop-blur-2xl p-7 sm:p-8 shadow-[0_30px_100px_rgba(0,0,0,0.85)]">

                                {/* Internal Ambient Spotlight */}
                                <div
                                    className={`absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full blur-[90px] pointer-events-none opacity-45 ${
                                        statusModal.type === "live" ? "bg-purple-600" : "bg-cyan-500"
                                    }`}
                                />

                                {/* Subtle Architectural Corner Brackets */}
                                <div className={`absolute top-4 left-4 w-3.5 h-3.5 border-l-2 border-t-2 rounded-tl-sm ${statusModal.type === "live" ? "border-purple-400/50" : "border-cyan-400/50"}`} />
                                <div className={`absolute bottom-4 right-4 w-3.5 h-3.5 border-r-2 border-b-2 rounded-br-sm ${statusModal.type === "live" ? "border-pink-400/50" : "border-blue-400/50"}`} />

                                {/* Close Button */}
                                <button
                                    type="button"
                                    onClick={() => setStatusModal(null)}
                                    aria-label="Close modal"
                                    className="cursor-pointer absolute top-5 right-5 z-20 w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.1] flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/[0.12] hover:rotate-90 transition-all duration-300"
                                >
                                    <SVGIcon.Close />
                                </button>

                                {/* Top Status Pill */}
                                <div className="relative z-10 flex justify-center mb-6 animate-stagger-1">
                                    <span
                                        className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.22em] border ${
                                            statusModal.type === "live"
                                                ? "bg-purple-500/10 border-purple-400/30 text-purple-300"
                                                : "bg-cyan-500/10 border-cyan-400/30 text-cyan-300"
                                        }`}
                                    >
                                        <span
                                            className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                                                statusModal.type === "live" ? "bg-purple-400" : "bg-cyan-400"
                                            }`}
                                        />
                                        {statusModal.type === "live"
                                            ? "Deployment • Upcoming"
                                            : "Access • Private Repo"}
                                    </span>
                                </div>

                                {/* Orbital Icon Stage with Left-Right Wiggle Animation */}
                                <div className="relative z-10 flex justify-center mb-6 animate-stagger-1">
                                    <div className="relative w-24 h-24 flex items-center justify-center">
                                        {/* Outer Aura */}
                                        <div
                                            className={`absolute inset-0 rounded-full blur-xl opacity-55 animate-pulse-soft ${
                                                statusModal.type === "live" ? "bg-purple-500/40" : "bg-cyan-400/40"
                                            }`}
                                        />
                                        {/* Rotating Dashed Orbit */}
                                        <div
                                            className={`absolute inset-0 rounded-full border border-dashed animate-spin-slow ${
                                                statusModal.type === "live" ? "border-purple-400/40" : "border-cyan-400/40"
                                            }`}
                                        />
                                        {/* Inner Glass Squircle + Wiggle Icon */}
                                        <div
                                            className={`relative w-16 h-16 rounded-2xl flex items-center justify-center border backdrop-blur-xl shadow-inner ${
                                                statusModal.type === "live"
                                                    ? "bg-gradient-to-br from-purple-500/25 via-fuchsia-500/15 to-pink-500/10 border-purple-300/40 text-purple-200 shadow-[0_0_30px_rgba(168,85,247,0.35)]"
                                                    : "bg-gradient-to-br from-cyan-500/25 via-blue-500/15 to-purple-500/10 border-cyan-300/40 text-cyan-200 shadow-[0_0_30px_rgba(34,211,238,0.35)]"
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

                                {/* Title & Message */}
                                <div className="relative z-10 text-center animate-stagger-2">
                                    <h3
                                        id="status-modal-title"
                                        className="text-2xl font-extrabold tracking-tight text-white mb-2.5"
                                    >
                                        {statusModal.type === "live"
                                            ? "Live Demo Not Available"
                                            : "GitHub Source Code is Private"}
                                    </h3>

                                    <p className="text-sm sm:text-[15px] text-gray-300/85 leading-7 mb-6">
                                        {statusModal.type === "live"
                                            ? "This project isn't live on the internet yet. We're polishing the final details and it will be deployed soon!"
                                            : "The source code for this project is private on GitHub to protect proprietary work. You can still explore the project details and features."}
                                    </p>

                                    {/* Mini Highlight Pills */}
                                    <div className="flex items-center justify-center gap-2.5 flex-wrap mb-7">
                                        {statusModal.type === "live" ? (
                                            <>
                                                <span className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-purple-200/90 font-medium">
                                                    In Active Polish
                                                </span>
                                                <span className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-pink-200/90 font-medium">
                                                    Launching Soon
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                <span className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-cyan-200/90 font-medium">
                                                    Private Repository
                                                </span>
                                                <span className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-blue-200/90 font-medium">
                                                    Protected Source
                                                </span>
                                            </>
                                        )}
                                    </div>
                                </div>

                                {/* Signature Luxury Action Button */}
                                <div className="relative z-10 animate-stagger-3">
                                    <button
                                        type="button"
                                        onClick={() => setStatusModal(null)}
                                        className={`group/btn cursor-pointer relative w-full h-13 py-3.5 px-6 rounded-2xl overflow-hidden font-bold text-sm text-white flex items-center justify-center gap-2.5 transition-all duration-400 hover:-translate-y-0.5 active:scale-[0.98] ${
                                            statusModal.type === "live"
                                                ? "bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 0 shadow-[0_12px_35px_rgba(168,85,247,0.4),inset_0_1px_0_rgba(255,255,255,0.28)] hover:shadow-[0_16px_45px_rgba(168,85,247,0.6)]"
                                                : "bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 shadow-[0_12px_35px_rgba(34,211,238,0.35),inset_0_1px_0_rgba(255,255,255,0.28)] hover:shadow-[0_16px_45px_rgba(34,211,238,0.55)]"
                                        }`}
                                    >
                                        {/* Light Sweep */}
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
                </div>
            )}

            <style>{`
                @keyframes auroraSlow {
                    0%, 100% {
                        transform: translate3d(0, 0, 0) scale(1);
                        opacity: 0.7;
                    }
                    50% {
                        transform: translate3d(32px, -28px, 0) scale(1.09);
                        opacity: 1;
                    }
                }

                @keyframes spotlight {
                    0%, 100% {
                        transform: translateX(-50%) scale(1);
                        opacity: 0.55;
                    }
                    50% {
                        transform: translateX(-50%) scale(1.08);
                        opacity: 0.78;
                    }
                }

                @keyframes beamDrift {
                    0%, 100% {
                        transform: translateX(0) rotate(24deg);
                        opacity: 0.45;
                    }
                    50% {
                        transform: translateX(90px) rotate(24deg);
                        opacity: 0.85;
                    }
                }

                @keyframes pulseSoft {
                    0%, 100% {
                        transform: scale(0.95);
                        opacity: 0.5;
                    }
                    50% {
                        transform: scale(1.08);
                        opacity: 0.9;
                    }
                }

                @keyframes floatParticle {
                    0%, 100% {
                        transform: translateY(0px) translateX(0px);
                        opacity: 0.4;
                    }
                    50% {
                        transform: translateY(-18px) translateX(10px);
                        opacity: 1;
                    }
                }

                @keyframes floatSubtle {
                    0%, 100% {
                        transform: translateY(0px);
                    }
                    50% {
                        transform: translateY(-6px);
                    }
                }

                @keyframes spinSlow {
                    from {
                        transform: rotate(0deg);
                    }
                    to {
                        transform: rotate(360deg);
                    }
                }

                @keyframes iconWiggle {
                    0%, 100% {
                        transform: rotate(0deg) scale(1);
                    }
                    15% {
                        transform: rotate(-14deg) scale(1.08);
                    }
                    30% {
                        transform: rotate(14deg) scale(1.08);
                    }
                    45% {
                        transform: rotate(-10deg) scale(1.04);
                    }
                    60% {
                        transform: rotate(10deg) scale(1.04);
                    }
                    75% {
                        transform: rotate(-4deg) scale(1.02);
                    }
                }

                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(24px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes slideInLeft {
                    from {
                        opacity: 0;
                        transform: translateX(-35px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                @keyframes slideInRight {
                    from {
                        opacity: 0;
                        transform: translateX(35px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                @keyframes backdropIn {
                    from {
                        opacity: 0;
                    }
                    to {
                        opacity: 1;
                    }
                }

                @keyframes modalZoomIn {
                    from {
                        opacity: 0;
                        transform: scale(0.88) translateY(24px);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1) translateY(0);
                    }
                }

                @keyframes staggerReveal {
                    from {
                        opacity: 0;
                        transform: translateY(12px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .animate-aurora-slow {
                    animation: auroraSlow 12s ease-in-out infinite;
                }

                .animate-spotlight {
                    animation: spotlight 9s ease-in-out infinite;
                }

                .animate-beam-drift {
                    animation: beamDrift 14s ease-in-out infinite;
                }

                .animate-pulse-soft {
                    animation: pulseSoft 7s ease-in-out infinite;
                }

                .animate-float-particle {
                    animation: floatParticle 7s ease-in-out infinite;
                }

                .animate-float-subtle {
                    animation: floatSubtle 6s ease-in-out infinite;
                }

                .animate-spin-slow {
                    animation: spinSlow 14s linear infinite;
                }

                .animate-icon-wiggle {
                    animation: iconWiggle 1.8s ease-in-out infinite;
                }

                .animation-delay-200 {
                    animation-delay: 0.15s;
                }

                .animation-delay-400 {
                    animation-delay: 0.3s;
                }

                .animation-delay-1000 {
                    animation-delay: 1s;
                }

                .animation-delay-2000 {
                    animation-delay: 2s;
                }

                .animation-delay-4000 {
                    animation-delay: 4s;
                }

                .animate-fadeIn {
                    animation: fadeIn 0.7s ease-out both;
                }

                .animate-fadeInUp {
                    animation: fadeInUp 0.75s ease-out both;
                }

                .animate-slideInLeft {
                    animation: slideInLeft 0.8s ease-out both;
                }

                .animate-slideInRight {
                    animation: slideInRight 0.8s ease-out both;
                }

                .animate-backdropIn {
                    animation: backdropIn 0.25s ease-out both;
                }

                .animate-modalZoomIn {
                    animation: modalZoomIn 0.38s cubic-bezier(0.16, 1, 0.3, 1) both;
                }

                .animate-stagger-1 {
                    animation: staggerReveal 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.08s both;
                }

                .animate-stagger-2 {
                    animation: staggerReveal 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.16s both;
                }

                .animate-stagger-3 {
                    animation: staggerReveal 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.24s both;
                }

                .bg-grid-masked {
                    background-image:
                        linear-gradient(rgba(255, 255, 255, 0.075) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255, 255, 255, 0.075) 1px, transparent 1px);
                    background-size: 60px 60px;
                    -webkit-mask-image: radial-gradient(ellipse 80% 75% at 50% 35%, #000 35%, transparent 100%);
                    mask-image: radial-gradient(ellipse 80% 75% at 50% 35%, #000 35%, transparent 100%);
                }

                .bg-dots {
                    background-image: radial-gradient(rgba(192, 132, 252, 0.22) 1px, transparent 1px);
                    background-size: 28px 28px;
                    -webkit-mask-image: radial-gradient(ellipse 85% 80% at 50% 40%, #000 25%, transparent 100%);
                    mask-image: radial-gradient(ellipse 85% 80% at 50% 40%, #000 25%, transparent 100%);
                }
            `}</style>

        </div>
    );
};

export default ProjectDetails;