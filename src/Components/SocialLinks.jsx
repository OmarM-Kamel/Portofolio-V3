import React from 'react';
import { motion } from 'framer-motion';

const GithubIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.28 1.15-.28 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
);

const LinkedinIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);

const InstagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
);

const SocialLinks = () => {
    const socials = [
        {
            Icon: GithubIcon,
            url: "https://github.com/OmarM-Kamel",
            label: "GitHub",
            gradient: "from-purple-600/30 via-violet-500/15 to-fuchsia-500/25",
            glow: "hover:shadow-[0_0_40px_rgba(168,85,247,0.65)]",
            iconColor: "text-purple-300 group-hover:text-purple-100",
            iconGlow: "group-hover:drop-shadow-[0_0_12px_rgba(168,85,247,0.9)]",
        },
        {
            Icon: LinkedinIcon,
            url: "https://www.linkedin.com/in/omar-m-kamel-ab182035a/",
            label: "LinkedIn",
            gradient: "from-blue-600/30 via-cyan-500/15 to-indigo-500/25",
            glow: "hover:shadow-[0_0_40px_rgba(37,99,235,0.65)]",
            iconColor: "text-cyan-300 group-hover:text-cyan-100",
            iconGlow: "group-hover:drop-shadow-[0_0_12px_rgba(34,211,238,0.9)]",
        },
        {
            Icon: InstagramIcon,
            url: "https://www.instagram.com/omarkamel757/",
            label: "Instagram",
            gradient: "from-pink-600/30 via-fuchsia-500/20 to-orange-500/25",
            glow: "hover:shadow-[0_0_40px_rgba(236,72,153,0.65)]",
            iconColor: "text-pink-300 group-hover:text-pink-100",
            iconGlow: "group-hover:drop-shadow-[0_0_12px_rgba(236,72,153,0.9)]",
        },
    ];

    return (
        <div className="flex items-center gap-4 py-1">
            {socials.map(({ Icon, url, label, gradient, glow, iconColor, iconGlow }, index) => (
                <motion.a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: index * 0.12, ease: "easeOut" }}
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className={`group relative flex items-center justify-center w-[52px] h-[52px] rounded-2xl overflow-hidden bg-[#090b20]/85 bg-gradient-to-br ${gradient} backdrop-blur-2xl backdrop-saturate-150 border border-white/[0.14] shadow-[0_10px_35px_rgba(0,0,0,0.5)] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] hover:border-white/30 ${glow} transition-all duration-300`}
                >
                    {/* Dark Glass Base */}
                    <div className="absolute inset-0 rounded-2xl bg-[#080a1c]/45 backdrop-blur-xl pointer-events-none" />

                    {/* Color Glow */}
                    <div className="absolute -inset-4 rounded-full bg-purple-600/20 blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Inner Neon Gradient */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.05] via-transparent to-white/[0.02] pointer-events-none" />

                    {/* Inner Border */}
                    <div className="absolute inset-[1px] rounded-[15px] border border-white/[0.07] pointer-events-none" />

                    {/* Top Light */}
                    <div className="absolute top-0 left-3 right-3 h-[1px] bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-80" />

                    {/* Icon Glow */}
                    <div className="absolute w-8 h-8 rounded-full bg-purple-500/20 blur-xl opacity-70 group-hover:opacity-100 transition-all duration-500" />

                    {/* Icon */}
                    <div className={`relative z-20 ${iconColor} transition-all duration-300 drop-shadow-[0_0_5px_rgba(255,255,255,0.2)] ${iconGlow}`}>
                        <Icon />
                    </div>

                    {/* Bottom Neon Line */}
                    <div className="absolute bottom-0 left-3 right-3 h-[1px] bg-gradient-to-r from-transparent via-purple-400/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Hover Shine */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.10] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </motion.a>
            ))}
        </div>
    );
};

export default SocialLinks;