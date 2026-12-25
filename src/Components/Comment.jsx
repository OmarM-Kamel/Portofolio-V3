import React, { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import AOS from "aos";
import "aos/dist/aos.css";
import { db } from "../firebase";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";

// =====================================================
// CONFIGURATION
// =====================================================

const EMAILJS_SERVICE_ID = "service_avuw49a";   
const EMAILJS_TEMPLATE_ID = "template_5j8ntzr";   
const EMAILJS_PUBLIC_KEY = "BnkxGr9wwwGFeBMZ1";     

const CONTACT_INFO = {
  email: "omar.m.kamel00@gmail.com",
  phone: "No business phone yet.",
  location: "Cairo, Egypt",
};

const DigitalBadge = ({ label = "Get In Touch" }) => {
  const target = label.toUpperCase();
  const chars = "01ABCDEF";
  const [displayText, setDisplayText] = useState(target);
  const intervalRef = useRef(null);

  const runDecode = () => {
    clearInterval(intervalRef.current);
    let iteration = 0;

    intervalRef.current = setInterval(() => {
      setDisplayText(
        target
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < iteration) return target[idx];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      iteration += 0.45;
      if (iteration >= target.length) {
        clearInterval(intervalRef.current);
        setDisplayText(target);
      }
    }, 28);
  };

  useEffect(() => {
    runDecode();
    const loop = setInterval(runDecode, 6000);
    return () => {
      clearInterval(intervalRef.current);
      clearInterval(loop);
    };
  }, [target]);

  return (
    <div
      data-aos="fade-down"
      data-aos-delay="50"
      onMouseEnter={runDecode}
      className="group relative mb-4 inline-flex cursor-default select-none overflow-hidden rounded-full p-[1px] shadow-[0_10px_30px_-10px_rgba(168,85,247,0.45)] transition-transform duration-300 hover:scale-[1.03]"
    >
      {/* Rotating Premium Border Beam */}
      <span className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#0f172a_0%,#6366f1_20%,#ec4899_35%,#a855f7_50%,#0f172a_70%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Inner Glass Pill */}
      <div className="relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#090d1f]/95 px-4 py-1.5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
        {/* Hover Light Sweep */}
        <span className="pointer-events-none absolute -left-full top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.12] to-transparent transition-all duration-700 group-hover:left-[150%]" />

        {/* Pulsing LED Indicator */}
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink-400 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gradient-to-tr from-pink-500 to-violet-300 shadow-[0_0_10px_rgba(244,114,182,0.95)]" />
        </span>

        {/* Digital Shimmer Text */}
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] bg-gradient-to-r from-slate-200 via-pink-200 to-indigo-200 bg-[length:200%_auto] animate-digital-shimmer bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(236,72,153,0.28)]">
          {displayText}
        </span>

        {/* Sleek LED Cursor */}
        <span className="-ml-1.5 h-3 w-[2px] animate-pulse rounded-full bg-pink-400 shadow-[0_0_8px_rgba(244,114,182,0.9)]" />
      </div>

      <style jsx>{`
        @keyframes digital-shimmer {
          0% {
            background-position: 0% center;
          }
          100% {
            background-position: 200% center;
          }
        }
        .animate-digital-shimmer {
          animation: digital-shimmer 3.5s linear infinite;
        }
      `}</style>
    </div>
  );
};

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    handle: "@OmarM-Kamel",
    url: "https://github.com/OmarM-Kamel",
    cardStyle:
      "from-slate-800/70 via-slate-900/75 to-slate-950/90 hover:from-slate-800/85 hover:via-slate-900/85 hover:shadow-[0_18px_38px_-12px_rgba(255,255,255,0.16)]",
    iconBoxStyle:
      "from-slate-700/90 to-slate-900 text-white shadow-[0_8px_20px_-6px_rgba(0,0,0,0.6)]",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    handle: "Omar M.Kamel",
    url: "https://www.linkedin.com/in/omar-m-kamel-ab182035a/",
    cardStyle:
      "from-sky-950/65 via-slate-900/75 to-slate-950/90 hover:from-sky-900/70 hover:via-slate-900/80 hover:shadow-[0_18px_38px_-12px_rgba(14,165,233,0.32)]",
    iconBoxStyle:
      "from-sky-500 to-blue-700 text-white shadow-[0_8px_20px_-6px_rgba(14,165,233,0.5)]",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    handle: "@omarkamel757",
    url: "https://www.instagram.com/omarkamel757/",
    cardStyle:
      "from-rose-950/60 via-slate-900/75 to-slate-950/90 hover:from-rose-900/65 hover:via-slate-900/80 hover:shadow-[0_18px_38px_-12px_rgba(244,114,182,0.32)]",
    iconBoxStyle:
      "from-rose-400 via-pink-500 to-fuchsia-600 text-white shadow-[0_8px_20px_-6px_rgba(236,72,153,0.5)]",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    handle: "@omarmahmoud992",
    url: "https://www.tiktok.com/@omarmahmoud992",
    cardStyle:
      "from-cyan-950/55 via-slate-900/75 to-slate-950/90 hover:from-cyan-900/60 hover:via-slate-900/80 hover:shadow-[0_18px_38px_-12px_rgba(34,211,238,0.28)]",
    iconBoxStyle:
      "from-slate-800 via-slate-900 to-cyan-600 text-cyan-200 shadow-[0_8px_20px_-6px_rgba(34,211,238,0.45)]",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    ),
  },
];

// =====================================================
// HELPERS & DESIGN TOKENS (BORDERLESS + LAYERED SHADOWS)
// =====================================================

function formatCommentDate(timestamp) {
  if (!timestamp) return "Just now";

  try {
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);

    if (Number.isNaN(date.getTime())) {
      return "Recently";
    }

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "Recently";
  }
}

function isOwnerComment(comment) {
  return comment?.isPinned === true;
}

// Borderless elevated card with soft layered shadows
const cardSurface =
  "relative rounded-3xl bg-slate-900/65 backdrop-blur-xl shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65),0_4px_16px_-4px_rgba(0,0,0,0.4)] transition-all duration-300 hover:bg-slate-900/75 hover:shadow-[0_26px_60px_-15px_rgba(0,0,0,0.75),0_8px_24px_-6px_rgba(15,23,42,0.5)]";

// Borderless recessed input with subtle inner shadow & clean focus glow
const inputSurface =
  "w-full rounded-xl bg-slate-950/60 px-4 text-sm font-medium text-slate-100 placeholder:text-slate-500 outline-none shadow-[inset_0_2px_6px_rgba(0,0,0,0.35)] transition-all duration-200 hover:bg-slate-950/75 focus:bg-slate-950/85 focus:shadow-[inset_0_2px_6px_rgba(0,0,0,0.35),0_0_0_2px_rgba(168,85,247,0.38)]";

// =====================================================
// MAIN COMPONENT
// =====================================================

export default function GetInTouchAndComments() {
  // Testimonials / Comments State (Firebase)
  const [comments, setComments] = useState([]);
  const [isLoadingComments, setIsLoadingComments] = useState(true);
  const [commentsError, setCommentsError] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  // EmailJS Form State
  const [emailForm, setEmailForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [emailStatus, setEmailStatus] = useState({
    type: "",
    message: "",
  });
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const emailMessageRef = useRef(null);

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: false,
      mirror: true,
      offset: 40,
    });
  }, []);

  // Auto-resize textarea
  useEffect(() => {
    const el = emailMessageRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.max(el.scrollHeight, 136)}px`;
  }, [emailForm.message]);

  // Fetch comments from Firebase Firestore
  useEffect(() => {
    if (!db) {
      setCommentsError("Database is not configured.");
      setIsLoadingComments(false);
      return;
    }

    const commentsQuery = query(
      collection(db, "comments"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(
      commentsQuery,
      (snapshot) => {
        setComments(
          snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }))
        );
        setCommentsError("");
        setIsLoadingComments(false);
      },
      (error) => {
        console.error("Firebase comments error:", error);
        setCommentsError("Could not load comments. Please try again.");
        setIsLoadingComments(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const sortedComments = [...comments].sort((a, b) => {
    const aPinned = isOwnerComment(a);
    const bPinned = isOwnerComment(b);

    if (aPinned !== bPinned) {
      return aPinned ? -1 : 1;
    }

    const aTime = a.createdAt?.toDate
      ? a.createdAt.toDate().getTime()
      : new Date(a.createdAt || 0).getTime();

    const bTime = b.createdAt?.toDate
      ? b.createdAt.toDate().getTime()
      : new Date(b.createdAt || 0).getTime();

    return bTime - aTime;
  });

  // Refresh AOS when dynamic data updates
  useEffect(() => {
    AOS.refresh();
  }, [isLoadingComments, sortedComments.length, emailStatus.message]);

  // Keep activeIndex in bounds if comments update
  useEffect(() => {
    if (sortedComments.length > 0 && activeIndex >= sortedComments.length) {
      setActiveIndex(0);
    }
  }, [sortedComments.length, activeIndex]);

  const handlePrev = () => {
    if (sortedComments.length <= 1) return;
    setActiveIndex((prev) =>
      prev === 0 ? sortedComments.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    if (sortedComments.length <= 1) return;
    setActiveIndex((prev) =>
      prev === sortedComments.length - 1 ? 0 : prev + 1
    );
  };

  const activeComment = sortedComments[activeIndex] || null;

  // EmailJS Handlers
  const handleEmailChange = (event) => {
    const { name, value } = event.target;
    setEmailForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEmailSubmit = async (event) => {
    event.preventDefault();
    if (isSendingEmail) return;

    setEmailStatus({ type: "", message: "" });

    if (
      !EMAILJS_SERVICE_ID ||
      !EMAILJS_TEMPLATE_ID ||
      !EMAILJS_PUBLIC_KEY
    ) {
      setEmailStatus({
        type: "error",
        message: "Email service is not configured.",
      });
      return;
    }

    if (
      !emailForm.name.trim() ||
      !emailForm.email.trim() ||
      !emailForm.message.trim()
    ) {
      return;
    }

    setIsSendingEmail(true);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: emailForm.name.trim(),
          from_email: emailForm.email.trim(),
          message: emailForm.message.trim(),
          reply_to: emailForm.email.trim(),
        },
        EMAILJS_PUBLIC_KEY
      );

      setEmailStatus({
        type: "success",
        message: "Message sent successfully!",
      });
      setEmailForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS error:", error);
      setEmailStatus({
        type: "error",
        message: "Failed to send message. Please try again.",
      });
    } finally {
      setIsSendingEmail(false);
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-6xl overflow-x-clip bg-transparent px-4 py-20 text-slate-100 sm:px-6 lg:px-8"
    >
      <style>{`
        @keyframes commentSlideIn {
          0% {
            opacity: 0;
            transform: translateY(8px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        #get-in-touch {
          overflow-x: clip;
        }
        #get-in-touch .animate-comment {
          animation: commentSlideIn 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* ================================================= */}
      {/* TOP PART: TESTIMONIALS / COMMENTS CAROUSEL        */}
      {/* ================================================= */}
      <div className="mx-auto mb-24 max-w-3xl">
        <header className="mb-12 text-center">
          <div
            data-aos="fade-down"
            data-aos-delay="50"
            className="group relative mb-4 inline-flex cursor-default select-none rounded-full p-[1px] bg-gradient-to-r from-violet-500/50 via-fuchsia-400/30 to-indigo-500/50 shadow-[0_10px_32px_-8px_rgba(168,85,247,0.45)] transition-all duration-300 hover:from-purple-400/80 hover:via-fuchsia-400/55 hover:to-indigo-400/80 hover:shadow-[0_14px_38px_-6px_rgba(192,132,252,0.6)]"
          >
            {/* Top Specular Highlight */}
            <span className="pointer-events-none absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-purple-300/80 to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-100" />

            {/* Inner Glass Pill */}
            <div className="relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#120b29]/95 via-[#1a103d]/95 to-[#0f0a24]/95 px-4 py-1.5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
              {/* Hover Light Sweep */}
              <span className="pointer-events-none absolute -left-full top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-purple-200/[0.14] to-transparent transition-all duration-700 group-hover:left-[150%]" />

              {/* Centered Glowing Purple Dot */}
              <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
                <span className="absolute inset-0 animate-ping rounded-full bg-fuchsia-400/60" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-gradient-to-tr from-fuchsia-400 via-purple-300 to-white shadow-[0_0_10px_rgba(192,132,252,1)]" />
              </span>

              {/* Text */}
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] bg-gradient-to-r from-white via-purple-200 to-indigo-200 bg-clip-text text-transparent">
                Testimonials &amp; Feedback
              </span>
            </div>
          </div>

          <h2
            data-aos="fade-up"
            data-aos-delay="120"
            className="text-3xl font-bold tracking-tight text-white sm:text-5xl"
          >
            <span className="bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-500 bg-clip-text text-transparent">
              Kind words from{" "}
            </span>
            <span className="font-serif font-normal italic text-white">
              amazing people.
            </span>
          </h2>
        </header>

        {/* Testimonial Card */}
        <div
          data-aos="zoom-in-up"
          data-aos-delay="180"
          className="relative"
        >
          {/* Quote Icon Badge — aligned cleanly with card content padding */}
          <div
            data-aos="zoom-in"
            data-aos-delay="260"
            className="absolute -top-5 left-7 z-10 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-pink-500 to-cyan-500 text-white shadow-[0_10px_25px_-5px_rgba(168,85,247,0.55)] sm:left-10"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 11H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6c0 2.667-1.333 4.333-4 5" />
              <path d="M19 11h-4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6c0 2.667-1.333 4.333-4 5" />
            </svg>
          </div>

          <div
            className={`${cardSurface} px-7 pb-8 pt-12 sm:px-10 sm:pb-9 sm:pt-12`}
          >
            {isLoadingComments ? (
              <div className="flex min-h-[170px] items-center justify-center">
                <div className="h-7 w-7 animate-spin rounded-full border-2 border-slate-700 border-t-violet-400" />
              </div>
            ) : commentsError ? (
              <div
                role="alert"
                className="flex min-h-[170px] items-center justify-center text-center text-sm font-medium text-rose-300"
              >
                {commentsError}
              </div>
            ) : activeComment ? (
              <div
                key={activeComment.id}
                className="animate-comment flex min-h-[170px] flex-col justify-between gap-7"
              >
                <blockquote
                  data-aos="fade-up"
                  data-aos-delay="220"
                  className="text-base font-normal leading-relaxed text-slate-200 sm:text-lg"
                >
                  &ldquo;{activeComment.text}&rdquo;
                </blockquote>

                <div
                  data-aos="fade-right"
                  data-aos-delay="280"
                  className="flex items-center gap-3.5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-800/90 text-slate-200 shadow-[0_6px_16px_-4px_rgba(0,0,0,0.5)]">
                    {activeComment.imageUrl ? (
                      <img
                        src={activeComment.imageUrl}
                        alt={activeComment.name || "User avatar"}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-sm font-bold uppercase text-violet-200">
                        {(activeComment.name || "A").charAt(0)}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-semibold text-white">
                        {activeComment.name || "Anonymous"}
                      </p>
                      {isOwnerComment(activeComment) && (
                        <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-cyan-300">
                          Owner
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {activeComment.role ||
                        formatCommentDate(activeComment.createdAt)}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex min-h-[170px] flex-col items-center justify-center text-center">
                <p className="text-sm font-semibold text-slate-200">
                  No comments yet
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Comments added to the database will appear here.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Carousel Navigation */}
        {sortedComments.length > 0 && (
          <div
            data-aos="fade-up"
            data-aos-delay="320"
            className="mt-8 flex items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={handlePrev}
              disabled={sortedComments.length <= 1}
              aria-label="Previous comment"
              data-aos="fade-right"
              data-aos-delay="340"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-slate-900/75 text-slate-400 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800/90 hover:text-white hover:shadow-[0_12px_24px_-6px_rgba(0,0,0,0.65)] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:translate-y-0"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <div
              data-aos="zoom-in"
              data-aos-delay="380"
              className="flex items-center gap-2 rounded-full bg-slate-900/60 px-3 py-2 shadow-[0_6px_18px_-6px_rgba(0,0,0,0.45)]"
            >
              {sortedComments.map((comment, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={comment.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Go to comment ${index + 1}`}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-7 bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400 shadow-[0_0_10px_rgba(236,72,153,0.5)]"
                        : "w-1.5 bg-slate-600/80 hover:bg-slate-400"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              disabled={sortedComments.length <= 1}
              aria-label="Next comment"
              data-aos="fade-left"
              data-aos-delay="340"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-slate-900/75 text-slate-400 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800/90 hover:text-white hover:shadow-[0_12px_24px_-6px_rgba(0,0,0,0.65)] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:translate-y-0"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* ================================================= */}
      {/* MIDDLE PART: GET IN TOUCH (FORM + CONTACT INFO)   */}
      {/* ================================================= */}
      <div>
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <DigitalBadge />

          <h2
            data-aos="fade-up"
            data-aos-delay="120"
            className="text-3xl font-bold tracking-tight text-white sm:text-5xl"
          >
            Let&apos;s build something{" "}
            <span className="bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-500 bg-clip-text font-serif font-normal italic text-transparent">
              extraordinary.
            </span>
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="180"
            className="mx-auto mt-3.5 max-w-lg text-sm leading-relaxed text-slate-400"
          >
            Have a project in mind, a collaboration idea, or just want to say
            hello? Send a message directly and let&apos;s connect.
          </p>
        </header>

        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
          {/* Left Column: EmailJS Contact Form */}
          <div
            data-aos="fade-right"
            data-aos-delay="150"
            className="lg:col-span-6"
          >
            <div className={`${cardSurface} flex h-full flex-col p-6 sm:p-8`}>
              <form
                onSubmit={handleEmailSubmit}
                className="flex h-full flex-col gap-5"
              >
                <div data-aos="fade-up" data-aos-delay="200">
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-medium tracking-wide text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={emailForm.name}
                    onChange={handleEmailChange}
                    required
                    maxLength={80}
                    placeholder="Your name..."
                    className={`${inputSurface} h-11`}
                  />
                </div>

                <div data-aos="fade-up" data-aos-delay="260">
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-medium tracking-wide text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={emailForm.email}
                    onChange={handleEmailChange}
                    required
                    placeholder="your@email.com"
                    className={`${inputSurface} h-11`}
                  />
                </div>

                <div
                  data-aos="fade-up"
                  data-aos-delay="320"
                  className="flex flex-1 flex-col"
                >
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs font-medium tracking-wide text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    ref={emailMessageRef}
                    name="message"
                    value={emailForm.message}
                    onChange={handleEmailChange}
                    required
                    maxLength={3000}
                    rows={5}
                    placeholder="Your message..."
                    style={{ minHeight: "136px", resize: "none" }}
                    className={`${inputSurface} flex-1 py-3 leading-relaxed`}
                  />
                </div>

                {emailStatus.message && (
                  <div
                    role="status"
                    data-aos="zoom-in"
                    className={`rounded-xl px-4 py-3 text-xs font-medium shadow-[0_6px_16px_-4px_rgba(0,0,0,0.3)] ${
                      emailStatus.type === "success"
                        ? "bg-emerald-500/15 text-emerald-200"
                        : "bg-rose-500/15 text-rose-200"
                    }`}
                  >
                    {emailStatus.message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSendingEmail}
                  data-aos="zoom-in-up"
                  data-aos-delay="380"
                  className="group mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-pink-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-6px_rgba(168,85,247,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_16px_36px_-6px_rgba(236,72,153,0.5)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
                >
                  <span>{isSendingEmail ? "Sending..." : "Send Message"}</span>
                  {!isSendingEmail && (
                    <svg
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 2 11 13" />
                      <path d="m22 2-7 20-4-9-9-4 20-7Z" />
                    </svg>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Contact Information + Availability */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            {/* Contact Information Card */}
            <div
              data-aos="fade-left"
              data-aos-delay="150"
              className={`${cardSurface} flex flex-1 flex-col justify-center p-6 sm:p-8`}
            >
              <h3
                data-aos="fade-down"
                data-aos-delay="200"
                className="mb-6 text-base font-semibold tracking-tight text-white"
              >
                Contact Information
              </h3>

              <div className="flex flex-col gap-3">
                {/* Email */}
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  data-aos="fade-left"
                  data-aos-delay="250"
                  className="group -mx-2.5 flex items-center gap-4 rounded-2xl p-2.5 transition-colors duration-200 hover:bg-white/[0.04]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300 shadow-[0_6px_16px_-4px_rgba(139,92,246,0.28)] transition-all duration-200 group-hover:bg-violet-500/25 group-hover:text-violet-200">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Email</p>
                    <p className="truncate text-sm font-medium text-slate-100 transition-colors group-hover:text-white">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/[^+\d]/g, "")}`}
                  data-aos="fade-left"
                  data-aos-delay="310"
                  className="group -mx-2.5 flex items-center gap-4 rounded-2xl p-2.5 transition-colors duration-200 hover:bg-white/[0.04]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pink-500/15 text-pink-300 shadow-[0_6px_16px_-4px_rgba(236,72,153,0.28)] transition-all duration-200 group-hover:bg-pink-500/25 group-hover:text-pink-200">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Phone</p>
                    <p className="truncate text-sm font-medium text-slate-100 transition-colors group-hover:text-white">
                      {CONTACT_INFO.phone}
                    </p>
                  </div>
                </a>

                {/* Location */}
                <div
                  data-aos="fade-left"
                  data-aos-delay="370"
                  className="-mx-2.5 flex items-center gap-4 rounded-2xl p-2.5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300 shadow-[0_6px_16px_-4px_rgba(34,211,238,0.28)]">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Location</p>
                    <p className="truncate text-sm font-medium text-slate-100">
                      {CONTACT_INFO.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Currently Available Card */}
            <div
              data-aos="fade-up-left"
              data-aos-delay="300"
              className={`${cardSurface} p-6 sm:p-8`}
            >
              <div
                data-aos="fade-up"
                data-aos-delay="350"
                className="mb-2.5 flex items-center gap-2.5"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                </span>
                <h4 className="text-sm font-semibold text-white">
                  Currently Available
                </h4>
              </div>
              <p
                data-aos="fade-up"
                data-aos-delay="400"
                className="text-xs leading-relaxed text-slate-400 sm:text-sm"
              >
                I&apos;m currently open to new opportunities and exciting
                projects. Whether you need a full-time engineer or a freelance
                consultant, let&apos;s talk!
              </p>
            </div>
          </div>
        </div>

        {/* ================================================= */}
        {/* BOTTOM PART: STANDALONE SOCIAL MEDIA GLASS LINKS  */}
        {/* ================================================= */}
        <div className="mt-12">
          <div
            data-aos="fade-right"
            data-aos-delay="100"
            className="mb-5 flex items-center px-1"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Social Profiles
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SOCIAL_LINKS.map((social, index) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                data-aos="zoom-in-up"
                data-aos-delay={150 + index * 90}
                className={`group relative flex h-full items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-br px-4 py-4 shadow-[0_14px_32px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 ${social.cardStyle}`}
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br transition-transform duration-300 group-hover:scale-105 ${social.iconBoxStyle}`}
                  >
                    {social.icon}
                  </span>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      {social.name}
                    </p>
                    <p className="truncate text-xs text-slate-400 transition-colors group-hover:text-slate-300">
                      {social.handle}
                    </p>
                  </div>
                </div>

                <svg
                  className="h-4 w-4 shrink-0 text-slate-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}