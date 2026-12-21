import React, { useState } from "react";
import { Box, Chip, Typography, useTheme } from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";
import { ORBIT_LAYERS } from "../../data/resumeData";
import { getAccent } from "../../theme/accent";

/**
 * Interactive Full-Stack System Orbit
 * Uses crisp solid surfaces in light mode and deep contrast accents so every
 * label stays sharp at every screen dimension.
 */
function SystemOrbit() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [activeId, setActiveId] = useState(ORBIT_LAYERS[0].id);

  const activeLayer =
    ORBIT_LAYERS.find((layer) => layer.id === activeId) || ORBIT_LAYERS[0];
  const activeColor = getAccent(activeLayer.color, isDark);

  const radius = 146;
  const count = ORBIT_LAYERS.length;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
      }}
    >
      {/* Orbit Stage */}
      <Box
        sx={{
          position: "relative",
          width: { xs: 300, sm: 368 },
          height: { xs: 300, sm: 368 },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Ambient center glow */}
        <Box
          component={motion.div}
          animate={{ scale: [1, 1.08, 1], opacity: isDark ? [0.35, 0.58, 0.35] : [0.18, 0.3, 0.18] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          sx={{
            position: "absolute",
            width: 180,
            height: 180,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${activeColor}44 0%, transparent 72%)`,
            filter: "blur(20px)",
            pointerEvents: "none",
          }}
        />

        {/* Outer dashed rotating orbital ring */}
        <Box
          component={motion.div}
          animate={{ rotate: 360 }}
          transition={{ duration: 44, repeat: Infinity, ease: "linear" }}
          sx={{
            position: "absolute",
            inset: 14,
            borderRadius: "50%",
            border: `1.5px dashed ${
              isDark ? "rgba(148,163,184,0.22)" : "rgba(71,85,105,0.24)"
            }`,
            pointerEvents: "none",
          }}
        />

        {/* Middle counter-rotating precision arc */}
        <Box
          component={motion.div}
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          sx={{
            position: "absolute",
            inset: 58,
            borderRadius: "50%",
            border: `1.5px solid ${
              isDark ? "rgba(148,163,184,0.12)" : "rgba(71,85,105,0.14)"
            }`,
            borderTopColor: `${activeColor}CC`,
            borderRightColor: `${activeColor}55`,
            pointerEvents: "none",
          }}
        />

        {/* Inner subtle ring */}
        <Box
          sx={{
            position: "absolute",
            inset: 98,
            borderRadius: "50%",
            border: `1px solid ${
              isDark ? "rgba(148,163,184,0.12)" : "rgba(71,85,105,0.12)"
            }`,
            pointerEvents: "none",
          }}
        />

        {/* Orbiting satellite nodes */}
        {ORBIT_LAYERS.map((layer, idx) => {
          const angleDeg = (360 / count) * idx - 90;
          const angleRad = (angleDeg * Math.PI) / 180;
          const x = Math.cos(angleRad) * radius;
          const y = Math.sin(angleRad) * radius;
          const isActive = layer.id === activeId;
          const nodeColor = getAccent(layer.color, isDark);

          return (
            <Box
              key={layer.id}
              sx={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: {
                  xs: `translate(calc(-50% + ${x * 0.78}px), calc(-50% + ${y * 0.78}px))`,
                  sm: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                },
                zIndex: isActive ? 4 : 2,
              }}
            >
              <Box
                component="button"
                type="button"
                onClick={() => setActiveId(layer.id)}
                onMouseEnter={() => setActiveId(layer.id)}
                sx={{
                  cursor: "pointer",
                  border: `1.5px solid ${
                    isActive
                      ? nodeColor
                      : isDark
                      ? "rgba(148,163,184,0.3)"
                      : "#CBD5E1"
                  }`,
                  borderRadius: "999px",
                  px: { xs: 1.5, sm: 1.9 },
                  py: 0.75,
                  bgcolor: isDark ? "#0F1420" : "#FFFFFF",
                  color: isActive
                    ? nodeColor
                    : isDark
                    ? "#E2E8F0"
                    : "#0F172A",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: { xs: "0.72rem", sm: "0.78rem" },
                  fontWeight: 700,
                  letterSpacing: "0.02em",
                  whiteSpace: "nowrap",
                  boxShadow: isActive
                    ? isDark
                      ? `0 0 22px ${nodeColor}55`
                      : `0 8px 20px -4px ${nodeColor}40, 0 0 0 2px ${nodeColor}18`
                    : isDark
                    ? "0 6px 18px rgba(0,0,0,0.45)"
                    : "0 4px 12px rgba(15,23,42,0.08)",
                  display: "flex",
                  alignItems: "center",
                  gap: 0.8,
                  transition: "transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    borderColor: nodeColor,
                    color: nodeColor,
                  },
                }}
              >
                <Box
                  component="span"
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    bgcolor: nodeColor,
                    boxShadow: isDark ? `0 0 8px ${nodeColor}` : "none",
                  }}
                />
                {layer.label}
              </Box>
            </Box>
          );
        })}

        {/* Central Core */}
        <Box
          sx={{
            position: "relative",
            zIndex: 3,
            width: { xs: 136, sm: 158 },
            height: { xs: 136, sm: 158 },
            borderRadius: "50%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            px: 1.5,
            bgcolor: isDark ? "#0B101B" : "#FFFFFF",
            border: `2px solid ${activeColor}${isDark ? "99" : "80"}`,
            boxShadow: isDark
              ? `0 0 36px ${activeColor}33, inset 0 0 20px ${activeColor}18`
              : `0 16px 36px -8px rgba(15,23,42,0.14), 0 0 0 6px ${activeColor}14`,
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLayer.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <Typography
                sx={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.68rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  color: activeColor,
                  fontWeight: 700,
                }}
              >
                Layer Focus
              </Typography>
              <Typography
                sx={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: { xs: "1.12rem", sm: "1.3rem" },
                  mt: 0.3,
                  lineHeight: 1.15,
                  color: isDark ? "#F8FAFC" : "#0F172A",
                }}
              >
                {activeLayer.label}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  display: "block",
                  mt: 0.45,
                  fontSize: "0.74rem",
                  fontWeight: 500,
                  color: isDark ? "#94A3B8" : "#475569",
                  lineHeight: 1.3,
                }}
              >
                {activeLayer.tagline}
              </Typography>
            </motion.div>
          </AnimatePresence>
        </Box>
      </Box>

      {/* Active Layer Inspector Panel */}
      <Box
        sx={{
          mt: 2,
          width: "100%",
          maxWidth: 440,
          p: 2.2,
          borderRadius: "18px",
          bgcolor: isDark ? "#0F1420" : "#FFFFFF",
          border: `1px solid ${activeColor}${isDark ? "4D" : "40"}`,
          boxShadow: isDark
            ? "0 14px 34px rgba(0,0,0,0.38)"
            : "0 1px 3px rgba(15,23,42,0.06), 0 12px 28px -10px rgba(15,23,42,0.1)",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLayer.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 1.3,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.76rem",
                  fontWeight: 700,
                  color: activeColor,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                }}
              >
                {"▸ "}{activeLayer.label} Stack
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.72rem",
                  color: isDark ? "#94A3B8" : "#64748B",
                }}
              >
                hover nodes
              </Typography>
            </Box>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.85 }}>
              {activeLayer.items.map((item) => (
                <Chip
                  key={item}
                  label={item}
                  size="small"
                  sx={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    bgcolor: `${activeColor}${isDark ? "1A" : "12"}`,
                    color: isDark ? "#F1F5F9" : "#0F172A",
                    border: `1px solid ${activeColor}${isDark ? "44" : "35"}`,
                  }}
                />
              ))}
            </Box>
          </motion.div>
        </AnimatePresence>
      </Box>
    </Box>
  );
}

export default SystemOrbit;
