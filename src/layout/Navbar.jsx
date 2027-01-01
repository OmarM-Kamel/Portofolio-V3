import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("Home");
    const [isVisible, setIsVisible] = useState(true);
    const lastScrollYRef = useRef(0);

    const navLinks = [
        { label: "Home", id: "home" },
        { label: "About", id: "about" },
        { label: "Portofolio", id: "portofolio" },
        { label: "Contact", id: "contact" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > lastScrollYRef.current && currentScrollY > 100) {
                setIsVisible(false);
                setIsOpen(false);
            } else {
                setIsVisible(true);
            }
            lastScrollYRef.current = currentScrollY;
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const observers = [];
        navLinks.forEach(({ label, id }) => {
            const section = document.getElementById(id);
            if (section) {
                const observer = new IntersectionObserver(
                    (entries) => {
                        if (entries[0].isIntersecting) {
                            setActiveTab(label);
                        }
                    },
                    { threshold: 0.3 }
                );
                observer.observe(section);
                observers.push(observer);
            }
        });
        return () => observers.forEach((obs) => obs.disconnect());
    }, []);

    const scrollToSection = (e, sectionId) => {
        e.preventDefault();
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
            setIsOpen(false);
        }
    };

    return (
        <AnimatePresence mode="wait">
            {isVisible && (
                <motion.nav
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -100, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="fixed top-4 sm:top-5 left-0 right-0 mx-auto w-[95%] max-w-7xl z-[9999]"
                >
                    <style>{`
                        /* Continuous back-and-forth top light (no cut/jump) */
                        @keyframes navLaserPingPong {
                            0% { transform: translate3d(0%, 0, 0); opacity: 0.65; }
                            50% { transform: translate3d(300%, 0, 0); opacity: 1; }
                            100% { transform: translate3d(0%, 0, 0); opacity: 0.65; }
                        }
                        .nav-laser-edge {
                            animation: navLaserPingPong 7s ease-in-out infinite;
                            will-change: transform;
                            box-shadow: 0 0 10px rgba(34, 211, 238, 0.77), 0 0 16px rgba(129, 140, 248, 0.3);
                        }

                        /* Subtle breathing for outer frame corner ticks */
                        @keyframes navTickPulse {
                            0%, 100% { opacity: 0.5; }
                            50% { opacity: 0.85; }
                        }
                        .nav-corner-tick {
                            animation: navTickPulse 3.6s ease-in-out infinite;
                        }

                        /* Logo <OMAR /> hover brackets & code animation */
                        .logo-bracket {
                            transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease, border-color 0.3s ease;
                        }
                        .logo-frame:hover .logo-bracket-tl { transform: translate(-2px, -2px); border-color: #22d3ee; }
                        .logo-frame:hover .logo-bracket-tr { transform: translate(2px, -2px); border-color: #22d3ee; }
                        .logo-frame:hover .logo-bracket-bl { transform: translate(-2px, 2px); border-color: #22d3ee; }
                        .logo-frame:hover .logo-bracket-br { transform: translate(2px, 2px); border-color: #22d3ee; }

                        .logo-tag-left {
                            transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), text-shadow 0.3s ease;
                        }
                        .logo-tag-right {
                            transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), text-shadow 0.3s ease;
                        }
                        .logo-frame:hover .logo-tag-left {
                            transform: translateX(-2px);
                            text-shadow: 0 0 10px rgba(34, 211, 238, 0.85);
                        }
                        .logo-frame:hover .logo-tag-right {
                            transform: translateX(2px);
                            text-shadow: 0 0 10px rgba(34, 211, 238, 0.85);
                        }

                        /* Chamfered cyber CTA button */
                        .nav-cta-glow {
                            filter: drop-shadow(0 0 10px rgba(99, 102, 241, 0.32));
                            transition: filter 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s ease;
                        }
                        .nav-cta-glow:hover {
                            filter: drop-shadow(0 0 14px rgba(124, 14, 227, 0.5)) drop-shadow(0 0 22px rgba(34, 211, 238, 0.28));
                            transform: translateY(-1px);
                        }
                        .nav-cta-glow:active {
                            transform: scale(0.96);
                        }
                        .nav-cta-btn {
                            clip-path: polygon(9px 0%, 100% 0%, 100% calc(100% - 9px), calc(100% - 9px) 100%, 0% 100%, 0% 9px);
                        }
                        .nav-cta-sweep {
                            transform: translate3d(-130%, 0, 0);
                            transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
                        }
                        .nav-cta-btn:hover .nav-cta-sweep {
                            transform: translate3d(230%, 0, 0);
                        }
                    `}</style>

                    {/* Outer Frame with crisp corner ticks aligned flush to the edges */}
                    <div className="relative">
                        {/* Flush L-shaped corner borders */}
                        <span className="nav-corner-tick pointer-events-none absolute -top-px -left-px w-4 h-4 border-t-[1.5px] border-l-[1.5px] border-[#6366f1]/80 z-20" />
                        <span className="nav-corner-tick pointer-events-none absolute -top-px -right-px w-4 h-4 border-t-[1.5px] border-r-[1.5px] border-[#a855f7]/80 z-20" />
                        <span className="nav-corner-tick pointer-events-none absolute -bottom-px -left-px w-4 h-4 border-b-[1.5px] border-l-[1.5px] border-[#9333ea]/75 z-20" />
                        <span className="nav-corner-tick pointer-events-none absolute -bottom-px -right-px w-4 h-4 border-b-[1.5px] border-r-[1.5px] border-[#22d3ee]/80 z-20" />

                        {/* Main Navbar Bar */}
                        <div className="relative flex items-center justify-between px-5 sm:px-7 py-2.5 sm:py-3 bg-[#050516]/76 border border-indigo-300/[0.1] backdrop-blur-2xl shadow-[0_14px_42px_rgba(0,0,0,0.65)] overflow-hidden">
                            {/* Continuous ping-pong top light sweep */}
                            <div
                                className="nav-laser-edge pointer-events-none absolute top-0 left-0 h-[1.5px] w-1/4"
                                style={{
                                    background:
                                        "linear-gradient(90deg, transparent, rgba(34,211,238,0.85), rgba(129,140,248,0.85), transparent)",
                                }}
                            />

                           {/* Brand Logo framed like <OMAR /> in reference image */}
                            <a
                                href="#home"
                                onClick={(e) => scrollToSection(e, "home")}
                                className="logo-frame relative z-10 inline-flex items-center px-3.5 py-1.5 select-none"
                            >
                                {/* 4 crisp mini corner brackets */}
                                <span className="logo-bracket logo-bracket-tl pointer-events-none absolute top-0 left-0 w-2 h-2 border-t-[1.5px] border-l-[1.5px] border-[#22d3ee]/70" />
                                <span className="logo-bracket logo-bracket-tr pointer-events-none absolute top-0 right-0 w-2 h-2 border-t-[1.5px] border-r-[1.5px] border-[#22d3ee]/70" />
                                <span className="logo-bracket logo-bracket-bl pointer-events-none absolute bottom-0 left-0 w-2 h-2 border-b-[1.5px] border-l-[1.5px] border-[#22d3ee]/70" />
                                <span className="logo-bracket logo-bracket-br pointer-events-none absolute bottom-0 right-0 w-2 h-2 border-b-[1.5px] border-r-[1.5px] border-[#22d3ee]/70" />

                                <span className="nav-font-mono flex items-center text-[15px] sm:text-[15px] font-semibold tracking-[0.12em] leading-none">
                                    <span className="logo-tag-left text-[#22d3ee] mr-0.5">&lt;</span>
                                    <span className="relative inline-block">
                                        <span className="logo-omar-text uppercase">OMAR</span>
                                        <span className="logo-underline absolute left-0 right-0 -bottom-[3px] h-[1.5px] rounded-full bg-gradient-to-r from-[#f472b6] via-[#f5d0fe] to-[#a855f7] shadow-[0_0_8px_rgba(244,114,182,0.75)]" />
                                    </span>
                                    <span className="logo-tag-right text-[#22d3ee] ml-2">/&gt;</span>
                                </span>
                            </a>
                            {/* Desktop Links with code-tag hover animation */}
                            <div className="hidden md:flex items-center gap-2 lg:gap-4 relative z-10">
                                {navLinks.map(({ label, id }) => {
                                    const isActive = activeTab === label;
                                    return (
                                        <a
                                            key={label}
                                            href={`#${id}`}
                                            onClick={(e) => scrollToSection(e, id)}
                                            className={`group nav-font-mono relative px-4 lg:px-5 py-2 rounded-sm text-[12px] uppercase tracking-[0.14em] transition-colors duration-300 flex items-center ${
                                                isActive
                                                    ? "text-white"
                                                    : "text-slate-400 hover:text-white"
                                            }`}
                                        >
                                            {isActive && (
                                                <motion.div
                                                    layoutId="navActivePill"
                                                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                                                    className="absolute inset-0 rounded-sm bg-gradient-to-r from-[#6366f1]/16 via-[#9333ea]/12 to-[#22d3ee]/12 border border-indigo-300/[0.16] shadow-[0_0_16px_rgba(99,102,241,0.16)]"
                                                />
                                            )}

                                            {/* Code open tag animation */}
                                            <span
                                                className={`relative z-10 text-[#22d3ee] mr-1 transition-all duration-300 ease-out ${
                                                    isActive
                                                        ? "opacity-100 translate-x-0"
                                                        : "opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0"
                                                }`}
                                            >
                                                &lt;
                                            </span>

                                            <span className="relative z-10">{label}</span>

                                            {/* Code close tag animation */}
                                            <span
                                                className={`relative z-10 text-[#a855f7] ml-1.5 transition-all duration-300 ease-out ${
                                                    isActive
                                                        ? "opacity-100 translate-x-0"
                                                        : "opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0"
                                                }`}
                                            >
                                                /&gt;
                                            </span>

                                            {isActive && (
                                                <motion.span
                                                    layoutId="navActiveLaser"
                                                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                                                    className="absolute -bottom-[1px] left-1/2 -translate-x-1/2 w-10 h-[2px] bg-gradient-to-r from-[#6366f1] via-[#22d3ee] to-[#a855f7] shadow-[0_0_8px_rgba(34,211,238,0.85)]"
                                                />
                                            )}
                                        </a>
                                    );
                                })}
                            </div>

                            {/* Chamfered Digital CTA Button */}
                            <div className="hidden md:flex items-center relative z-10 nav-cta-glow">
                                <a
                                    href="#contact"
                                    onClick={(e) => scrollToSection(e, "contact")}
                                    className="nav-cta-btn nav-font-mono relative overflow-hidden flex items-center gap-2 px-6 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-white bg-gradient-to-r from-[#4f46e5] via-[#7c3aed] to-[#0891b2] cursor-pointer"
                                >
                                    <span
                                        className="nav-cta-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3"
                                        style={{
                                            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.32), transparent)",
                                        }}
                                    />
                                    <span className="relative z-10">Let's Talk</span>
                                    <ArrowUpRight size={15} className="relative z-10" />
                                </a>
                            </div>

                            {/* Mobile Menu Button */}
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                aria-label="Toggle Menu"
                                className="md:hidden relative z-10 p-2 rounded-sm border border-indigo-300/[0.14] text-indigo-200 hover:text-white hover:border-[#22d3ee]/45 transition-all"
                            >
                                {isOpen ? <X size={22} /> : <Menu size={22} />}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Digital Drawer */}
                    <AnimatePresence>
                        {isOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                className="relative mt-2.5 w-full bg-[#050518]/94 backdrop-blur-2xl border border-indigo-300/[0.1] rounded-sm p-4 flex flex-col gap-2 md:hidden shadow-[0_22px_55px_rgba(0,0,0,0.82)]"
                            >
                                <span className="pointer-events-none absolute -top-px -left-px w-3 h-3 border-t-[1.5px] border-l-[1.5px] border-[#6366f1]/75" />
                                <span className="pointer-events-none absolute -bottom-px -right-px w-3 h-3 border-b-[1.5px] border-r-[1.5px] border-[#22d3ee]/75" />

                                {navLinks.map(({ label, id }) => {
                                    const isActive = activeTab === label;
                                    return (
                                        <a
                                            key={label}
                                            href={`#${id}`}
                                            onClick={(e) => scrollToSection(e, id)}
                                            className={`nav-font-mono flex items-center justify-between px-4 py-3 rounded-sm text-xs uppercase tracking-[0.16em] border transition-all ${
                                                isActive
                                                    ? "text-white border-indigo-300/[0.18] bg-gradient-to-r from-[#6366f1]/18 via-[#9333ea]/12 to-[#22d3ee]/10"
                                                    : "text-slate-300 border-transparent hover:border-indigo-300/[0.1] hover:bg-white/[0.03] hover:text-white"
                                            }`}
                                        >
                                            <span className="flex items-center">
                                                <span className={`mr-1 ${isActive ? "text-[#22d3ee]" : "text-indigo-400/50"}`}>
                                                    &lt;
                                                </span>
                                                {label}
                                                <span className={`ml-1.5 ${isActive ? "text-[#a855f7]" : "text-indigo-400/50"}`}>
                                                    /&gt;
                                                </span>
                                            </span>
                                            {isActive && (
                                                <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] shadow-[0_0_7px_#22d3ee]" />
                                            )}
                                        </a>
                                    );
                                })}

                                {/* Mobile CTA */}
                                <a
                                    href="#contact"
                                    onClick={(e) => scrollToSection(e, "contact")}
                                    className="nav-cta-btn nav-font-mono mt-2 flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white bg-gradient-to-r from-[#4f46e5] via-[#7c3aed] to-[#0891b2]"
                                >
                                    Let's Talk <ArrowUpRight size={15} />
                                </a>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.nav>
            )}
        </AnimatePresence>
    );
};

export default Navbar;