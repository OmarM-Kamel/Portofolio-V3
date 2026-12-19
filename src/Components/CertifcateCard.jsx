import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";

import {
  Award,
  Maximize2,
  X,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const CertificateCard = ({ cert }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const cardRef = useRef(null);

  // =========================
  // Mouse Position
  // =========================
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // =========================
  // Smooth 3D Rotation
  // =========================
  const rotateX = useSpring(0, {
    stiffness: 180,
    damping: 18,
    mass: 0.5,
  });

  const rotateY = useSpring(0, {
    stiffness: 180,
    damping: 18,
    mass: 0.5,
  });

  // =========================
  // Premium Mouse Glow
  // =========================
  const glowX = useSpring(mouseX, {
    stiffness: 140,
    damping: 18,
  });

  const glowY = useSpring(mouseY, {
    stiffness: 140,
    damping: 18,
  });

  // =========================
  // Mouse Move - 3D Tilt
  // =========================
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xPercent = x / rect.width;
    const yPercent = y / rect.height;

    // Smooth 3D Tilt
    rotateX.set((yPercent - 0.5) * -8);
    rotateY.set((xPercent - 0.5) * 8);

    // Glow follows mouse
    mouseX.set(x);
    mouseY.set(y);
  };

  // =========================
  // Reset Tilt
  // =========================
  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  // =========================
  // Modal Controls
  // =========================
  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

  return (
    <>
      {/* =========================================
          3D PERSPECTIVE WRAPPER
      ========================================== */}
      <div
        className="w-full"
        style={{
          perspective: "1000px",
        }}
      >
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={() => setIsModalOpen(true)}
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          whileTap={{
            scale: 0.98,
          }}
          className="group relative h-[100px] w-full cursor-pointer"
        >
          {/* =====================================
              SOFT NAVY / INDIGO OUTER BORDER
          ====================================== */}
          <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-br from-indigo-400/[0.18] via-violet-500/[0.10] to-blue-400/[0.16] opacity-70 blur-[1px] transition-all duration-500 group-hover:opacity-100 group-hover:blur-[3px]" />

          {/* =====================================
              MAIN DEEP NAVY GLASS CARD
          ====================================== */}
          <div className="relative h-full overflow-hidden rounded-xl border border-slate-400/[0.10] bg-[#0d1024]/80 shadow-[0_18px_55px_rgba(0,0,0,0.38)] backdrop-blur-2xl">
            
            {/* =====================================
                LARGE PREMIUM PURPLE MOUSE GLOW
            ====================================== */}
            <motion.div
              className="pointer-events-none absolute h-[260px] w-[260px] rounded-full opacity-0 blur-[48px] transition-opacity duration-300 group-hover:opacity-100"
              style={{
                left: glowX,
                top: glowY,
                x: "-50%",
                y: "-50%",
                background:
                  "radial-gradient(circle, rgba(167,139,250,0.42) 0%, rgba(124,58,237,0.24) 35%, rgba(79,70,229,0.10) 58%, transparent 75%)",
              }}
            />

            {/* =====================================
                INNER PURPLE GLOW
            ====================================== */}
            <motion.div
              className="pointer-events-none absolute h-[120px] w-[120px] rounded-full opacity-0 blur-[22px] transition-opacity duration-300 group-hover:opacity-100"
              style={{
                left: glowX,
                top: glowY,
                x: "-50%",
                y: "-50%",
                background:
                  "radial-gradient(circle, rgba(221,214,254,0.20), rgba(139,92,246,0.16) 48%, transparent 75%)",
              }}
            />

            {/* =====================================
                BLUE AMBIENT GLOW
            ====================================== */}
            <div className="pointer-events-none absolute -left-16 -top-16 h-36 w-36 rounded-full bg-blue-600/[0.10] blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:bg-blue-500/[0.16]" />

            {/* =====================================
                PURPLE AMBIENT GLOW
            ====================================== */}
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-36 w-36 rounded-full bg-violet-600/[0.08] blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:bg-violet-500/[0.14]" />

            {/* =====================================
                DARK GLASS REFLECTION
            ====================================== */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-200/[0.05] via-slate-200/[0.015] to-transparent" />

            {/* =====================================
                MOVING LIGHT REFLECTION
            ====================================== */}
            <motion.div
              className="pointer-events-none absolute h-[170px] w-[170px] rounded-full opacity-0 blur-[55px] transition-opacity duration-500 group-hover:opacity-100"
              style={{
                left: glowX,
                top: glowY,
                x: "-50%",
                y: "-50%",
                background:
                  "radial-gradient(circle, rgba(196,181,253,0.12), rgba(99,102,241,0.06) 45%, transparent 70%)",
              }}
            />

            {/* =====================================
                PREMIUM LIGHT SWEEP
            ====================================== */}
            <div className="pointer-events-none absolute -left-[100%] top-0 h-full w-[55%] -skew-x-12 bg-gradient-to-r from-transparent via-indigo-200/[0.08] to-transparent transition-all duration-[1100ms] ease-out group-hover:left-[150%]" />

            {/* =====================================
                CARD CONTENT
            ====================================== */}
            <div
              className="relative z-10 flex h-full items-center justify-between gap-4 px-5 py-4"
              style={{
                transform: "translateZ(30px)",
              }}
            >
              {/* LEFT SIDE */}
              <div className="flex min-w-0 items-center gap-4">
                
                {/* ICON */}
                <div
                  className="relative shrink-0"
                  style={{
                    transform: "translateZ(45px)",
                  }}
                >
                  {/* Icon Glow */}
                  <div className="absolute inset-0 scale-125 rounded-xl bg-violet-500/[0.14] blur-xl transition-all duration-500 group-hover:scale-150 group-hover:bg-violet-500/[0.25]" />

                  {/* Icon Glass */}
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-300/[0.14] bg-indigo-400/[0.06] text-indigo-200/85 shadow-lg backdrop-blur-xl transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6 group-hover:border-violet-300/[0.24] group-hover:bg-violet-400/[0.10] group-hover:text-violet-100">
                    <Award size={20} strokeWidth={1.7} />
                  </div>
                </div>

                {/* TEXT */}
                <div
                  className="min-w-0"
                  style={{
                    transform: "translateZ(35px)",
                  }}
                >
                  {/* Label */}
                  <div className="mb-1 flex items-center gap-2">
                    <span className="text-[8px] font-black uppercase tracking-[0.22em] text-indigo-200/60">
                      Achievement
                    </span>

                    <Sparkles
                      size={10}
                      className="text-violet-300/45"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="truncate text-[15px] font-bold text-slate-100/90 transition-colors duration-300 group-hover:text-violet-100">
                    {cert.title}
                  </h3>

                  {/* Issuer */}
                  {cert.issuer && (
                    <p className="mt-1 truncate text-[11px] text-slate-300/45 transition-colors duration-300 group-hover:text-indigo-100/65">
                      {cert.issuer}
                    </p>
                  )}
                </div>
              </div>

              {/* RIGHT SIDE */}
              <div
                className="flex shrink-0 items-center gap-2"
                style={{
                  transform: "translateZ(45px)",
                }}
              >
                {/* CERTIFIED BADGE */}
                <div className="hidden items-center gap-1.5 rounded-lg border border-indigo-300/[0.10] bg-indigo-400/[0.05] px-2.5 py-1.5 text-[8px] font-bold uppercase tracking-[0.14em] text-indigo-200/60 backdrop-blur-xl transition-all duration-300 group-hover:border-violet-300/[0.22] group-hover:bg-violet-400/[0.08] group-hover:text-violet-100/85 sm:flex">
                  <ShieldCheck size={10} strokeWidth={1.8} />
                  Certified
                </div>

                {/* OPEN BUTTON */}
                <motion.button
                  whileHover={{
                    scale: 1.12,
                    rotate: 8,
                  }}
                  whileTap={{
                    scale: 0.9,
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsModalOpen(true);
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-300/[0.12] bg-indigo-400/[0.05] text-indigo-200/70 shadow-lg backdrop-blur-xl transition-all duration-300 hover:border-violet-300/[0.28] hover:bg-violet-400/[0.12] hover:text-violet-100"
                  aria-label="Open certificate"
                >
                  <Maximize2 size={16} />
                </motion.button>
              </div>
            </div>

            {/* =====================================
                BOTTOM PREMIUM LIGHT
            ====================================== */}
            <div className="pointer-events-none absolute bottom-0 left-[8%] h-px w-[84%] bg-gradient-to-r from-transparent via-indigo-300/[0.22] to-transparent opacity-0 transition-all duration-500 group-hover:opacity-100" />

            {/* BOTTOM DEPTH */}
            <div className="pointer-events-none absolute bottom-0 left-0 h-10 w-full bg-gradient-to-t from-black/[0.18] to-transparent" />
          </div>
        </motion.div>
      </div>

      {/* =========================================
          PREMIUM CERTIFICATE MODAL
      ========================================== */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#050716]/95 p-4 backdrop-blur-2xl"
          >
            {/* BLUE BACKGROUND GLOW */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="pointer-events-none absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full bg-blue-600/[0.14] blur-[130px]"
            />

            {/* PURPLE BACKGROUND GLOW */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="pointer-events-none absolute -right-32 bottom-1/4 h-[420px] w-[420px] rounded-full bg-violet-600/[0.14] blur-[130px]"
            />

            {/* CLOSE BUTTON */}
            <motion.button
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              whileHover={{
                scale: 1.1,
                rotate: 90,
              }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute right-5 top-5 z-50 flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-300/[0.12] bg-indigo-500/[0.07] text-indigo-100/80 backdrop-blur-xl transition-all duration-300 hover:border-violet-300/[0.28] hover:bg-violet-500/[0.14] sm:right-8 sm:top-8"
              aria-label="Close certificate"
            >
              <X size={21} />
            </motion.button>

            {/* CERTIFICATE CONTAINER */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.82,
                y: 40,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.92,
                y: 20,
              }}
              transition={{
                type: "spring",
                stiffness: 180,
                damping: 20,
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-[96vw]"
            >
              {/* CERTIFICATE AURA */}
              <div className="pointer-events-none absolute inset-10 rounded-3xl bg-gradient-to-r from-blue-500/[0.14] via-indigo-500/[0.08] to-violet-500/[0.16] blur-[80px]" />

              {/* GLASS FRAME */}
              <div className="relative overflow-hidden rounded-xl border border-indigo-300/[0.12] bg-[#0d1024]/60 p-1.5 shadow-[0_35px_120px_rgba(0,0,0,0.80)] backdrop-blur-xl">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="max-h-[80vh] max-w-[92vw] rounded-lg object-contain"
                />
              </div>

              {/* CERTIFICATE INFO */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.25,
                }}
                className="mt-5 flex justify-center"
              >
                <div className="rounded-xl border border-indigo-300/[0.10] bg-[#0d1024]/70 px-5 py-3 text-center shadow-xl backdrop-blur-xl">
                  <div className="flex items-center justify-center gap-2">
                    <ShieldCheck
                      size={15}
                      className="text-violet-300/80"
                    />

                    <p className="text-sm font-semibold text-slate-100/90">
                      {cert.title}
                    </p>
                  </div>

                  {cert.issuer && (
                    <p className="mt-1 text-xs text-indigo-100/45">
                      Issued by {cert.issuer}
                    </p>
                  )}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CertificateCard;