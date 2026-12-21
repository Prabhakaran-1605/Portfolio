import React, { useEffect, useState } from "react";
import { Box, Tooltip, useTheme } from "@mui/material";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Telemetry Scroll Rail
 * Top progress beam + vertical section waypoint dots (desktop) with live % readout.
 */
function ScrollRail({ sections, activeSection, onSelect }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      setPercent(Math.round(v * 100));
    });
  }, [scrollYProgress]);

  return (
    <>
      {/* Top scroll-progress precision beam */}
      <motion.div
        style={{
          scaleX: smoothProgress,
          transformOrigin: "0% 50%",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          zIndex: 1400,
          background: isDark
            ? "linear-gradient(90deg, #22D3EE 0%, #8B5CF6 55%, #F5B041 100%)"
            : "linear-gradient(90deg, #1D4ED8 0%, #6D28D9 55%, #D97706 100%)",
          boxShadow: isDark ? "0 0 12px rgba(34,211,238,0.65)" : "none",
        }}
      />

      {/* Right-side waypoint instrument rail (desktop only) */}
      <Box
        sx={{
          position: "fixed",
          right: { lg: 20, xl: 28 },
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 1100,
          display: { xs: "none", lg: "flex" },
          flexDirection: "column",
          alignItems: "center",
          gap: 1.4,
          py: 1.5,
          px: 0.9,
          borderRadius: "999px",
          bgcolor: isDark ? "rgba(11, 15, 25, 0.85)" : "#FFFFFF",
          border: `1px solid ${
            isDark ? "rgba(148,163,184,0.18)" : "#CBD5E1"
          }`,
          boxShadow: isDark
            ? "0 8px 24px rgba(0,0,0,0.4)"
            : "0 6px 20px rgba(15,23,42,0.08)",
        }}
      >
        {sections.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <Tooltip
              key={section.id}
              title={section.label}
              placement="left"
              arrow
            >
              <Box
                component="button"
                type="button"
                aria-label={`Jump to ${section.label}`}
                onClick={() => onSelect(section.ref)}
                sx={{
                  all: "unset",
                  cursor: "pointer",
                  width: 10,
                  height: isActive ? 22 : 10,
                  borderRadius: "999px",
                  transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                  bgcolor: isActive
                    ? isDark
                      ? "#22D3EE"
                      : "#1D4ED8"
                    : isDark
                    ? "rgba(148,163,184,0.35)"
                    : "rgba(15,23,42,0.22)",
                  boxShadow: isActive
                    ? isDark
                      ? "0 0 10px rgba(34,211,238,0.8)"
                      : "0 0 8px rgba(29,78,216,0.45)"
                    : "none",
                  "&:hover": {
                    bgcolor: isDark ? "#22D3EE" : "#1D4ED8",
                    transform: "scale(1.15)",
                  },
                }}
              />
            </Tooltip>
          );
        })}

        <Box
          sx={{
            mt: 0.4,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.68rem",
            fontWeight: 700,
            letterSpacing: "0.03em",
            color: isDark ? "#CBD5E1" : "#334155",
          }}
        >
          {String(percent).padStart(2, "0")}%
        </Box>
      </Box>
    </>
  );
}

export default ScrollRail;
