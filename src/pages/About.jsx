import React, { useEffect, memo, useMemo } from "react";
import { FileText, Code, Award, Globe, ArrowUpRight, Sparkles, Brain, Layers3 } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

/* =========================================================
   HEADER
========================================================= */

const Header = memo(() => (
    <div className="text-center lg:mb-8 mb-2 px-[5%]" id="about">
        <div className="inline-block relative group">
            <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]" data-aos="zoom-in-up" data-aos-duration="600">About Me</h2>
        </div>
        <p className="mt-2 text-gray-400 max-w-2xl mx-auto text-base sm:text-lg flex items-center justify-center gap-2" data-aos="zoom-in-up" data-aos-duration="800">
            <Sparkles className="w-5 h-5 text-purple-400" />
            Transforming ideas into digital experiences
            <Sparkles className="w-5 h-5 text-purple-400" />
        </p>
    </div>
));

/* =========================================================
   FLOATING CARD
========================================================= */

const FloatingCard = memo(({ type, icon: Icon, title, value, description, position }) => (
    <div className={`absolute z-40 ${position} group/card hidden md:block`}>
        <div className="absolute -inset-3 rounded-[24px] bg-gradient-to-r from-violet-500/20 via-purple-500/10 to-indigo-500/20 blur-xl opacity-40 group-hover/card:opacity-80 transition-all duration-700" />
        <div className={`relative min-w-[175px] overflow-hidden backdrop-blur-2xl bg-[#100b2b]/75 border border-white/[0.12] shadow-[0_20px_60px_rgba(75,50,140,0.25)] px-4 py-4 transition-all duration-500 group-hover/card:-translate-y-2 group-hover/card:scale-[1.04] ${type === "experience" ? "rounded-[24px_10px_24px_10px]" : type === "ai" ? "rounded-[10px_24px_10px_24px]" : "rounded-[20px]"}`}>
            <div className="absolute -left-[100%] top-0 h-full w-[60%] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent skew-x-[-20deg] group-hover/card:left-[150%] transition-all duration-[1200ms]" />
            <div className="absolute top-0 left-5 right-5 h-px bg-gradient-to-r from-transparent via-purple-400/50 to-transparent" />
            <div className="flex items-center gap-3 relative z-10">
                <div className="w-10 h-10 rounded-xl bg-purple-500/[0.08] border border-purple-300/[0.12] flex items-center justify-center group-hover/card:rotate-6 group-hover/card:scale-110 transition-all duration-500">
                    <Icon className="w-5 h-5 text-purple-300" />
                </div>
                <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-gray-500">{title}</p>
                    <p className="text-lg font-bold text-white leading-tight">{value}</p>
                </div>
            </div>
            {description && <p className="relative z-10 mt-2 text-[10px] text-gray-500 leading-relaxed">{description}</p>}
            <div className="absolute bottom-3 right-3 w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.9)] animate-pulse" />
        </div>
    </div>
));

/* =========================================================
   PROFILE IMAGE
========================================================= */

const ProfileImage = memo(({ experience }) => (
    <div className="flex justify-center lg:justify-end items-center w-full p-4 py-8 sm:p-8 lg:p-12 lg:py-0">
        <div
            className="relative group w-full max-w-[300px] sm:max-w-[430px] aspect-square shrink-0"
            data-aos="fade-up"
            data-aos-duration="1000"
        >
            <div className="absolute inset-10 rounded-full bg-violet-600/10 blur-[90px] animate-dream-glow" />
            <div className="absolute inset-20 rounded-full bg-indigo-500/10 blur-[70px] animate-dream-glow-reverse" />

            <FloatingCard type="experience" icon={Award} title="Experience" value={`${experience}+ Years`} description="Growing through real-world projects." position="-top-3 left-0 sm:-top-2 sm:-left-2 animate-float-one" />

            <FloatingCard type="frontend" icon={Layers3} title="Specialized In" value="Frontend" description="Modern & interactive interfaces." position="top-[38%] -right-3 sm:top-[38%] sm:-right-12 animate-float-two" />

            <FloatingCard type="ai" icon={Brain} title="Exploring" value="AI + ML" description="Building smarter digital experiences." position="-bottom-1 left-2 sm:bottom-0 sm:left-3 animate-float-three" />

            <div className="hidden md:block absolute inset-4 sm:inset-6 rounded-full border border-white/[0.06] pointer-events-none" />
            <div className="hidden md:block absolute inset-1 sm:-inset-1 rounded-full border border-dashed border-purple-400/[0.12] animate-dream-ring pointer-events-none" />
            <div className="absolute -inset-5 rounded-full bg-gradient-to-r from-violet-600/20 via-indigo-500/10 to-fuchsia-500/20 blur-3xl opacity-60 group-hover:opacity-90 transition-opacity duration-700 pointer-events-none" />

            <div className="absolute inset-4 md:inset-[55px]">
                <div className="relative w-full h-full aspect-square rounded-full overflow-hidden shadow-[0_0_40px_rgba(120,119,198,0.4)] sm:shadow-[0_0_50px_rgba(120,119,198,0.35)] transform transition-all duration-700 group-hover:scale-105">

                    <div className="absolute inset-0 rounded-full bg-black/10 sm:bg-black/35 z-20 pointer-events-none transition-all duration-700 group-hover:bg-black/15" />

                    <div className="absolute inset-0 border-4 border-white/30 sm:border-white/20 rounded-full z-30 pointer-events-none transition-all duration-700 group-hover:border-white/40 group-hover:scale-105" />

                    <img
                        src="Profile.jpeg"
                        alt="Profile"
                        className="w-full h-full object-cover rounded-full transition-all duration-700 group-hover:scale-110 group-hover:rotate-2 opacity-100 sm:opacity-90 group-hover:opacity-100"
                        loading="lazy"
                    />

                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700 z-30 pointer-events-none">
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                        <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-white/10 to-transparent transform translate-y-full group-hover:-translate-y-full transition-transform duration-1000 delay-100" />
                        <div className="absolute inset-0 rounded-full border-8 border-white/10 scale-0 group-hover:scale-100 transition-transform duration-700 animate-pulse-slow" />
                    </div>

                    <div className="absolute inset-0 z-[18] rounded-full bg-gradient-to-t from-black/30 via-transparent to-black/10 pointer-events-none" />
                </div>
            </div>

            <div className="hidden md:block absolute top-[15%] right-[5%] sm:top-[18%] sm:right-[7%] w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_15px_rgba(168,85,247,1)] animate-pulse" />
            <div className="hidden md:block absolute bottom-[15%] left-[5%] sm:bottom-[20%] sm:left-[7%] w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_12px_rgba(99,102,241,1)] animate-pulse" />

        </div>
    </div>
));

/* =========================================================
   PREMIUM STAT CARD
========================================================= */

const StatCard = memo(({
    icon: Icon,
    color,
    borderColor,
    value,
    label,
    description,
    animation,
    featured = false,
    variant = "default"
}) => (
    <div
        data-aos={animation}
        data-aos-duration="1300"
        className="relative group h-full"
    >
        <div className="relative z-10 bg-[#030014]/100 backdrop-blur-xl rounded-2xl p-6 h-full flex flex-col justify-between overflow-hidden transition-all duration-500 group-hover:scale-105">

            {/* Card Color */}
            <div
                className={`absolute inset-0 bg-gradient-to-br ${color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}
            />

            <div className="relative z-10">

                <div className="flex items-center justify-between mb-4">

                    <div className="w-14 h-14 rounded-full flex items-center justify-center bg-white/5 border border-white/10 transition-all duration-500 group-hover:scale-110 group-hover:rotate-8 shadow-inner">
                        <Icon className="w-7 h-7 text-white" />
                    </div>

                    <span
                        className="text-4xl font-bold text-white tracking-tighter"
                        data-aos="fade-up-left"
                        data-aos-duration="1500"
                    >
                        {value}
                    </span>

                </div>

                <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-gray-300 mb-2 font-semibold">
                        {label}
                    </p>

                    <div className="flex items-center justify-between">
                        <p className="text-xs text-gray-500 leading-relaxed">
                            {description}
                        </p>

                        <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                </div>

            </div>

        </div>
    </div>
));

/* =========================================================
   ABOUT PAGE
========================================================= */

const AboutPage = () => {

    const { totalProjects, totalCertificates, YearExperience } = useMemo(() => {

        const startDate = new Date("2022-11-06");
        const today = new Date();

        const experience = today.getFullYear() - startDate.getFullYear() - (today < new Date(today.getFullYear(), startDate.getMonth(), startDate.getDate()) ? 1 : 0);

        return {
            totalProjects: 5,
            totalCertificates: 8,
            YearExperience: experience
        };

    }, []);

    useEffect(() => {

        const initAOS = () => {
            AOS.init({ once: false });
            AOS.refresh();
        };

        initAOS();

        let resizeTimer;

        const handleResize = () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(initAOS, 250);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
            clearTimeout(resizeTimer);
        };

    }, []);

    const statsData = [
        {
            icon: Code,
            borderColor: "from-[#6366f1] to-[#a855f7]",
            color: "from-[#6366f1] to-[#a855f7]",
            value: totalProjects,
            label: "Total Projects",
            description: "Innovative web solutions crafted",
            animation: "fade-right",
            featured: true,
            variant: "code"
        },
        {
            icon: Award,
            borderColor: "from-[#06b6d4] to-[#3b82f6]",
            color: "from-[#06b6d4] to-[#3b82f6]",
            value: totalCertificates,
            label: "Certificates",
            description: "Professional skills validated",
            animation: "fade-up",
            featured: false,
            variant: "certificate"
        },
        {
            icon: Globe,
            borderColor: "from-[#a855f7] to-[#6366f1]",
            color: "from-[#a855f7] to-[#6366f1]",
            value: YearExperience,
            label: "Years of Experience",
            description: "Continuous learning journey",
            animation: "fade-left",
            featured: false,
            variant: "experience"
        }
    ];

    return (
        <div className="h-auto pb-[10%] text-white overflow-hidden px-[5%] sm:px-[5%] lg:px-[10%] mt-10 sm:mt-0" id="About" itemScope itemType="https://schema.org/Person">

            <Header />

            <div className="w-full mx-auto pt-8 sm:pt-12 relative">

                <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

                    <div className="space-y-6 text-center lg:text-left">

                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold" data-aos="fade-right" data-aos-duration="1000">

                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
                                With Code
                            </span>

                            <span className="block mt-2 text-gray-200" data-aos="fade-right" data-aos-duration="1300" itemProp="name">
                                Bulding The Feuture
                            </span>

                        </h2>

                        <p className="text-base sm:text-lg lg:text-xl text-gray-400 leading-relaxed text-justify pb-4 sm:pb-0" data-aos="fade-right" data-aos-duration="1500">
                            I'm a Frontend Developer passionate about building modern, interactive web experiences.

                            I enjoy turning complex ideas into simple, user-friendly interfaces using clean code and creative design.

                            Currently, I'm exploring AI & Machine Learning to combine intelligent systems with beautiful user experiences.
                        </p>

                        {/* =================================================
                            ANIMATED QUOTE CARD
                        ================================================= */}

                        <div className="relative group/quote my-6 animate-quote-float" data-aos="fade-up" data-aos-duration="1700">

                            <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-[#6366f1]/40 via-[#a855f7]/50 to-[#6366f1]/40 blur-sm opacity-60 group-hover/quote:opacity-100 transition-all duration-700" />

                            <div className="absolute -inset-3 rounded-2xl bg-gradient-to-r from-violet-600/10 via-purple-500/10 to-indigo-500/10 blur-2xl opacity-60 group-hover/quote:opacity-100 transition-opacity duration-700" />

                            <div className="relative bg-gradient-to-br from-[#17122d]/90 via-[#17112c]/80 to-[#21183a]/90 border border-purple-300/20 rounded-2xl p-4 backdrop-blur-xl shadow-[0_15px_50px_rgba(92,62,160,0.18)] overflow-hidden">

                                <div className="absolute -left-[80%] top-0 h-full w-[45%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/[0.10] to-transparent animate-quote-shine pointer-events-none" />

                                <div className="absolute top-2 right-4 w-16 h-16 bg-gradient-to-r from-[#6366f1]/20 to-[#a855f7]/20 rounded-full blur-xl animate-quote-glow" />

                                <div className="absolute -bottom-4 -left-2 w-12 h-12 bg-gradient-to-r from-[#a855f7]/20 to-[#6366f1]/20 rounded-full blur-lg" />

                                <div className="absolute top-3 left-4 text-[#8b7cf6] opacity-40">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
                                    </svg>
                                </div>

                                <blockquote className="text-gray-300 text-center lg:text-left italic font-medium text-sm relative z-10 pl-6">
                                    "Code is not just logic, it's how ideas come to life."
                                </blockquote>

                                <div className="absolute bottom-3 right-4 flex gap-1">
                                    <span className="w-1 h-1 rounded-full bg-violet-300/60 animate-pulse" />
                                    <span className="w-1 h-1 rounded-full bg-purple-300/40 animate-pulse [animation-delay:300ms]" />
                                    <span className="w-1 h-1 rounded-full bg-indigo-300/40 animate-pulse [animation-delay:600ms]" />
                                </div>

                            </div>
                        </div>

                        {/* =================================================
                            CV BUTTON
                        ================================================= */}

                        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 lg:px-0 w-full">

                            <a href="https://drive.google.com/file/d/1WdJFwEAGKjZyJZgR0SioJNiQQwW1YZTt/view?usp=sharing" className="w-full lg:w-auto">

                                <button className="group relative w-full lg:w-auto rounded-xl p-[1.5px] overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.03]" data-aos="fade-up" data-aos-duration="800">

                                    <span className="absolute inset-0 rounded-xl bg-[linear-gradient(130deg,#7c3aed,#ec4899,#f472b6,#7c3aed)] bg-[length:300%_300%] animate-[pinkPurpleMove_6s_ease_infinite]" />

                                    <span className="absolute inset-0 rounded-xl blur-xl opacity-40 group-hover:opacity-80 transition-all duration-500 bg-[linear-gradient(130deg,#7c3aed,#ec4899,#f472b6)]" />

                                    <span className="relative z-10 flex items-center justify-center gap-3 px-7 py-3 rounded-xl bg-white/5 backdrop-blur-2xl border border-white/10 text-white font-medium">

                                        <FileText className="w-5 h-5 text-pink-300 transition-all duration-300 group-hover:rotate-6 group-hover:scale-110" />

                                        <span className="tracking-wide bg-gradient-to-r from-violet-200 via-pink-200 to-rose-200 bg-clip-text text-transparent">
                                            Download CV
                                        </span>

                                    </span>

                                </button>

                            </a>

                        </div>

                    </div>

                    <ProfileImage experience={YearExperience} />

                </div>

                {/* =================================================
                    BOTTOM PREMIUM CARDS
                ================================================= */}

                <a>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 cursor-pointer">

                        {statsData.map((stat) => (
                            <StatCard key={stat.label} {...stat} />
                        ))}

                    </div>

                </a>

            </div>

            <style jsx>{`

                @keyframes quote-float {
                    0%, 100% {
                        transform: translateX(0) translateY(0);
                    }

                    25% {
                        transform: translateX(-5px) translateY(-2px);
                    }

                    50% {
                        transform: translateX(0) translateY(-4px);
                    }

                    75% {
                        transform: translateX(5px) translateY(-2px);
                    }
                }

                @keyframes quote-shine {
                    0% {
                        left: -80%;
                    }

                    45%, 100% {
                        left: 150%;
                    }
                }

                @keyframes quote-glow {
                    0%, 100% {
                        transform: scale(0.9);
                        opacity: 0.35;
                    }

                    50% {
                        transform: scale(1.15);
                        opacity: 0.7;
                    }
                }

                @keyframes float-one {
                    0%, 100% {
                        transform: translateY(0px) rotate(-1deg);
                    }

                    50% {
                        transform: translateY(-12px) rotate(1deg);
                    }
                }

                @keyframes float-two {
                    0%, 100% {
                        transform: translateY(0px) rotate(1deg);
                    }

                    50% {
                        transform: translateY(10px) rotate(-1deg);
                    }
                }

                @keyframes float-three {
                    0%, 100% {
                        transform: translateY(0px) rotate(-1deg);
                    }

                    50% {
                        transform: translateY(-9px) rotate(1deg);
                    }
                }

                @keyframes dream-glow {
                    0%, 100% {
                        transform: scale(0.95);
                        opacity: 0.35;
                    }

                    50% {
                        transform: scale(1.08);
                        opacity: 0.65;
                    }
                }

                @keyframes dream-ring {
                    from {
                        transform: rotate(0deg);
                    }

                    to {
                        transform: rotate(360deg);
                    }
                }

                @keyframes pulse-slow {
                    0%, 100% {
                        opacity: 0.25;
                    }

                    50% {
                        opacity: 0.65;
                    }
                }

                .animate-quote-float {
                    animation: quote-float 6s ease-in-out infinite;
                }

                .animate-quote-shine {
                    animation: quote-shine 5s ease-in-out infinite;
                }

                .animate-quote-glow {
                    animation: quote-glow 4s ease-in-out infinite;
                }

                .animate-float-one {
                    animation: float-one 5s ease-in-out infinite;
                }

                .animate-float-two {
                    animation: float-two 6s ease-in-out infinite;
                }

                .animate-float-three {
                    animation: float-three 5.5s ease-in-out infinite;
                }

                .animate-dream-glow {
                    animation: dream-glow 5s ease-in-out infinite;
                }

                .animate-dream-glow-reverse {
                    animation: dream-glow 7s ease-in-out infinite reverse;
                }

                .animate-dream-ring {
                    animation: dream-ring 24s linear infinite;
                }

                .animate-pulse-slow {
                    animation: pulse-slow 3s ease-in-out infinite;
                }

                @media (prefers-reduced-motion: reduce) {
                    .animate-quote-float,
                    .animate-quote-shine,
                    .animate-quote-glow,
                    .animate-float-one,
                    .animate-float-two,
                    .animate-float-three,
                    .animate-dream-glow,
                    .animate-dream-glow-reverse,
                    .animate-dream-ring,
                    .animate-pulse-slow {
                        animation: none !important;
                    }
                }

            `}</style>

        </div>
    );
};

export default memo(AboutPage);