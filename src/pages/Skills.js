import React, { useState } from "react";
import {
  Container,
  Typography,
  Grid,
  Box,
  Chip,
  Button,
  useTheme,
} from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";
import GridViewRoundedIcon from "@mui/icons-material/GridViewRounded";
import FilterListRoundedIcon from "@mui/icons-material/FilterListRounded";
import {
  SKILL_CATEGORIES,
  MARQUEE_ROW_1,
  MARQUEE_ROW_2,
} from "../data/resumeData";
import SectionHeader from "../components/motion/SectionHeader";
import TiltSpotlightCard from "../components/motion/TiltSpotlightCard";
import { getAccent } from "../theme/accent";

function Skills() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [selectedId, setSelectedId] = useState(SKILL_CATEGORIES[0].id);
  const [showAll, setShowAll] = useState(true);

  const activeCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === selectedId) ||
    SKILL_CATEGORIES[0];
  const activeColor = getAccent(activeCategory.accent, isDark);

  const marqueeChipSx = (isPrimary) => ({
    mx: 1,
    px: 2.3,
    py: 1.05,
    borderRadius: "999px",
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: "0.84rem",
    fontWeight: 600,
    whiteSpace: "nowrap",
    background: isPrimary
      ? "linear-gradient(135deg, #FF7A59 0%, #F97316 48%, #FBBF24 100%)"
      : "linear-gradient(135deg, #EC4899 0%, #BE185D 52%, #F97316 100%)",
    color: "#FFFFFF",
    border: "1px solid rgba(255,255,255,0.22)",
    boxShadow: isDark
      ? isPrimary
        ? "0 8px 24px rgba(255,122,89,0.24), 0 0 18px rgba(251,191,36,0.12)"
        : "0 8px 24px rgba(236,72,153,0.22), 0 0 18px rgba(249,115,22,0.10)"
      : "0 8px 18px rgba(15,23,42,0.12)",
    transition:
      "transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease",
    "&:hover": {
      transform: "translateY(-3px) scale(1.035)",
      filter: "saturate(1.18) brightness(1.06)",
      boxShadow: isDark
        ? "0 12px 30px rgba(255,122,89,0.34), 0 0 24px rgba(251,191,36,0.18)"
        : "0 12px 24px rgba(15,23,42,0.18)",
    },
  });

  return (
    <Box
      id="skills"
      sx={{
        py: { xs: 8, md: 11 },
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: "8%",
          left: "-12%",
          width: 420,
          height: 420,
          borderRadius: "50%",
          background: isDark
            ? "radial-gradient(circle, rgba(255,122,89,0.12), transparent 68%)"
            : "radial-gradient(circle, rgba(249,115,22,0.10), transparent 68%)",
          filter: "blur(18px)",
          pointerEvents: "none",
        },
        "&::after": {
          content: '""',
          position: "absolute",
          right: "-10%",
          bottom: "12%",
          width: 380,
          height: 380,
          borderRadius: "50%",
          background: isDark
            ? "radial-gradient(circle, rgba(236,72,153,0.11), transparent 68%)"
            : "radial-gradient(circle, rgba(190,24,93,0.08), transparent 68%)",
          filter: "blur(18px)",
          pointerEvents: "none",
        },
      }}
    >
      <Container maxWidth="lg">
        <SectionHeader
          index="04"
          eyebrow="Technical Skills"
          title="Full-Stack, AI & Cloud Capabilities"
          subtitle="All 12 skill domains from my resume — from React, Next.js, Node & MongoDB to LLM pipelines, Claude, Cursor, Docker & Grafana."
        />
      </Container>

      {/* Dual Opposite-Direction Kinetic Marquee */}
      <Box
        className="marquee-wrapper"
        sx={{
          width: "100%",
          overflow: "hidden",
          mb: 6,
          py: 1,
          maskImage:
            "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        <Box className="marquee-track-left" sx={{ mb: 1.8 }}>
          {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, idx) => (
            <Box key={`r1-${idx}`} sx={marqueeChipSx(true)}>
              {item}
            </Box>
          ))}
        </Box>
        <Box className="marquee-track-right">
          {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, idx) => (
            <Box key={`r2-${idx}`} sx={marqueeChipSx(false)}>
              {item}
            </Box>
          ))}
        </Box>
      </Box>

      <Container maxWidth="lg">
        {/* View Mode Switch */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
            mb: 3,
          }}
        >
          <Typography
            sx={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.8rem",
              fontWeight: 700,
              color: isDark ? "#CBD5E1" : "#334155",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            {showAll
              ? `Showing all ${SKILL_CATEGORIES.length} domains`
              : `Focused view: ${activeCategory.fullTitle}`}
          </Typography>
          <Button
            size="small"
            startIcon={
              showAll ? <FilterListRoundedIcon /> : <GridViewRoundedIcon />
            }
            onClick={() => setShowAll((prev) => !prev)}
            sx={{
              borderRadius: "999px",
              textTransform: "none",
              fontWeight: 600,
              px: 2.2,
              py: 0.7,
              bgcolor: isDark ? "transparent" : "#FFFFFF",
              border: `1px solid ${
                isDark ? "rgba(148,163,184,0.28)" : "#CBD5E1"
              }`,
              color: isDark ? "#E2E8F0" : "#0F172A",
              background:
                "linear-gradient(135deg, rgba(255,122,89,0.10), rgba(236,72,153,0.10), rgba(251,191,36,0.10))",
              "&:hover": {
                borderColor: isDark ? "#FBBF24" : "#C2410C",
                boxShadow: isDark
                  ? "0 8px 24px rgba(255,122,89,0.18)"
                  : "0 8px 18px rgba(15,23,42,0.10)",
              },
            }}
          >
            {showAll ? "Switch to Focus Mode" : "Show All 12 Categories"}
          </Button>
        </Box>

        {/* Interactive Category Tabs */}
        {!showAll && (
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 4 }}>
            {SKILL_CATEGORIES.map((cat) => {
              const active = cat.id === selectedId;
              return (
                <Box
                  key={cat.id}
                  component="button"
                  type="button"
                  onClick={() => setSelectedId(cat.id)}
                  sx={{
                    all: "unset",
                    position: "relative",
                    cursor: "pointer",
                    px: 1.9,
                    py: 0.8,
                    borderRadius: "999px",
                    fontSize: "0.84rem",
                    fontWeight: active ? 700 : 600,
                    fontFamily: "'Space Grotesk', sans-serif",
                    bgcolor: active ? "transparent" : isDark ? "#0F1420" : "#FFFFFF",
                    color: active
                      ? isDark
                        ? "#120D18"
                        : "#FFFFFF"
                      : isDark
                      ? "#CBD5E1"
                      : "#334155",
                    border: `1px solid ${
                      active
                        ? "transparent"
                        : isDark
                        ? "rgba(148,163,184,0.22)"
                        : "#CBD5E1"
                    }`,
                  }}
                >
                  {active && (
                    <motion.div
                      layoutId="skillCategoryPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: 999,
                        background:
                          "linear-gradient(135deg, #FF7A59 0%, #EC4899 55%, #FBBF24 100%)",
                        zIndex: 0,
                      }}
                    />
                  )}
                  <Box component="span" sx={{ position: "relative", zIndex: 1 }}>
                    {cat.label}
                  </Box>
                </Box>
              );
            })}
          </Box>
        )}

        {/* Focused Card or Full 12-Category Matrix */}
        <AnimatePresence mode="wait">
          {!showAll ? (
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
            >
              <TiltSpotlightCard
                accent={activeCategory.accent}
                intensity={2}
                sx={{ p: { xs: 3, sm: 4.5 } }}
              >
                <Typography
                  sx={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: activeColor,
                    mb: 0.8,
                  }}
                >
                  ▸ {activeCategory.label}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: { xs: "1.45rem", sm: "1.8rem" },
                    color: isDark ? "#F8FAFC" : "#0F172A",
                    mb: 1,
                  }}
                >
                  {activeCategory.fullTitle}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: isDark ? "#CBD5E1" : "#334155",
                    fontSize: "0.96rem",
                    mb: 3,
                    maxWidth: 640,
                  }}
                >
                  {activeCategory.summary}
                </Typography>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.2 }}>
                  {activeCategory.skills.map((skill) => (
                    <Chip
                      key={skill}
                      label={skill}
                      sx={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.84rem",
                        fontWeight: 600,
                        px: 0.8,
                        py: 2.2,
                        bgcolor: `${activeColor}${isDark ? "1A" : "12"}`,
                        color: isDark ? "#F8FAFC" : "#0F172A",
                        border: `1px solid ${activeColor}${isDark ? "44" : "38"}`,
                      }}
                    />
                  ))}
                </Box>
              </TiltSpotlightCard>
            </motion.div>
          ) : (
            <motion.div
              key="all-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <Grid container spacing={2.5}>
                {SKILL_CATEGORIES.map((cat, idx) => {
                  const catColor = getAccent(cat.accent, isDark);
                  return (
                    <Grid item xs={12} sm={6} md={4} key={cat.id}>
                      <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                          duration: 0.45,
                          delay: (idx % 3) * 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{ height: "100%" }}
                      >
                        <TiltSpotlightCard
                          accent={cat.accent}
                          intensity={2.5}
                          sx={{
                            p: 2.7,
                            borderTop: `3px solid ${catColor}`,
                            background: isDark
                              ? "linear-gradient(145deg, rgba(15,20,32,0.96), rgba(15,20,32,0.88))"
                              : "linear-gradient(145deg, #FFFFFF 0%, #FFF7ED 100%)",
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              mb: 1.5,
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1.1,
                              }}
                            >
                              <Box
                                sx={{
                                  width: 10,
                                  height: 10,
                                  borderRadius: "50%",
                                  bgcolor: catColor,
                                  boxShadow: isDark
                                    ? `0 0 10px ${catColor}`
                                    : "none",
                                  flexShrink: 0,
                                }}
                              />
                              <Typography
                                sx={{
                                  fontFamily: "'Space Grotesk', sans-serif",
                                  fontWeight: 700,
                                  fontSize: "1.04rem",
                                  color: isDark ? "#F8FAFC" : "#0F172A",
                                }}
                              >
                                {cat.fullTitle}
                              </Typography>
                            </Box>
                            <Typography
                              sx={{
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: "0.74rem",
                                fontWeight: 700,
                                color: isDark ? "#94A3B8" : "#64748B",
                              }}
                            >
                              {String(cat.skills.length).padStart(2, "0")}
                            </Typography>
                          </Box>

                          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                            {cat.skills.map((skill) => (
                              <Chip
                                key={skill}
                                label={skill}
                                size="small"
                                sx={{
                                  fontFamily: "'JetBrains Mono', monospace",
                                  fontSize: "0.74rem",
                                  fontWeight: 600,
                                  bgcolor: `${catColor}${isDark ? "16" : "10"}`,
                                  color: isDark ? "#E2E8F0" : "#0F172A",
                                  border: `1px solid ${catColor}${
                                    isDark ? "36" : "30"
                                  }`,
                                  transition: "background 0.2s ease",
                                  "&:hover": {
                                    bgcolor: `${catColor}${isDark ? "2A" : "1F"}`,
                                  },
                                }}
                              />
                            ))}
                          </Box>
                        </TiltSpotlightCard>
                      </motion.div>
                    </Grid>
                  );
                })}
              </Grid>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </Box>
  );
}

export default Skills;
