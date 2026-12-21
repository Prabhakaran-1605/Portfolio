import React, { useRef, useState } from "react";
import { Box, useTheme } from "@mui/material";
import { getAccent } from "../../theme/accent";

/**
 * Razor-Sharp Spotlight Card
 * Uses pure CSS transform only while actively hovered (returning to transform: none
 * at rest) and avoids preserve-3d + backdrop-filter over text so Chromium always
 * renders crisp subpixel-antialiased text at every viewport size and DPI.
 */
function TiltSpotlightCard({
  children,
  accent,
  sx = {},
  intensity = 3,
  onClick,
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const cardRef = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const resolvedAccent = getAccent(accent, isDark);
  // Keep tilt subtle so text never looks skewed or soft
  const maxTilt = Math.min(intensity, 3.5);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * maxTilt * 2,
      ry: (nx - 0.5) * maxTilt * 2,
    });
    setSpot({ x: nx * 100, y: ny * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    setSpot((s) => ({ ...s, active: false }));
  };

  return (
    <Box
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      sx={{
        position: "relative",
        height: "100%",
        borderRadius: "20px",
        overflow: "hidden",
        // Solid crisp surface in light mode; rich dark opaque-glass feel in dark mode
        bgcolor: isDark ? "rgba(15, 20, 32, 0.9)" : "#FFFFFF",
        border: `1px solid ${
          isDark ? "rgba(148, 163, 184, 0.18)" : "#E2E8F0"
        }`,
        boxShadow: isDark
          ? "0 18px 42px rgba(0, 0, 0, 0.42)"
          : "0 1px 3px rgba(15, 23, 42, 0.05), 0 12px 30px -12px rgba(15, 23, 42, 0.1)",
        transform: spot.active
          ? `perspective(1200px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-2px)`
          : "none",
        transition: spot.active
          ? "transform 0.12s ease-out, border-color 0.25s ease, box-shadow 0.25s ease"
          : "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease",
        WebkitFontSmoothing: "antialiased",
        "&:hover": {
          borderColor: `${resolvedAccent}${isDark ? "70" : "66"}`,
          boxShadow: isDark
            ? `0 24px 52px rgba(0, 0, 0, 0.52), 0 0 0 1px ${resolvedAccent}26`
            : `0 18px 38px -12px rgba(15, 23, 42, 0.16), 0 0 0 1px ${resolvedAccent}30`,
        },
        ...sx,
      }}
    >
      {/* Dynamic cursor spotlight sheen */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: spot.active ? 1 : 0,
          transition: "opacity 0.3s ease",
          background: `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, ${resolvedAccent}${
            isDark ? "20" : "14"
          }, transparent 62%)`,
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}

export default TiltSpotlightCard;
