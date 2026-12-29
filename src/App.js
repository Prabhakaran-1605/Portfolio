import React, { useRef, useState, useMemo, useEffect } from "react";
import {
  Box,
  CssBaseline,
  ThemeProvider,
  createTheme,
  GlobalStyles,
} from "@mui/material";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Credentials from "./pages/Credentials";
import Testimonial from "./pages/Testimonial";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import KineticBackdrop from "./components/motion/KineticBackdrop";
import ScrollRail from "./components/motion/ScrollRail";

function App() {
  const storedTheme = localStorage.getItem("theme") || "dark";
  const [mode, setMode] = useState(storedTheme);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    localStorage.setItem("theme", mode);
  }, [mode]);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === "dark"
            ? {
                primary: { main: "#FF7A59" },
                secondary: { main: "#FBBF24" },
                background: { default: "#120D18", paper: "#21141F" },
                text: { primary: "#F8FAFC", secondary: "#94A3B8" },
              }
            : {
                primary: { main: "#C2410C" },
                secondary: { main: "#BE185D" },
                background: { default: "#F8FAFC", paper: "#FFFFFF" },
                text: { primary: "#0F172A", secondary: "#334155" },
              }),
        },
        typography: {
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
          h1: { fontFamily: "'Space Grotesk', sans-serif" },
          h2: { fontFamily: "'Space Grotesk', sans-serif" },
          h3: { fontFamily: "'Space Grotesk', sans-serif" },
          h4: { fontFamily: "'Space Grotesk', sans-serif" },
        },
        components: {
          MuiOutlinedInput: {
            styleOverrides: {
              root: {
                borderRadius: 12,
                backgroundColor:
                  mode === "dark"
                    ? "rgba(255,255,255,0.025)"
                    : "rgba(15,23,42,0.02)",
              },
            },
          },
        },
      }),
    [mode]
  );

  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const experienceRef = useRef(null);
  const projectsRef = useRef(null);
  const skillsRef = useRef(null);
  const achievementsRef = useRef(null);
  const testimonialRef = useRef(null);
  const contactRef = useRef(null);

  const scrollLockRef = useRef(false);
  const scrollLockTimerRef = useRef(null);

  const sections = useMemo(
    () => [
      { id: "home", label: "Home", ref: homeRef },
      { id: "about", label: "About", ref: aboutRef },
      { id: "experience", label: "Experience", ref: experienceRef },
      { id: "projects", label: "Projects", ref: projectsRef },
      { id: "skills", label: "Skills", ref: skillsRef },
      { id: "achievements", label: "Achievements", ref: achievementsRef },
      { id: "testimonials", label: "Testimonials", ref: testimonialRef },
      { id: "contact", label: "Contact", ref: contactRef },
    ],
    []
  );

  // Accurate scroll-spy that works reliably for tall sections on both mobile and desktop
  useEffect(() => {
    let rafId = null;

    const updateActiveSection = () => {
      if (scrollLockRef.current) return;

      const docEl = document.documentElement;
      const nearBottom =
        window.innerHeight + window.scrollY >= docEl.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection(sections[sections.length - 1].id);
        return;
      }

      const probeLine = Math.min(window.innerHeight * 0.3, 180);
      let currentId = sections[0].id;

      for (const s of sections) {
        const el = s.ref.current;
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeLine) {
          currentId = s.id;
        }
      }

      setActiveSection(currentId);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updateActiveSection();
      });
    };

    const releaseScrollLock = () => {
      if (scrollLockRef.current) {
        scrollLockRef.current = false;
        if (scrollLockTimerRef.current) {
          clearTimeout(scrollLockTimerRef.current);
          scrollLockTimerRef.current = null;
        }
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("wheel", releaseScrollLock, { passive: true });
    window.addEventListener("touchstart", releaseScrollLock, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("wheel", releaseScrollLock);
      window.removeEventListener("touchstart", releaseScrollLock);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (scrollLockTimerRef.current) clearTimeout(scrollLockTimerRef.current);
    };
  }, [sections]);

  const scrollToSection = (ref, sectionId) => {
    const resolvedId =
      sectionId || ref?.current?.getAttribute?.("data-section-id");

    if (resolvedId) {
      setActiveSection(resolvedId);
      scrollLockRef.current = true;
      if (scrollLockTimerRef.current) clearTimeout(scrollLockTimerRef.current);
      scrollLockTimerRef.current = setTimeout(() => {
        scrollLockRef.current = false;
        scrollLockTimerRef.current = null;
      }, 950);
    }

    const el = ref?.current;
    if (!el) return;
    const navOffset = resolvedId === "home" ? 72 : 25;
    const targetTop = Math.max(
      0,
      el.getBoundingClientRect().top + window.scrollY - navOffset
    );
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const toggleMode = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider theme={theme}>
        <CssBaseline />

        <GlobalStyles
          styles={{
            "::-webkit-scrollbar": {
              width: "8px",
            },
            "::-webkit-scrollbar-track": {
              background: mode === "dark" ? "#120D18" : "#E2E8F0",
            },
            "::-webkit-scrollbar-thumb": {
              background:
                mode === "dark"
                  ? "linear-gradient(180deg, #FF7A59, #FBBF24)"
                  : "linear-gradient(180deg, #C2410C, #BE185D)",
              borderRadius: "999px",
            },
            html: {
              scrollbarWidth: "thin",
              scrollbarColor:
                mode === "dark" ? "#FF7A59 #120D18" : "#C2410C #E2E8F0",
            },
          }}
        />

        {/* Ambient Interactive Canvas Blueprint */}
        <KineticBackdrop />

        {/* Telemetry Scroll Progress Beam & Waypoint Rail */}
        <ScrollRail
          sections={sections}
          activeSection={activeSection}
          onSelect={scrollToSection}
        />

        <Navbar
          scrollToSection={scrollToSection}
          sections={sections}
          activeSection={activeSection}
          mode={mode}
          onToggleMode={toggleMode}
        />

        <Box component="main" sx={{ position: "relative", zIndex: 1 }}>
          <Box ref={homeRef} data-section-id="home" sx={{ scrollMarginTop: "72px" }}>
            <Home
              onExploreProjects={() => scrollToSection(projectsRef)}
              onContact={() => scrollToSection(contactRef)}
            />
          </Box>

          <Box ref={aboutRef} data-section-id="about" sx={{ scrollMarginTop: "25px" }}>
            <About />
          </Box>

          <Box
            ref={experienceRef}
            data-section-id="experience"
            sx={{ scrollMarginTop: "25px" }}
          >
            <Experience />
          </Box>

          <Box
            ref={projectsRef}
            data-section-id="projects"
            sx={{ scrollMarginTop: "25px" }}
          >
            <Projects />
          </Box>

          <Box
            ref={skillsRef}
            data-section-id="skills"
            sx={{ scrollMarginTop: "25px" }}
          >
            <Skills />
          </Box>

          <Box
            ref={achievementsRef}
            data-section-id="achievements"
            sx={{ scrollMarginTop: "25px" }}
          >
            <Credentials />
          </Box>

          <Box
            ref={testimonialRef}
            data-section-id="testimonials"
            sx={{ scrollMarginTop: "25px" }}
          >
            <Testimonial />
          </Box>

          <Box
            ref={contactRef}
            data-section-id="contact"
            sx={{ scrollMarginTop: "25px" }}
          >
            <Contact />
          </Box>
        </Box>

        <Footer scrollToSection={scrollToSection} sections={sections} />
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
