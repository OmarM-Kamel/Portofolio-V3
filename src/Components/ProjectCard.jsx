import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, X, ArrowRight } from "lucide-react";

const ProjectCard = ({ project, index = 0 }) => {
    const [showDemoNotice, setShowDemoNotice] = useState(false);

    useEffect(() => {
        if (!showDemoNotice) return;
        const timer = setTimeout(() => {
            setShowDemoNotice(false);
        }, 4500);

        return () => clearTimeout(timer);
    }, [showDemoNotice]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
                duration: 0.7,
                delay: index * 0.05,
                ease: "easeOut"
            }}
            whileHover={{ y: -7 }}
            className="group relative h-full min-h-[390px] bg-gradient-to-br from-[#171c3b]/95 via-[#121730]/95 to-[#0c1128]/95 backdrop-blur-2xl rounded-xl overflow-hidden shadow-[0_18px_60px_rgba(0,0,0,0.38)] hover:shadow-[0_25px_80px_rgba(91,33,182,0.22)] transition-all duration-500"
        >

            {/* PREMIUM GRADIENT FRAME */}

            <div className="absolute inset-0 rounded-xl p-[1px] pointer-events-none">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/[0.12] via-purple-400/[0.04] to-blue-400/[0.10] opacity-70 group-hover:from-purple-400/40 group-hover:via-violet-400/15 group-hover:to-blue-400/35 transition-all duration-700" />
            </div>


            {/* INNER SURFACE */}

            <div className="absolute inset-[1px] rounded-[11px] bg-gradient-to-br from-[#171c3b]/95 via-[#121730]/95 to-[#0c1128]/95 pointer-events-none" />


            {/* PREMIUM OUTER GLOW */}

            <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-br from-purple-400/0 via-violet-400/0 to-blue-400/0 group-hover:from-purple-400/15 group-hover:via-violet-400/10 group-hover:to-blue-400/20 transition-all duration-700 pointer-events-none" />


            {/* AMBIENT LIGHT */}

            <div className="absolute -top-24 -right-24 w-52 h-52 bg-purple-500/10 rounded-full blur-[80px] opacity-40 group-hover:opacity-80 transition-opacity duration-700 pointer-events-none" />

            <div className="absolute -bottom-24 -left-24 w-52 h-52 bg-blue-500/10 rounded-full blur-[80px] opacity-30 group-hover:opacity-70 transition-opacity duration-700 pointer-events-none" />


            {/* HEADER */}

            <div className="relative z-20 flex items-center justify-between px-4 pt-4">

                <div className="flex items-center gap-2">

                    {/* CODE ICON */}

                    <div className="flex items-center justify-center w-7 h-7 rounded-md bg-[#211b46] border border-purple-400/30 text-purple-300 shadow-[0_5px_18px_rgba(0,0,0,0.35)] group-hover:bg-[#2a2258] group-hover:border-purple-400/60 group-hover:text-purple-200 group-hover:shadow-[0_0_18px_rgba(168,85,247,0.30)] transition-all duration-300">

                        <Code2
                            size={16}
                            strokeWidth={1.8}
                        />

                    </div>


                    <span className="text-[9px] uppercase tracking-[0.22em] font-semibold text-gray-500">
                        Project
                    </span>

                </div>


                {/* LIVE STATUS */}

                <div className="flex items-center gap-1.5">

                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.75)]" />

                    <span className="text-[8px] uppercase tracking-[0.18em] text-gray-500">
                        Live
                    </span>

                </div>

            </div>


            {/* IMAGE */}

            <div className="relative mx-3.5 mt-3 overflow-hidden rounded-xl aspect-video bg-[#0b1024] shadow-[0_8px_30px_rgba(0,0,0,0.25)]">

                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.055]"
                />


                {/* DARK CINEMATIC OVERLAY */}

                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1024]/85 via-[#0b1024]/10 to-transparent opacity-80 group-hover:opacity-55 transition-opacity duration-500" />


                {/* COLOR ATMOSPHERE */}

                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/[0.06] via-transparent to-blue-500/[0.08] opacity-70 group-hover:opacity-100 transition-opacity duration-500" />


                {/* IMAGE FRAME */}

                <div className="absolute inset-0 rounded-xl border border-white/[0.05] group-hover:border-white/[0.12] transition-colors duration-500" />


                {/* IMAGE LABEL */}

                <div className="absolute bottom-3 left-3 flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#080c1d]/70 backdrop-blur-xl border border-white/[0.10] shadow-[0_5px_20px_rgba(0,0,0,0.25)]">

                    <span className="w-1 h-1 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.9)]" />

                    <span className="text-[8px] uppercase tracking-[0.18em] text-gray-300 font-medium">
                        Preview
                    </span>

                </div>


                {/* HOVER SHINE */}

                <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent rotate-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-[1200ms] pointer-events-none" />

            </div>


            {/* CONTENT */}

            <div className="relative z-10 px-4 pt-4 pb-4">

                <div className="flex items-start justify-between gap-3">

                    <div className="min-w-0">

                        <h3 className="text-[17px] lg:text-[18px] font-bold text-white tracking-[-0.01em] truncate group-hover:text-purple-100 transition-colors duration-300">
                            {project.title}
                        </h3>


                        {/* TITLE ACCENT */}

                        <div className="w-8 h-[2px] mt-2 rounded-full bg-gradient-to-r from-purple-400 to-blue-400 opacity-70 group-hover:w-14 transition-all duration-500" />

                    </div>


                    {/* SECOND CODE ICON */}

                    <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-[#211b46] border border-purple-400/20 text-purple-300 group-hover:bg-[#2a2258] group-hover:text-purple-200 group-hover:border-purple-400/40 group-hover:shadow-[0_0_18px_rgba(168,85,247,0.20)] transition-all duration-300">

                        <Code2
                            size={16}
                            strokeWidth={1.6}
                        />

                    </div>

                </div>


                {/* DESCRIPTION */}

                <p className="text-gray-400 text-[12px] lg:text-[13px] leading-[1.65] line-clamp-2 mt-2.5 min-h-[40px] font-medium">
                    {project.desc}
                </p>


                {/* DIVIDER */}

                <div className="relative h-px mt-4 mb-3 bg-gradient-to-r from-white/[0.10] via-white/[0.06] to-transparent">

                    <div className="absolute left-0 top-0 h-px w-16 bg-gradient-to-r from-purple-400/60 to-transparent" />

                </div>


                {/* ACTIONS */}

                <div className="flex items-center justify-between gap-3">

                    {/* LIVE DEMO BUTTON */}

                    <button
                        type="button"
                        onClick={() => setShowDemoNotice(true)}
                        className="group/link flex items-center gap-2 text-[12px] lg:text-[13px] font-semibold text-violet-300 hover:text-purple-100 transition-colors duration-300 cursor-pointer"
                    >

                        <span>
                            Live Demo
                        </span>


                        {/* ARROW */}

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-purple-300 transition-all duration-300"
                        >

                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />

                            <polyline points="15 3 21 3 21 9" />

                            <line
                                x1="10"
                                y1="14"
                                x2="21"
                                y2="3"
                            />

                        </svg>

                    </button>


                    {/* DETAILS */}

                    <a
                        href={project.detailsLink}
                        className="group/details relative flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/[0.045] border border-white/[0.09] backdrop-blur-xl text-[11px] lg:text-[12px] font-semibold text-gray-300 hover:text-white hover:bg-purple-500/[0.08] hover:border-purple-400/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-all duration-300 overflow-hidden"
                    >

                        <span className="absolute inset-0 bg-gradient-to-r from-purple-500/[0.08] to-blue-500/[0.05] opacity-0 group-hover/details:opacity-100 transition-opacity duration-300" />


                        <span className="relative z-10">
                            Details
                        </span>


                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="relative z-10 group-hover/details:translate-x-1 transition-transform duration-300"
                        >

                            <line
                                x1="5"
                                y1="12"
                                x2="19"
                                y2="12"
                            />

                            <polyline points="12 5 19 12 12 19" />

                        </svg>

                    </a>

                </div>

            </div>


            {/* ULTRA-PREMIUM AUTO-DISMISS NOTICE CARD */}

            <AnimatePresence>
                {showDemoNotice && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        onClick={() => setShowDemoNotice(false)}
                        className="absolute inset-0 z-30 flex items-center justify-center p-4 bg-[#050714]/80 backdrop-blur-lg"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 16 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.94, y: 10 }}
                            transition={{ type: "spring", stiffness: 300, damping: 24 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full overflow-hidden rounded-2xl p-[1px] shadow-[0_25px_65px_rgba(139,92,246,0.4)]"
                        >
                            {/* Rotating Conic Border Beam */}
                            <span className="pointer-events-none absolute inset-[-1000%] animate-[spin_4.5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#0f172a_0%,#8b5cf6_25%,#ec4899_45%,#6366f1_65%,#0f172a_85%)]" />

                            {/* Card Glass Surface */}
                            <div className="relative overflow-hidden rounded-[15px] bg-gradient-to-b from-[#130f2e]/95 via-[#0d0e24]/98 to-[#080a1a]/98 px-5 pt-6 pb-5 text-center backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                                {/* Top Ambient Glow */}
                                <div className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 h-24 w-40 rounded-full bg-fuchsia-500/20 blur-2xl" />

                                {/* Close Button */}
                                <button
                                    type="button"
                                    onClick={() => setShowDemoNotice(false)}
                                    aria-label="Close notice"
                                    className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.04] text-gray-400 transition-all hover:bg-white/[0.12] hover:text-white cursor-pointer"
                                >
                                    <X size={13} />
                                </button>

                                {/* Custom Orbital Pulse Visual (No Traditional Icon) */}
                                <div className="relative mx-auto mb-3.5 flex h-12 w-12 items-center justify-center">
                                    <span className="absolute inset-0 animate-ping rounded-full bg-purple-500/20 [animation-duration:2.2s]" />
                                    <span className="absolute inset-1 rounded-full border border-purple-400/30 animate-[spin_6s_linear_infinite] border-dashed" />
                                    <span className="absolute inset-2.5 rounded-full bg-gradient-to-tr from-violet-600/30 to-fuchsia-500/30 blur-sm" />
                                    <span className="relative h-3 w-3 rounded-full bg-gradient-to-tr from-fuchsia-400 via-purple-300 to-white shadow-[0_0_16px_rgba(192,132,252,1)]" />
                                </div>

                                {/* Mini Pill Label */}
                                <span className="inline-block rounded-full border border-purple-400/25 bg-purple-500/10 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-purple-300">
                                    Full Experience
                                </span>

                                <h4 className="mt-2.5 text-[15px] font-bold tracking-tight bg-gradient-to-r from-white via-purple-100 to-indigo-200 bg-clip-text text-transparent">
                                    Explore Project Details
                                </h4>

                                <p className="mt-1.5 text-[12px] leading-relaxed text-gray-300/90">
                                    Click <span className="font-semibold text-purple-300">Project Details</span> below to view the full breakdown, features, and live links.
                                </p>

                                <div className="mt-4 flex justify-center">
                                    <a
                                        href={project.detailsLink}
                                        className="group/cta relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 px-4 py-2 text-[12px] font-semibold text-white shadow-[0_10px_28px_-6px_rgba(139,92,246,0.75)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_12px_34px_-4px_rgba(168,85,247,0.9)]"
                                    >
                                        <span className="pointer-events-none absolute -left-full top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-all duration-700 group-hover/cta:left-[150%]" />
                                        <span className="relative z-10">Project Details</span>
                                        <ArrowRight size={14} className="relative z-10 transition-transform duration-300 group-hover/cta:translate-x-1" />
                                    </a>
                                </div>

                                {/* Auto-dismiss Progress Bar (4.5s) */}
                                <motion.div
                                    initial={{ scaleX: 1 }}
                                    animate={{ scaleX: 0 }}
                                    transition={{ duration: 4.5, ease: "linear" }}
                                    className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-violet-500 via-fuchsia-400 to-indigo-400"
                                />
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>


            {/* TOP SPECULAR LIGHT */}

            <div className="absolute top-0 left-12 right-12 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-60 group-hover:via-purple-300/70 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />


            {/* PREMIUM INNER FRAME */}

            <div className="absolute inset-[1px] rounded-[11px] border border-white/[0.025] group-hover:border-purple-300/[0.08] transition-colors duration-500 pointer-events-none" />


            {/* BOTTOM ACCENT */}

            <div className="absolute bottom-0 left-1/3 right-1/3 h-px bg-gradient-to-r from-transparent via-purple-400/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        </motion.div>
    );
};

export default ProjectCard;