
import React, { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

const Orb = () => {
  const id = useId().replace(/:/g, "");
  const reduceMotion = useReducedMotion();

  // --- Animation Helpers ---
  const orbit = (duration, delay = 0) => ({
    duration: reduceMotion ? 0 : duration, delay,
    repeat: reduceMotion ? 0 : Infinity, ease: "linear",
  });

  const pulse = (duration = 1.5, delay = 0) => ({
    duration: reduceMotion ? 0 : duration, delay,
    repeat: reduceMotion ? 0 : Infinity, repeatType: "reverse", ease: "easeInOut",
  });

  // --- Gear Animation: Fast Spin, Slowdown, Then Accelerate ---
  const gearSpin = { rotate: reduceMotion ? 0 : [0, 145, 155, 360] };

  const gearSpinTransition = {
    rotate: {
      duration: reduceMotion ? 0 : 1.7,
      repeat: reduceMotion ? 0 : Infinity,
      times: [0, 0.18, 0.4, 1],
      ease: ["easeOut", "easeInOut", "easeIn"],
    },
  };

  // --- Gear Generator ---
  const createGearPath = (cx = 107.5, cy = 107.5, teeth = 12, outerRadius = 82, rootRadius = 68) => {
    const points = [];
    const step = (Math.PI * 2) / teeth;
    const profile = [[-0.48, rootRadius], [-0.34, rootRadius], [-0.25, outerRadius], [0.25, outerRadius], [0.34, rootRadius], [0.48, rootRadius]];

    for (let i = 0; i < teeth; i++) {
      const baseAngle = i * step - Math.PI / 2;
      profile.forEach(([offset, radius]) => {
        const angle = baseAngle + offset * step;
        points.push(`${(cx + Math.cos(angle) * radius).toFixed(2)} ${(cy + Math.sin(angle) * radius).toFixed(2)}`);
      });
    }

    return `M ${points.join(" L ")} Z`;
  };

  const gearPath = createGearPath();

  // --- Layout Data & Circuit Paths ---
  const circuitPaths = [
    "M220 120 V75 H180 V52", "M300 120 V48", "M380 120 V75 H420 V52",
    "M220 480 V525 H180 V548", "M300 480 V552", "M380 480 V525 H420 V548",
    "M120 220 H75 V180 H52", "M120 300 H48", "M120 380 H75 V420 H52",
    "M480 220 H525 V180 H548", "M480 300 H552", "M480 380 H525 V420 H548",
  ];

  const nodes = [
    [180, 52], [300, 48], [420, 52], [180, 548], [300, 552], [420, 548],
    [52, 180], [48, 300], [52, 420], [548, 180], [552, 300], [548, 420],
  ];

  const particles = [
    { x: 202, y: 218, dx: 13, dy: -15 }, { x: 398, y: 218, dx: -13, dy: 15 },
    { x: 202, y: 382, dx: 13, dy: 15 }, { x: 398, y: 382, dx: -13, dy: -15 },
    { x: 300, y: 175, dx: 0, dy: 12 }, { x: 300, y: 425, dx: 0, dy: -12 },
  ];

  return (
    <div className="flex h-full w-full items-center justify-center bg-transparent p-2 sm:p-4">
      <style>{`
        @keyframes orb-scan {
          0% { transform: translateY(-65px); opacity: 0; }
          15%, 80% { opacity: 0.65; }
          100% { transform: translateY(65px); opacity: 0; }
        }

        .orb-scan-line { animation: orb-scan 2s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .orb-scan-line { animation: none !important; }
        }
      `}</style>

      {/* --- Main Orb: Pointer Enabled Everywhere --- */}
      <motion.div
        className="relative w-[280px] max-w-full cursor-pointer select-none sm:w-[390px] md:w-[450px]"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        whileHover={reduceMotion ? undefined : {
          scale: 1.045, rotate: 1.2,
          filter: "drop-shadow(0 0 18px rgba(56,189,248,0.25)) drop-shadow(0 0 24px rgba(139,92,246,0.22))",
        }}
        transition={{ type: "spring", stiffness: 170, damping: 15, mass: 0.8 }}
        style={{ aspectRatio: "1 / 1" }}
      >
        {/* --- Smaller Animated Metallic Gear --- */}
        <motion.div
          className="absolute -left-5 -top-5 z-20 w-[100px] cursor-pointer sm:-left-8 sm:-top-8 sm:w-[136px] md:-left-9 md:-top-9 md:w-[146px]"
          animate={gearSpin}
          transition={gearSpinTransition}
          style={{ transformOrigin: "50% 50%", filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.25))" }}
        >
          <motion.svg
            viewBox="0 0 215 215"
            className="h-full w-full overflow-visible"
            role="img"
            aria-label="Animated metallic gear"
            whileHover={reduceMotion ? undefined : {
              scale: 1.08, filter: "drop-shadow(0 0 10px rgba(56,189,248,0.35))",
            }}
            transition={{ type: "spring", stiffness: 190, damping: 13 }}
            style={{ transformOrigin: "50% 50%" }}
          >
            <defs>
              <linearGradient id={`${id}-gear-metal`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="22%" stopColor="#e2e8f0" />
                <stop offset="46%" stopColor="#8995a8" />
                <stop offset="62%" stopColor="#f8fafc" />
                <stop offset="82%" stopColor="#aab4c3" />
                <stop offset="100%" stopColor="#677386" />
              </linearGradient>

              <linearGradient id={`${id}-gear-side`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#515d70" />
              </linearGradient>

              <linearGradient id={`${id}-gear-inner`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#5b6678" />
                <stop offset="50%" stopColor="#202939" />
                <stop offset="100%" stopColor="#a5b4c7" />
              </linearGradient>

              <filter id={`${id}-gear-shadow`} x="-30%" y="-30%" width="160%" height="170%">
                <feGaussianBlur stdDeviation="2.5" />
              </filter>
            </defs>

            {/* Metallic Gear Body */}
            <path d={gearPath} transform="translate(0 4)" fill="#000814" opacity="0.24" filter={`url(#${id}-gear-shadow)`} />
            <path d={gearPath} fill={`url(#${id}-gear-metal)`} stroke="#f8fafc" strokeWidth="1.3" strokeLinejoin="round" />

            {/* Gear Rims */}
            <circle cx="107.5" cy="107.5" r="65" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeOpacity="0.75" />
            <circle cx="107.5" cy="107.5" r="60.5" fill="none" stroke="#475569" strokeWidth="1.2" strokeOpacity="0.8" />

            {/* Central Hub */}
            <circle cx="107.5" cy="107.5" r="42" fill={`url(#${id}-gear-side)`} stroke="#e2e8f0" strokeWidth="2" />
            <circle cx="107.5" cy="107.5" r="34" fill={`url(#${id}-gear-inner)`} stroke="#cbd5e1" strokeWidth="1.4" />

            {/* Machined Details */}
            {Array.from({ length: 12 }, (_, i) => (
              <g key={`gear-detail-${i}`} transform={`rotate(${i * 30} 107.5 107.5)`}>
                <path d="M107.5 43 V51" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.78" />
                <circle cx="107.5" cy="58" r="1.8" fill="#596578" opacity="0.9" />
              </g>
            ))}

            {/* Central Bearing */}
            <circle cx="107.5" cy="107.5" r="23" fill="#111827" stroke="#dbe4ee" strokeWidth="2" />
            <circle cx="107.5" cy="107.5" r="16" fill="#344154" stroke="#94a3b8" strokeWidth="1.5" />
            <circle cx="107.5" cy="107.5" r="8" fill="#0b1220" stroke="#e2e8f0" strokeWidth="1.3" />

            {/* Industrial Fasteners */}
            {[[107.5, 76], [139, 107.5], [107.5, 139], [76, 107.5]].map(([x, y], i) => (
              <g key={`gear-bolt-${i}`}>
                <circle cx={x} cy={y} r="3.2" fill="#e2e8f0" stroke="#566275" strokeWidth="1" />
                <path d={`M${x - 1.4} ${y} H${x + 1.4}`} stroke="#566275" strokeWidth="0.9" strokeLinecap="round" />
              </g>
            ))}
          </motion.svg>
        </motion.div>

        {/* --- Main Orb Container --- */}
        <div className="relative z-10 h-full w-full">
          {/* Ambient Inner Glow */}
          <motion.div
            className="pointer-events-none absolute inset-[10%] rounded-full"
            animate={reduceMotion ? undefined : { scale: [0.92, 1.08, 0.92], opacity: [0.35, 0.72, 0.35] }}
            transition={pulse(1.8)}
            style={{
              background: "radial-gradient(circle, rgba(124,58,237,0.28), rgba(56,189,248,0.12) 42%, transparent 72%)",
              filter: "blur(25px)",
            }}
          />

          <svg viewBox="0 0 600 600" className="relative z-10 h-full w-full overflow-visible" role="img" aria-label="Futuristic computer processor">
            <defs>
              <linearGradient id={`${id}-edge`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="48%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#e879f9" />
              </linearGradient>

              <radialGradient id={`${id}-core`}>
                <stop offset="0%" stopColor="#312e81" stopOpacity="0.5" />
                <stop offset="55%" stopColor="#0b1026" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#030712" />
              </radialGradient>

              <radialGradient id={`${id}-aura`}>
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4" />
                <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#030712" stopOpacity="0" />
              </radialGradient>

              <filter id={`${id}-glow`} x="-80%" y="-80%" width="260%" height="260%" colorInterpolationFilters="sRGB">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>

              <pattern id={`${id}-grid`} width="12" height="12" patternUnits="userSpaceOnUse">
                <path d="M12 0H0V12" fill="none" stroke="#a78bfa" strokeOpacity="0.16" strokeWidth="0.7" />
              </pattern>

              <clipPath id={`${id}-chip-clip`}>
                <rect x="226" y="226" width="148" height="148" rx="19" />
              </clipPath>
            </defs>

            {/* Core Background & Atmosphere */}
            <circle cx="300" cy="300" r="240" fill={`url(#${id}-aura)`} />
            <circle cx="300" cy="300" r="226" fill="none" stroke="#8b5cf6" strokeOpacity="0.14" strokeDasharray="2 11" />

            {/* Static Orbit Rings */}
            <circle cx="300" cy="300" r="205" fill="none" stroke={`url(#${id}-edge)`} strokeWidth="1.2" strokeOpacity="0.55" strokeDasharray="44 12 5 12" />
            <circle cx="300" cy="95" r="5" fill="#22d3ee" filter={`url(#${id}-glow)`} />
            <circle cx="505" cy="300" r="3.5" fill="#c084fc" filter={`url(#${id}-glow)`} />
            <ellipse cx="300" cy="300" rx="177" ry="80" transform="rotate(-35 300 300)" fill="none" stroke="#22d3ee" strokeWidth="1.2" strokeOpacity="0.6" strokeDasharray="6 12 40 12" />
            <circle cx="300" cy="123" r="4" fill="#c084fc" filter={`url(#${id}-glow)`} />

            {/* Motherboard Frame */}
            <rect x="132" y="132" width="336" height="336" rx="43" fill="#080719" fillOpacity="0.82" stroke="#8b5cf6" strokeOpacity="0.4" strokeWidth="1.5" />
            <rect x="148" y="148" width="304" height="304" rx="32" fill="none" stroke={`url(#${id}-edge)`} strokeWidth="1.6" strokeOpacity="0.65" />

            {/* Static Circuit Traces */}
            <g fill="none" stroke="#38bdf8" strokeOpacity="0.48" strokeWidth="1.5" strokeLinejoin="round">
              {circuitPaths.map((path, i) => <path key={`trace-${i}`} d={path} />)}
            </g>

            {/* Faster Animated Data Signals */}
            {circuitPaths.map((path, i) => (
              <motion.path
                key={`signal-${i}`} d={path} fill="none"
                stroke={i % 3 === 0 ? "#22d3ee" : "#c084fc"}
                strokeWidth="2.2" strokeLinecap="round" strokeDasharray="4 65"
                animate={reduceMotion ? undefined : { strokeDashoffset: [0, -69] }}
                transition={orbit(1.05 + (i % 4) * 0.18, i * 0.05)}
              />
            ))}

            {/* Circuit End Nodes */}
            {nodes.map(([x, y], i) => (
              <g key={`node-${i}`}>
                <circle cx={x} cy={y} r="5" fill="#080719" stroke={i % 2 ? "#a78bfa" : "#22d3ee"} strokeWidth="1.5" />
                <motion.circle
                  cx={x} cy={y} r="2.5" fill={i % 2 ? "#c084fc" : "#22d3ee"}
                  animate={reduceMotion ? undefined : { opacity: [0.3, 1, 0.3], r: [2, 3.5, 2] }}
                  transition={pulse(1.1 + (i % 3) * 0.2, i * 0.07)}
                />
              </g>
            ))}

            {/* Corner Mounts */}
            {[[169, 169], [431, 169], [169, 431], [431, 431]].map(([x, y], i) => (
              <g key={`mount-${i}`}>
                <rect x={x - 10} y={y - 10} width="20" height="20" rx="5" fill="#090a1b" stroke="#64748b" strokeOpacity="0.8" />
                <circle cx={x} cy={y} r="3" fill={i % 2 ? "#8b5cf6" : "#22d3ee"} />
              </g>
            ))}

            {/* Processor Socket */}
            <rect x="192" y="192" width="216" height="216" rx="30" fill="#050514" stroke="#8b5cf6" strokeOpacity="0.36" strokeWidth="2" />
            <rect x="204" y="204" width="192" height="192" rx="24" fill="none" stroke={`url(#${id}-edge)`} strokeOpacity="0.7" strokeWidth="1.4" />
            <circle cx="300" cy="300" r="98" fill="none" stroke="#a78bfa" strokeOpacity="0.25" strokeDasharray="3 8" />

            {/* Central Core */}
            <motion.g
              whileHover={reduceMotion ? undefined : { scale: 1.025, filter: "drop-shadow(0 0 10px rgba(56,189,248,0.32))" }}
              transition={{ type: "spring", stiffness: 180, damping: 16 }}
              style={{ transformOrigin: "300px 300px" }}
            >
              <rect x="226" y="226" width="148" height="148" rx="19" fill={`url(#${id}-core)`} stroke={`url(#${id}-edge)`} strokeWidth="2.2" filter={`url(#${id}-glow)`} />

              <g clipPath={`url(#${id}-chip-clip)`}>
                <rect x="226" y="226" width="148" height="148" fill={`url(#${id}-grid)`} />
                <circle cx="300" cy="300" r="57" fill="none" stroke="#22d3ee" strokeOpacity="0.3" strokeWidth="1" />

                <motion.circle
                  cx="300" cy="300" r="48" fill="none" stroke="#8b5cf6" strokeWidth="1.3" strokeDasharray="4 7"
                  animate={reduceMotion ? undefined : { strokeDashoffset: [0, -22] }}
                  transition={orbit(4.5)}
                />

                {!reduceMotion && <rect className="orb-scan-line" x="230" y="245" width="140" height="2" fill="#22d3ee" opacity="0.7" filter={`url(#${id}-glow)`} />}
              </g>

              {/* Inner Badge — OK */}
              <rect x="260" y="260" width="80" height="80" rx="12" fill="#08091b" stroke="#c4b5fd" strokeOpacity="0.9" strokeWidth="1.5" />
              <rect x="270" y="270" width="60" height="60" rx="8" fill="#0e1230" stroke="#22d3ee" strokeOpacity="0.8" strokeWidth="1" />

              <text
                x="300" y="305" textAnchor="middle" dominantBaseline="middle"
                fontSize="23" fontWeight="900" letterSpacing="1"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                fill="#f5f3ff"
                style={{ filter: "drop-shadow(0 0 8px rgba(56,189,248,0.9))" }}
              >
                OK
              </text>

              {/* Processor Pins */}
              <g stroke="#a78bfa" strokeOpacity="0.9" strokeWidth="2" strokeLinecap="round">
                {[276, 292, 308, 324].map((x) => (
                  <React.Fragment key={`pin-${x}`}>
                    <path d={`M${x} 252 V260`} /><path d={`M${x} 340 V348`} />
                    <path d={`M252 ${x} H260`} /><path d={`M340 ${x} H348`} />
                  </React.Fragment>
                ))}
              </g>
            </motion.g>

            {/* Faster Floating Energy Particles */}
            {particles.map((p, i) => (
              <motion.circle
                key={`particle-${i}`} cx={p.x} cy={p.y} r="3"
                fill={i % 2 ? "#22d3ee" : "#c084fc"} filter={`url(#${id}-glow)`}
                animate={reduceMotion ? undefined : {
                  cx: [p.x, p.x + p.dx, p.x],
                  cy: [p.y, p.y + p.dy, p.y],
                  opacity: [0.35, 1, 0.35],
                }}
                transition={pulse(1.4 + i * 0.1, i * 0.07)}
              />
            ))}

            {/* Technical Labels */}
            <g fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" fontSize="9" letterSpacing="2" fill="#c4b5fd" fillOpacity="0.85">
              <text x="300" y="108" textAnchor="middle">QUANTUM CORE</text>
              <text x="300" y="502" textAnchor="middle">SYSTEM ONLINE</text>
            </g>

            {/* Online Indicator */}
            <circle cx="282" cy="498" r="2.5" fill="#22d3ee" />
            <motion.circle
              cx="282" cy="498" r="5" fill="none" stroke="#22d3ee" strokeWidth="1"
              animate={reduceMotion ? undefined : { r: [4, 9, 4], opacity: [0.8, 0, 0.8] }}
              transition={pulse(1.1)}
            />
          </svg>
        </div>
      </motion.div>
    </div>
  );
};

export default Orb;
