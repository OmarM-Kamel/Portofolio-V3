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
        title: "Premium Web Link",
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

const allTech = [
    { name: "HTML5", icon: "html.svg", level: "Expert", percent: 95, color: "from-orange-500 to-red-500", dotColor: "bg-red-500", dotHex: "#ff5722" },
    { name: "CSS3", icon: "css.svg", level: "Expert", percent: 90, color: "from-blue-500 to-cyan-400", dotColor: "bg-blue-400", dotHex: "#00d8ff" },
    { name: "JavaScript", icon: "javascript.svg", level: "Expert", percent: 85, color: "from-yellow-400 to-amber-500", dotColor: "bg-yellow-400", dotHex: "#f7df1e" },
    { name: "Tailwind CSS", icon: "tailwind.svg", level: "Advanced", percent: 90, color: "from-cyan-400 to-blue-500", dotColor: "bg-cyan-400", dotHex: "#38bdf8" },
    { name: "Bootstrap", icon: "bootstrap.svg", level: "Advanced", percent: 85, color: "from-purple-500 to-indigo-500", dotColor: "bg-purple-400", dotHex: "#9333ea" },
    { name: "Python", icon: "python.png", level: "Expert", percent: 92, color: "from-blue-400 to-yellow-400", dotColor: "bg-blue-400", dotHex: "#3b82f6" },
    { name: "React", icon: "reactjs.svg", level: "Expert", percent: 90, color: "from-cyan-400 to-blue-600", dotColor: "bg-cyan-400", dotHex: "#61dafb" },
    { name: "Firebase", icon: "firebase.svg", level: "Advanced", percent: 80, color: "from-amber-400 to-orange-600", dotColor: "bg-orange-400", dotHex: "#ffca28" },
    { name: "Node.js", icon: "nodejs.svg", level: "Advanced", percent: 85, color: "from-green-400 to-emerald-600", dotColor: "bg-green-400", dotHex: "#22c55e" },
    { name: "Material UI", icon: "MUI.svg", level: "Pro", percent: 88, color: "from-blue-500 to-purple-600", dotColor: "bg-purple-400", dotHex: "#0081cb" },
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
                <div className="text-center pb-10" data-aos="fade-up" data-aos-duration="1000">
                    <h2 className="inline-block text-3xl md:text-5xl font-bold text-center mx-auto text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
                        <span style={{
                            color: '#6366f1',
                            backgroundImage: 'linear-gradient(45deg, #6366f1 10%, #a855f7 93%)',
                            WebkitBackgroundClip: 'text',
                            backgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>
                            Portfolio Showcase
                        </span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base mt-2">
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
                                className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 w-full max-w-5xl mx-auto"
                            >
                                {allTech.map((tech, i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={{ y: -4, scale: 1.01 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                        className="relative group bg-gradient-to-br from-[#18113c]/80 via-[#0e0a24]/90 to-[#140d34]/80 hover:from-[#20154e]/90 hover:to-[#170e3a]/90 border border-purple-500/30 hover:border-purple-400/70 rounded-2xl p-4 sm:p-5 backdrop-blur-2xl transition-all duration-300 shadow-[0_8px_32px_0_rgba(18,10,44,0.6),inset_0_1px_2px_0_rgba(168,85,247,0.3)] hover:shadow-[0_10px_35px_0_rgba(168,85,247,0.35)] overflow-hidden"
                                    >
                                        <div className="absolute top-0 left-6 w-16 h-[2px] bg-gradient-to-r from-transparent via-white/80 to-transparent blur-[0.5px] pointer-events-none"></div>
                                        <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-purple-400/25 via-purple-600/10 to-transparent rounded-tl-2xl pointer-events-none"></div>
                                        <div className="absolute -top-6 -left-6 w-24 h-24 bg-purple-500/30 rounded-full blur-xl pointer-events-none"></div>

                                        <div className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-white/[0.06] to-transparent pointer-events-none rounded-t-2xl"></div>

                                        <div className="relative z-10 flex items-center gap-4 sm:gap-5">
                                            <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 flex items-center justify-center overflow-visible">
                                                
                                                <div 
                                                    className="absolute -inset-4 opacity-20 group-hover:opacity-70 transition-opacity duration-500 pointer-events-none"
                                                    style={{
                                                        backgroundImage: `radial-gradient(circle, ${tech.dotHex} 1.5px, transparent 1.5px)`,
                                                        backgroundSize: '9px 9px',
                                                        maskImage: 'radial-gradient(circle at center, black 40%, transparent 75%)',
                                                        WebkitMaskImage: 'radial-gradient(circle at center, black 40%, transparent 75%)'
                                                    }}
                                                />

                                                <div 
                                                    className="absolute w-12 h-12 rounded-full blur-xl opacity-10 group-hover:opacity-45 transition-opacity duration-500 pointer-events-none"
                                                    style={{ backgroundColor: tech.dotHex }}
                                                />

                                                <div className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center p-1.5 group-hover:scale-110 transition-transform duration-300">
                                                    <img src={tech.icon} alt={tech.name} className="w-full h-full object-contain filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]" />
                                                </div>
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center justify-between mb-1">
                                                    <h3 className="text-base sm:text-lg font-bold text-white tracking-wide truncate group-hover:text-purple-200 transition-colors">
                                                        {tech.name}
                                                    </h3>
                                                    <span className="text-[10px] sm:text-xs font-medium px-2.5 py-0.5 rounded-full bg-purple-900/60 border border-purple-400/30 text-purple-200 shadow-sm shrink-0">
                                                        {tech.level}
                                                    </span>
                                                </div>

                                                <div className="flex items-center gap-1.5 mb-2">
                                                    <span className={`w-2 h-2 rounded-full ${tech.dotColor} shadow-[0_0_8px_rgba(255,255,255,0.6)]`}></span>
                                                    <span className="text-xs text-slate-300 font-medium">
                                                        {tech.level} Level
                                                    </span>
                                                </div>

                                                <div className="flex items-center gap-3">
                                                    <div className="flex-1 h-2 rounded-full bg-black/40 border border-white/5 overflow-hidden p-0.5 relative">
                                                        <motion.div 
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${tech.percent}%` }}
                                                            transition={{ duration: 1, delay: 0.1 * i }}
                                                            className={`h-full rounded-full bg-gradient-to-r ${tech.color} relative shadow-[0_0_10px_rgba(168,85,247,0.5)]`}
                                                        >
                                                            <div className="absolute right-0 top-0 bottom-0 w-2 bg-white rounded-full shadow-[0_0_8px_#fff]"></div>
                                                        </motion.div>
                                                    </div>
                                                    <span className="text-xs font-bold text-slate-200 shrink-0">
                                                        {tech.percent}%
                                                    </span>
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