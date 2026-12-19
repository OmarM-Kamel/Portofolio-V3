import React, { useEffect, useRef, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const INITIAL_POSTS = [
  {
    id: "teaser-2027",
    tag: "Coming in 2027",
    date: "Dec 19, 2026",
    time: "9:15 PM",
    nodeRing: "bg-pink-300/18 text-pink-100",
    badgeStyle: "bg-pink-400/15 text-pink-200",
    title: "Big things are coming in 2027 ✨",
    content: [
      "Get ready for some really exciting stuff dropping in 2027 🚀🔥",
      "A new year, fresh energy, and new projects quietly taking shape behind the scenes. Stay tuned — the best is yet to come! 👀⚡",
    ],
    highlights: [],
    footerNote: "",
  },
  {
    id: "novels-2027",
    tag: "First 2027 Milestones",
    date: "Dec 19, 2026",
    time: "9:57 PM",
    nodeRing: "bg-sky-300/18 text-sky-100",
    badgeStyle: "bg-sky-300/15 text-sky-200",
    title: "Kicking off 2027 with new releases — two novels in the works 📚🔥",
    content: [
      "These are my first milestones to kick off 2027 with brand-new creative projects currently in progress ✨",
    ],
    highlights: [
      {
        name: "The City That Never Was",
        badge: "Co-authored",
        aos: "fade-right",
        cardTint: "bg-[#221730]/72 hover:bg-[#291b39]/80",
        badgeClass: "bg-pink-400/18 text-pink-200",
        topGlow: "via-pink-300/45",
        barColor: "bg-pink-300/75",
        barMid: "bg-purple-300/40",
        dotColor: "bg-pink-300 shadow-[0_0_8px_rgba(249,168,212,0.75)]",
        meta: "Written with my friend and fellow writer, Omar Mamdouh Abdelmohsen 🤝✍️",
        summary:
          "A 1922 historical mystery about an engineer sent to rebuild an abandoned town called Varindor — a place wiped from official maps, hiding secrets far deeper than crumbling stone. 🏚️🕯️",
        stage: "In Progress",
      },
      {
        name: "Project Humanity: The Lost Timeline",
        badge: "Solo Novel",
        aos: "fade-left",
        cardTint: "bg-[#16192d]/72 hover:bg-[#1b2038]/80",
        badgeClass: "bg-sky-300/18 text-sky-200",
        topGlow: "via-sky-200/45",
        barColor: "bg-sky-300/75",
        barMid: "bg-indigo-300/40",
        dotColor: "bg-sky-300 shadow-[0_0_8px_rgba(125,211,252,0.75)]",
        meta: "Written solo by me ✍️🚀",
        summary:
          "A sci-fi thriller set in 2500 inside a seemingly flawless world run by an AI system, where a physicist uncovers erased records and a hidden timeline that shatters everything he thought was real. 🤖⏳",
        stage: "In Progress",
      },
    ],
    footerNote:
      "Both novels are still in progress and not finished yet — stay tuned for when they're ready to read! ⏳📖",
  },
];

function VerifiedIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0 text-sky-300/90"
      fill="currentColor"
      aria-label="Verified"
    >
      <path d="M12 2l2.4 2.1 3.1-.3 1.1 3 2.8 1.5-.7 3.1 1.3 2.9-2.5 2-.4 3.2-3.2.4-2 2.5-2.9-1.3-3.1.7-1.5-2.8-3-1.1.3-3.1L2 12l2.1-2.4-.3-3.1 3-1.1 1.5-2.8 3.1.7L14.3 2 12 2zm-1.1 13.6l5-5-1.4-1.4-3.6 3.6-1.7-1.7-1.4 1.4 3.1 3.1z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 shrink-0 text-purple-200/70"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function FrostedGlassCard({ children, className = "" }) {
  const cardRef = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 0, active: false });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      className={`group relative overflow-hidden rounded-3xl bg-[#161224]/68 shadow-[0_24px_64px_-22px_rgba(9,5,18,0.82),inset_0_1px_0_rgba(244,225,255,0.16)] backdrop-blur-3xl backdrop-saturate-150 transition-all duration-500 hover:bg-[#1b152c]/74 hover:shadow-[0_30px_76px_-22px_rgba(16,8,32,0.88),inset_0_1px_0_rgba(244,225,255,0.24)] ${className}`}
    >
      {/* Subtle top glass sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-pink-200/35 to-transparent"
      />
      {/* Interactive cursor spotlight */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(460px circle at ${spot.x}% ${spot.y}%, rgba(216,180,254,0.11), transparent 65%)`,
          opacity: spot.active ? 1 : 0,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />
      {children}
    </div>
  );
}

/**
 * SocialSection — Borderless frosted deep-purple glass timeline
 * with soft pink & subtle sky accents and repeating AOS flying animations.
 */
export default function SocialSection({
  authorName = "Omar Mahmoud Kamel",
  authorHandle = "@OmarKamel",
  authorAvatar = "",
  posts = INITIAL_POSTS,
}) {
  const timelineRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    AOS.init({
      duration: 1200,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      once: false,
      mirror: true,
      offset: 50,
    });
    AOS.refresh();

    const handleScroll = () => {
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const start = window.innerHeight * 0.8;
      const raw = (start - rect.top) / (rect.height || 1);
      setScrollProgress(Math.min(1, Math.max(0, raw)));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section
      dir="ltr"
      aria-labelledby="social-section-heading"
      className="social-aos-scope w-full overflow-x-clip bg-transparent px-4 py-16 sm:px-6 lg:px-8"
      id="news"
    >
      {/* Enhanced flying AOS motion + smooth focus-in blur */}
      <style>{`
        .social-aos-scope [data-aos] {
          transition-property: transform, opacity, filter !important;
          transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1) !important;
        }
        .social-aos-scope [data-aos="fade-up"] {
          transform: translate3d(0, 72px, 0);
          filter: blur(7px);
        }
        .social-aos-scope [data-aos="fade-down"] {
          transform: translate3d(0, -64px, 0);
          filter: blur(7px);
        }
        .social-aos-scope [data-aos="fade-right"] {
          transform: translate3d(-85px, 0, 0);
          filter: blur(7px);
        }
        .social-aos-scope [data-aos="fade-left"] {
          transform: translate3d(85px, 0, 0);
          filter: blur(7px);
        }
        .social-aos-scope [data-aos="zoom-in"] {
          transform: scale(0.72);
          filter: blur(6px);
        }
        .social-aos-scope [data-aos="zoom-in-up"] {
          transform: translate3d(0, 68px, 0) scale(0.9);
          filter: blur(8px);
        }
        .social-aos-scope [data-aos].aos-animate {
          transform: translate3d(0, 0, 0) scale(1);
          filter: blur(0px);
        }

        @keyframes frosted-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        .frosted-float {
          animation: frosted-float 5.2s ease-in-out infinite;
        }
        .frosted-float-alt {
          animation: frosted-float 6s ease-in-out infinite;
          animation-delay: 1.2s;
        }
        @media (prefers-reduced-motion: reduce) {
          .frosted-float,
          .frosted-float-alt {
            animation: none !important;
          }
          .social-aos-scope [data-aos] {
            filter: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-5xl">
        {/* Open Social Header */}
        <header className="mb-12 flex flex-col gap-5 pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-4">
            <div
              data-aos="zoom-in"
              data-aos-duration="1150"
              className="frosted-float relative rounded-full bg-gradient-to-br from-purple-700/50 via-pink-400/35 to-sky-400/35 p-[2px] shadow-[0_12px_30px_-8px_rgba(9,5,18,0.75)] backdrop-blur-2xl"
            >
              {authorAvatar ? (
                <img
                  src={authorAvatar}
                  alt={authorName}
                  className="h-14 w-14 rounded-full object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1a142b] text-xl font-bold text-pink-100"
                >
                  {authorName.slice(0, 1)}
                </div>
              )}
              <span
                data-aos="zoom-in"
                data-aos-delay="220"
                data-aos-duration="950"
                aria-hidden="true"
                className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#161224] bg-sky-300 shadow-[0_0_8px_rgba(125,211,252,0.8)]"
              />
            </div>

            <div>
              <div
                data-aos="fade-right"
                data-aos-delay="120"
                data-aos-duration="1150"
                className="flex items-center gap-2"
              >
                <h2
                  id="social-section-heading"
                  className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
                >
                  {authorName}
                </h2>
                <VerifiedIcon />
              </div>
              <p
                data-aos="fade-right"
                data-aos-delay="240"
                data-aos-duration="1200"
                className="mt-1 flex flex-wrap items-center gap-2 text-sm text-purple-200/65"
              >
                <span>{authorHandle}</span>
                <span className="h-1 w-1 rounded-full bg-pink-300/70" />
                <span className="font-medium text-sky-200/80">
                  Journal &amp; 2027 Announcements
                </span>
              </p>
            </div>
          </div>

          <div
            data-aos="fade-left"
            data-aos-delay="200"
            data-aos-duration="1200"
            className="inline-flex w-fit items-center gap-2.5 rounded-full bg-[#161224]/70 px-4 py-1.5 text-xs font-semibold tracking-wide text-purple-100 shadow-[0_10px_24px_-12px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(244,225,255,0.16)] backdrop-blur-2xl"
          >
            <span className="h-2 w-2 rounded-full bg-pink-300 shadow-[0_0_8px_rgba(249,168,212,0.75)]" />
            <span>Live Feed · {posts.length} Posts</span>
          </div>
        </header>

        {/* Scroll-Synced Timeline Feed */}
        <div ref={timelineRef} className="relative flex flex-col gap-10">
          {/* Base rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-[19px] top-4 hidden w-[2px] rounded-full bg-purple-300/12 sm:block"
          />
          {/* Scroll-filled purple -> pink -> sky rail */}
          <div
            aria-hidden="true"
            style={{
              transform: `scaleY(${scrollProgress})`,
              transformOrigin: "top center",
            }}
            className="pointer-events-none absolute bottom-6 left-[19px] top-4 hidden w-[2px] rounded-full bg-gradient-to-b from-purple-500/80 via-pink-300/75 to-sky-300/75 shadow-[0_0_10px_rgba(244,114,182,0.4)] transition-transform duration-200 ease-out sm:block"
          />

          {posts.map((post, index) => (
            <article key={post.id} className="relative flex gap-0 sm:gap-7">
              {/* Floating Timeline Node */}
              <div
                data-aos="zoom-in"
                data-aos-delay={80 + index * 100}
                data-aos-duration="1100"
                className="relative hidden flex-col items-center pt-5 sm:flex"
              >
                <div
                  className={`${
                    index % 2 === 0 ? "frosted-float" : "frosted-float-alt"
                  } relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold shadow-[0_12px_28px_-8px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-2xl ${post.nodeRing}`}
                >
                  {String(index + 1).padStart(2, "0")}
                </div>
              </div>

              {/* Borderless Frosted Glass Post Card */}
              <div
                data-aos={index % 2 === 0 ? "fade-up" : "zoom-in-up"}
                data-aos-delay={100 + index * 80}
                data-aos-duration="1250"
                className="flex-1"
              >
                <FrostedGlassCard className="p-6 sm:p-8">
                  <div className="relative space-y-5">
                    {/* Meta Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div
                        data-aos="fade-right"
                        data-aos-delay="180"
                        data-aos-duration="1150"
                        className="flex items-center gap-2"
                      >
                        <span className="text-sm font-semibold text-white">
                          {authorName}
                        </span>
                        <VerifiedIcon />
                        <span className="text-xs text-purple-200/55">
                          {authorHandle}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          data-aos="fade-left"
                          data-aos-delay="220"
                          data-aos-duration="1150"
                          className="inline-flex items-center gap-1.5 rounded-full bg-black/25 px-3 py-1 text-[11px] font-medium tabular-nums text-purple-100/80 backdrop-blur-md"
                        >
                          <ClockIcon />
                          {post.date} · {post.time}
                        </span>
                        <span
                          data-aos="fade-left"
                          data-aos-delay="300"
                          data-aos-duration="1150"
                          className={`rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide backdrop-blur-md ${post.badgeStyle}`}
                        >
                          {post.tag}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3
                      data-aos="fade-up"
                      data-aos-delay="240"
                      data-aos-duration="1250"
                      className="text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl"
                    >
                      {post.title}
                    </h3>

                    {/* Paragraphs staggered */}
                    <div className="space-y-3 text-[15px] leading-relaxed text-purple-100/82">
                      {post.content.map((paragraph, i) => (
                        <p
                          key={i}
                          data-aos="fade-up"
                          data-aos-delay={320 + i * 140}
                          data-aos-duration="1250"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {/* Borderless Novel Cards */}
                    {post.highlights?.length > 0 && (
                      <div className="grid grid-cols-1 gap-5 pt-2 md:grid-cols-2">
                        {post.highlights.map((item, i) => (
                          <div
                            key={item.name}
                            data-aos={item.aos}
                            data-aos-delay={280 + i * 160}
                            data-aos-duration="1350"
                            className={`relative flex flex-col justify-between overflow-hidden rounded-2xl p-5 shadow-[0_16px_36px_-16px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(244,225,255,0.14)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1.5 ${item.cardTint}`}
                          >
                            <div
                              aria-hidden="true"
                              className={`pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent ${item.topGlow} to-transparent`}
                            />
                            <div>
                              <div
                                data-aos="fade-up"
                                data-aos-delay={380 + i * 160}
                                data-aos-duration="1150"
                                className="mb-2 flex flex-wrap items-start justify-between gap-2"
                              >
                                <h4 className="text-base font-bold leading-snug text-white">
                                  {item.name}
                                </h4>
                                <span
                                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${item.badgeClass}`}
                                >
                                  {item.badge}
                                </span>
                              </div>
                              <p
                                data-aos="fade-up"
                                data-aos-delay={460 + i * 160}
                                data-aos-duration="1150"
                                className="mb-3 text-xs font-medium text-purple-200/65"
                              >
                                {item.meta}
                              </p>
                              <p
                                data-aos="fade-up"
                                data-aos-delay={540 + i * 160}
                                data-aos-duration="1250"
                                className="text-sm leading-relaxed text-purple-100/82"
                              >
                                {item.summary}
                              </p>
                            </div>

                            {/* Minimal Milestone Tracker */}
                            <div
                              data-aos="fade-up"
                              data-aos-delay={600 + i * 160}
                              data-aos-duration="1150"
                              className="mt-5 pt-3.5"
                            >
                              <div className="flex items-center justify-between text-[11px] text-purple-200/75">
                                <span className="flex items-center gap-2 font-medium">
                                  <span
                                    className={`h-1.5 w-1.5 rounded-full ${item.dotColor}`}
                                  />
                                  {item.stage}
                                </span>
                                <span className="text-sky-200/60">2027</span>
                              </div>
                              <div className="mt-2 grid grid-cols-3 gap-1.5">
                                <span className={`h-1 rounded-full ${item.barColor}`} />
                                <span className={`h-1 rounded-full ${item.barMid}`} />
                                <span className="h-1 rounded-full bg-purple-200/12" />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Borderless Footer Note */}
                    {post.footerNote && (
                      <p
                        data-aos="zoom-in-up"
                        data-aos-delay="420"
                        data-aos-duration="1250"
                        className="rounded-2xl bg-black/22 px-4 py-3 text-sm font-medium text-purple-100/90 shadow-[inset_0_1px_0_rgba(244,225,255,0.1)] backdrop-blur-xl"
                      >
                        {post.footerNote}
                      </p>
                    )}
                  </div>
                </FrostedGlassCard>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}