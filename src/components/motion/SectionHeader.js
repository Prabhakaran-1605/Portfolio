import React from "react";
import { Box, Typography, useTheme } from "@mui/material";
import { motion } from "framer-motion";

/**
 * Architectural Section Header
 * Crisp solid ink in light mode and luminous silver gradient in dark mode.
 */
function SectionHeader({ index, eyebrow, title, subtitle, align = "center" }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      sx={{
        textAlign: align,
        mb: { xs: 5, md: 6.5 },
        maxWidth: align === "center" ? 740 : "none",
        mx: align === "center" ? "auto" : 0,
      }}
    >
      <Box
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: 1.2,
          px: 1.8,
          py: 0.55,
          mb: 1.8,
          borderRadius: "999px",
          border: `1px solid ${
            isDark ? "rgba(34,211,238,0.3)" : "rgba(14,116,144,0.28)"
          }`,
          bgcolor: isDark
            ? "rgba(34,211,238,0.08)"
            : "rgba(14,116,144,0.08)",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.76rem",
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: isDark ? "#22D3EE" : "#0E7490",
        }}
      >
        <span>{index}</span>
        <Box
          component="span"
          sx={{
            width: 4,
            height: 4,
            borderRadius: "50%",
            bgcolor: "currentColor",
          }}
        />
        <span>{eyebrow}</span>
      </Box>

      <Typography
        variant="h3"
        sx={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 700,
          fontSize: { xs: "2rem", sm: "2.45rem", md: "2.85rem" },
          letterSpacing: "-0.03em",
          lineHeight: 1.12,
          mb: subtitle ? 1.8 : 0,
          color: isDark ? "#F8FAFC" : "#0F172A",
        }}
      >
        {title}
      </Typography>

      {subtitle && (
        <Typography
          variant="body1"
          sx={{
            color: isDark ? "#CBD5E1" : "#334155",
            fontSize: { xs: "0.98rem", md: "1.06rem" },
            lineHeight: 1.65,
          }}
        >
          {subtitle}
        </Typography>
      )}

      {/* Animated accent rule */}
      <Box
        component={motion.div}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        sx={{
          mt: 2.5,
          mx: align === "center" ? "auto" : 0,
          width: 72,
          height: 3,
          borderRadius: "999px",
          transformOrigin: align === "center" ? "center" : "left",
          background: isDark
            ? "linear-gradient(90deg, #22D3EE, #8B5CF6)"
            : "linear-gradient(90deg, #0E7490, #6D28D9)",
        }}
      />
    </Box>
  );
}

export default SectionHeader;
