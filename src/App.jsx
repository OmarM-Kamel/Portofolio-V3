
import React, { useState, useEffect, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AnimatePresence, motion } from "framer-motion";

import Loader from "./Components/LoadingScreen";
import Navbar from "./layout/Navbar";
import Footer from "./layout/footer";
import AnimatedBackground from "./Components/background";

import Home from "./pages/Home";
import About from "./pages/About";
import Portfolio from "./pages/Portofolio";
import CommentSection from "./Components/Comment";
import ProjectDetails from "./Components/ProjectDetails";
import Timeline from "./pages/timeline";
import SocialSection from "./pages/Social&Posts";

function App() {
  const [showWelcome, setShowWelcome] = useState(() => {
    return !sessionStorage.getItem("hasSeenWelcome");
  });

  const location = useLocation();

  useEffect(() => {
    if (!showWelcome) return;

    const timer = setTimeout(() => {
      sessionStorage.setItem("hasSeenWelcome", "true");
      setShowWelcome(false);
    }, 4500);

    return () => clearTimeout(timer);
  }, [showWelcome]);

  const isProjectPage = location.pathname.startsWith("/project");

  return (
    <HelmetProvider>
      <>
        {/* Welcome / Loading Screen */}
        <AnimatePresence mode="wait">
          {showWelcome && (
            <motion.div
              key="loading-screen"
              initial={{ opacity: 1 }}
              exit={{
                opacity: 0,
                filter: "blur(12px)",
                transition: {
                  duration: 0.8,
                  ease: "easeInOut",
                },
              }}
              className="fixed inset-0 z-[9999] pointer-events-none"
            >
              <Loader />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Website */}
        {!showWelcome && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
          >
            {/* Global Animated Background */}
            <div className="fixed inset-0 z-0 pointer-events-none">
              <AnimatedBackground />
            </div>

            {/* Navbar */}
            {!isProjectPage && <Navbar />}

            {/* Main Content */}
            <div className="relative z-10">
              <Suspense
                fallback={
                  <div className="min-h-screen bg-transparent" />
                }
              >
                <Routes>
                  {/* Home Page */}
                  <Route
                    path="/"
                    element={
                      <>
                        <Home />
                        <About />
                        <Portfolio />
                        <Timeline />
                        <SocialSection />
                        <CommentSection />
                      </>
                    }
                  />

                  {/* Project Details */}
                  <Route
                    path="/project/:id"
                    element={<ProjectDetails />}
                  />
                </Routes>
              </Suspense>
            </div>

            {/* Footer */}
            {!isProjectPage && <Footer />}
          </motion.div>
        )}
      </>
    </HelmetProvider>
  );
}

export default App;
