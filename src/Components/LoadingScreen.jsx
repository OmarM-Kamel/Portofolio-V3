import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";

const GithubIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.28 1.15-.28 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
);

const LinkedinIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);

const InstagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
);

const Loader = () => {
    const [displayText, setDisplayText] = useState("");
    const [progress, setProgress] = useState(0);

    const fullText = "Omar Kamel";
    const typingSpeed = 120;

    useEffect(() => {
        AOS.init({
            duration: 900,
            once: true
        });

        let i = 0;

        const timer = setInterval(() => {
            if (i < fullText.length) {
                setDisplayText(fullText.substring(0, i + 1));
                i++;
            } else {
                clearInterval(timer);
            }
        }, typingSpeed);

        // Around 7 seconds loading time
        const progressTimer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(progressTimer);
                    return 100;
                }

                return prev + 1;
            });
        }, 70);

        return () => {
            clearInterval(timer);
            clearInterval(progressTimer);
        };
    }, []);

    const line1 = "Welcome To My".split(" ");
    const line2 = "Portfolio Website".split(" ");
    const wordDelayStep = 250;

    const socials = [
        {
            Icon: GithubIcon,
            label: "GitHub",
            url: "https://github.com/Moro933978",
            color: "text-purple-300",
            hoverColor: "group-hover:text-purple-100",
            gradient: "from-purple-500/20 via-violet-500/10 to-fuchsia-500/20",
            border: "hover:border-purple-400/70",
            glow: "hover:shadow-[0_0_45px_rgba(168,85,247,0.55)]",
            orb: "bg-purple-500/20",
            line: "via-purple-400"
        },
        {
            Icon: LinkedinIcon,
            label: "LinkedIn",
            url: "https://www.linkedin.com/in/omar-mahmoud-ab182035a/",
            color: "text-cyan-300",
            hoverColor: "group-hover:text-cyan-100",
            gradient: "from-blue-500/20 via-cyan-500/10 to-indigo-500/20",
            border: "hover:border-cyan-400/70",
            glow: "hover:shadow-[0_0_45px_rgba(34,211,238,0.55)]",
            orb: "bg-cyan-500/20",
            line: "via-cyan-400"
        },
        {
            Icon: InstagramIcon,
            label: "Instagram",
            url: "https://www.instagram.com/omarkamel757/",
            color: "text-pink-300",
            hoverColor: "group-hover:text-pink-100",
            gradient: "from-pink-500/20 via-fuchsia-500/10 to-orange-500/20",
            border: "hover:border-pink-400/70",
            glow: "hover:shadow-[0_0_45px_rgba(236,72,153,0.55)]",
            orb: "bg-pink-500/20",
            line: "via-pink-400"
        }
    ];

    return (
        <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#02020a] overflow-hidden px-5">

            {/* BACKGROUND */}

            <div className="absolute inset-0 overflow-hidden pointer-events-none">

                <motion.div
                    animate={{
                        scale: [1, 1.15, 1],
                        opacity: [0.25, 0.45, 0.25]
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-purple-700/20 rounded-full blur-[140px]"
                />

                <motion.div
                    animate={{
                        x: [-80, 80, -80],
                        y: [30, -30, 30]
                    }}
                    transition={{
                        duration: 9,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute top-1/4 left-1/2 w-[350px] h-[350px] bg-blue-600/10 rounded-full blur-[120px]"
                />

                <motion.div
                    animate={{
                        x: [80, -80, 80],
                        y: [-30, 50, -30]
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-fuchsia-600/10 rounded-full blur-[120px]"
                />

                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#02020a_75%)]" />

                <div className="absolute inset-0 opacity-[0.025] bg-[linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] bg-[size:60px_60px]" />

            </div>


            {/* PREMIUM ORB */}

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="relative flex items-center justify-center mb-10 md:mb-12"
            >

                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute w-44 h-44 md:w-52 md:h-52 rounded-full border border-purple-500/20 border-t-purple-400/80 border-r-blue-400/50"
                />

                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{
                        duration: 18,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute w-36 h-36 md:w-44 md:h-44 rounded-full border border-blue-500/10 border-b-purple-400/60 border-l-blue-400/50"
                />

                <motion.div
                    animate={{
                        scale: [0.95, 1.08, 0.95],
                        opacity: [0.45, 0.75, 0.45]
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-purple-600 via-violet-500 to-blue-500 blur-[45px]"
                />

                <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full bg-white/[0.035] backdrop-blur-2xl border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12),0_0_70px_rgba(124,58,237,0.25)] flex items-center justify-center overflow-hidden">

                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.12),transparent_35%),linear-gradient(135deg,rgba(139,92,246,0.12),rgba(59,130,246,0.08))]" />

                    <div className="relative z-10 flex items-end justify-center gap-1.5 h-10">

                        {[...Array(5)].map((_, i) => (
                            <motion.span
                                key={i}
                                animate={{
                                    height: ["20%", "100%", "40%", "80%", "20%"]
                                }}
                                transition={{
                                    duration: 1.1,
                                    repeat: Infinity,
                                    delay: i * 0.12,
                                    ease: "easeInOut"
                                }}
                                className="w-1.5 md:w-2 rounded-full bg-gradient-to-t from-purple-500 via-violet-400 to-blue-400 shadow-[0_0_12px_rgba(139,92,246,0.7)]"
                            />
                        ))}

                    </div>

                </div>

                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute inset-0"
                >
                    <span className="absolute top-1/2 -translate-y-1/2 -left-1 w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_15px_rgba(168,85,247,1)]" />
                </motion.div>

            </motion.div>


            {/* TITLE */}

            <div className="text-center mb-7 md:mb-8 flex flex-col items-center relative z-10">

                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-[10px] md:text-xs tracking-[0.45em] uppercase text-purple-300/70 font-semibold mb-5"
                >
                Intelligent Maker
                </motion.div>

                <h1 className="text-3xl md:text-5xl font-bold text-gray-200 tracking-[0.1em] flex justify-center gap-x-3 mb-3 uppercase">

                    {line1.map((word, i) => (
                        <span
                            key={i}
                            data-aos="fade-up"
                            data-aos-delay={i * wordDelayStep}
                        >
                            {word}
                        </span>
                    ))}

                </h1>

                <h1 className="text-3xl md:text-5xl font-bold tracking-[0.05em] flex justify-center gap-x-4 uppercase">

                    {line2.map((word, i) => (
                        <span
                            key={i}
                            data-aos="fade-up"
                            data-aos-delay={(line1.length + i) * wordDelayStep}
                            className="bg-gradient-to-r from-purple-700 via-violet-700 to-blue-400 bg-clip-text text-transparent"
                        >
                            {word}
                        </span>
                    ))}

                </h1>

                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "180px" }}
                    transition={{
                        delay: 1.1,
                        duration: 1
                    }}
                    className="h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent mt-6"
                />

            </div>

            {/* SOCIAL LINKS */}
            <div className="relative z-20 flex items-center justify-center gap-4 md:gap-5 mb-8">

                {socials.map((social, index) => {
                    const Icon = social.Icon;

                    return (
                        <motion.a
                            key={social.label}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.label}

                            initial={{
                                opacity: 0,
                                y: 22,
                                scale: 0.88
                            }}

                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1
                            }}

                            transition={{
                                delay: 2.8 + index * 0.25,
                                duration: 0.7,
                                ease: [0.22, 1, 0.36, 1]
                            }}

                            whileHover={{
                                y: -7,
                                scale: 1.07
                            }}

                            whileTap={{
                                scale: 0.94
                            }}

                            className="
                                group
                                relative
                                w-14 h-14
                                md:w-16 md:h-16
                                flex-shrink-0
                                rounded-2xl
                                overflow-hidden

                                bg-[#080a18]/75
                                backdrop-blur-2xl
                                backdrop-saturate-150

                                border border-white/[0.10]

                                shadow-[0_12px_35px_rgba(0,0,0,0.35)]
                                hover:shadow-[0_18px_50px_rgba(76,29,149,0.28)]

                                hover:border-purple-400/30

                                transition-all
                                duration-500
                            "
                        >

                            {/* AMBIENT PURPLE / BLUE GLOW */}

                            <div
                                className="
                                    absolute
                                    -inset-8
                                    rounded-full

                                    bg-gradient-to-r
                                    from-purple-600/0
                                    via-violet-500/20
                                    to-blue-500/0

                                    blur-3xl

                                    opacity-0
                                    group-hover:opacity-100

                                    transition-opacity
                                    duration-700
                                "
                            />


                            {/* SOFT INNER ATMOSPHERE */}

                            <div
                                className="
                                    absolute
                                    inset-0

                                    bg-gradient-to-br
                                    from-purple-500/[0.08]
                                    via-transparent
                                    to-blue-500/[0.07]

                                    opacity-80
                                    group-hover:opacity-100

                                    transition-opacity
                                    duration-500
                                "
                            />


                            {/* CENTER RADIAL LIGHT */}

                            <div
                                className="
                                    absolute
                                    left-1/2
                                    top-1/2

                                    -translate-x-1/2
                                    -translate-y-1/2

                                    w-8 h-8

                                    rounded-full

                                    bg-violet-500/10
                                    blur-xl

                                    group-hover:bg-purple-400/25
                                    group-hover:w-12
                                    group-hover:h-12

                                    transition-all
                                    duration-500
                                "
                            />


                            {/* TOP GLASS REFLECTION */}

                            <div
                                className="
                                    absolute
                                    top-0
                                    left-3
                                    right-3

                                    h-px

                                    bg-gradient-to-r
                                    from-transparent
                                    via-white/30
                                    to-transparent

                                    opacity-60
                                    group-hover:opacity-100

                                    transition-opacity
                                    duration-500
                                "
                            />


                            {/* INNER BORDER */}

                            <div
                                className="
                                    absolute
                                    inset-[1px]

                                    rounded-[15px]

                                    border
                                    border-white/[0.05]

                                    group-hover:border-purple-300/20

                                    transition-colors
                                    duration-500
                                "
                            />


                            {/* ICON */}

                            <div
                                className="
                                    relative
                                    z-20

                                    w-full
                                    h-full

                                    flex
                                    items-center
                                    justify-center

                                    text-purple-300

                                    group-hover:text-white

                                    drop-shadow-[0_0_5px_rgba(139,92,246,0.25)]

                                    group-hover:drop-shadow-[0_0_14px_rgba(139,92,246,0.75)]

                                    transition-all
                                    duration-500
                                "
                            >
                                <Icon />
                            </div>


                            {/* PREMIUM BOTTOM ACCENT */}

                            <div
                                className="
                                    absolute
                                    bottom-0
                                    left-4
                                    right-4

                                    h-[1px]

                                    bg-gradient-to-r
                                    from-transparent
                                    via-violet-400/70
                                    to-transparent

                                    opacity-0
                                    scale-x-50

                                    group-hover:opacity-100
                                    group-hover:scale-x-100

                                    transition-all
                                    duration-500
                                "
                            />


                            {/* HOVER LIGHT SWEEP */}

                            <motion.div
                                className="
                                    absolute
                                    inset-0

                                    bg-gradient-to-r
                                    from-transparent
                                    via-white/[0.10]
                                    to-transparent

                                    -translate-x-full
                                    group-hover:translate-x-full

                                    transition-transform
                                    duration-700
                                "
                            />


                            {/* OUTER PURPLE RING */}

                            <div
                                className="
                                    absolute
                                    inset-[-1px]

                                    rounded-2xl

                                    border
                                    border-transparent

                                    group-hover:border-purple-400/20

                                    group-hover:shadow-[inset_0_0_20px_rgba(139,92,246,0.08)]

                                    transition-all
                                    duration-500

                                    pointer-events-none
                                "
                            />

                        </motion.a>
                    );
                })}

            </div>


            {/* LOADING STATUS */}

            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    delay: 3.6,
                    duration: 0.8
                }}
                className="relative z-10 flex flex-col items-center gap-4"
            >

                <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/[0.035] backdrop-blur-xl border border-white/[0.08] shadow-[inset_0_1px_1px_rgba(255,255,255,0.06),0_10px_40px_rgba(0,0,0,0.25)]">

                    <div className="relative flex h-2 w-2">

                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-60" />

                        <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.9)]" />

                    </div>

                    <div className="flex justify-center gap-2 items-center text-gray-400 font-mono text-xs font-medium tracking-[0.18em]">

                        {displayText}

                        <span className="animate-pulse inline-block w-[2px] h-3.5 align-middle bg-purple-400" />

                    </div>

                </div>


                {/* PROGRESS */}

                <div className="flex items-center gap-3">

                    <div className="w-32 md:w-40 h-[2px] rounded-full bg-white/[0.06] overflow-hidden">

                        <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-purple-600 via-violet-400 to-blue-400 shadow-[0_0_10px_rgba(139,92,246,0.7)]"
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.2 }}
                        />

                    </div>

                    <span className="text-[10px] font-mono text-gray-600 min-w-[28px]">
                        {progress}%
                    </span>

                </div>

            </motion.div>


            {/* CORNER DETAILS */}

            <div className="absolute top-6 left-6 text-[9px] tracking-[0.25em] uppercase text-gray-700">
                OK / 2026
            </div>

            <div className="absolute top-6 right-6 flex items-center gap-2 text-[9px] tracking-[0.2em] uppercase text-gray-700">

                <span className="w-1.5 h-1.5 rounded-full bg-purple-500/70" />

                Initializing

            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[8px] tracking-[0.35em] uppercase text-gray-800 whitespace-nowrap">
                Digital Experience · Portfolio
            </div>

        </div>
    );
};

export default Loader;