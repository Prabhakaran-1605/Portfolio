import React, { useState } from "react";
import {
  Container,
  Typography,
  Grid,
  Box,
  Chip,
  Button,
  Stack,
  useTheme,
} from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";
import GitHubIcon from "@mui/icons-material/GitHub";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import { PROJECTS } from "../data/resumeData";
import SectionHeader from "../components/motion/SectionHeader";
import TiltSpotlightCard from "../components/motion/TiltSpotlightCard";
import { getAccent } from "../theme/accent";

const FILTERS = ["All", "Personal", "Work Platforms"];

function Projects() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [filter, setFilter] = useState("All");

  const visibleProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <Box id="projects" sx={{ py: { xs: 8, md: 11 }, position: "relative" }}>
      <Container maxWidth="lg">
        <SectionHeader
          index="03"
          eyebrow="Featured Projects"
          title="Production Platforms & Live Builds"
          subtitle="Highlighting serverless contact automation and full-stack platforms delivered in production."
        />

        {/* Shared-element Filter Tabs */}
        <Box sx={{ display: "flex", justifyContent: "center", mb: 5 }}>
          <Box
            sx={{
              display: "inline-flex",
              p: 0.6,
              borderRadius: "999px",
              bgcolor: isDark ? "#0F1420" : "#FFFFFF",
              border: `1px solid ${
                isDark ? "rgba(148,163,184,0.2)" : "#CBD5E1"
              }`,
              boxShadow: isDark
                ? "0 8px 22px rgba(0,0,0,0.35)"
                : "0 4px 14px rgba(15,23,42,0.06)",
            }}
          >
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <Box
                  key={item}
                  component="button"
                  type="button"
                  onClick={() => setFilter(item)}
                  sx={{
                    all: "unset",
                    position: "relative",
                    cursor: "pointer",
                    px: { xs: 1.8, sm: 2.5 },
                    py: 0.85,
                    borderRadius: "999px",
                    fontSize: "0.88rem",
                    fontWeight: active ? 700 : 600,
                    fontFamily: "'Space Grotesk', sans-serif",
                    color: active
                      ? isDark
                        ? "#07080D"
                        : "#FFFFFF"
                      : isDark
                      ? "#CBD5E1"
                      : "#334155",
                    transition: "color 0.25s ease",
                  }}
                >
                  {active && (
                    <motion.div
                      layoutId="projectFilterActive"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: 999,
                        background: isDark
                          ? "linear-gradient(135deg, #22D3EE, #8B5CF6)"
                          : "linear-gradient(135deg, #0E7490, #6D28D9)",
                        zIndex: 0,
                      }}
                    />
                  )}
                  <Box component="span" sx={{ position: "relative", zIndex: 1 }}>
                    {item}
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>

        {/* Project Cards */}
        <Grid container spacing={3}>
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const pColor = getAccent(project.accent, isDark);

              return (
                <Grid
                  item
                  xs={12}
                  md={6}
                  key={project.id}
                >
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ height: "100%" }}
                  >
                    <TiltSpotlightCard
                      accent={project.accent}
                      intensity={2}
                      sx={{ p: { xs: 2.8, sm: 3.6 } }}
                    >
                      <Grid
                        container
                        spacing={3}
                        alignItems="flex-start"
                        sx={{ flexGrow: 1 }}
                      >
                        <Grid
                          item
                          xs={12}
                          md={12}
                        >
                          {project.image && (
                            <Box
                              sx={{
                                width: "100%",
                                height: {
                                  xs: "190px",
                                  sm: "230px",
                                  md: "250px",
                                  lg: "280px",
                                },
                                mb: 2.2,
                                overflow: "hidden",
                                borderRadius: "14px",
                                border: `1px solid ${
                                  isDark
                                    ? "rgba(148,163,184,0.22)"
                                    : "rgba(148,163,184,0.42)"
                                }`,
                                bgcolor: isDark ? "#090D16" : "#F8FAFC",
                              }}
                            >
                              <Box
                                component="img"
                                src={project.image}
                                alt={`${project.title} screenshot`}
                                loading="lazy"
                                sx={{
                                  width: "100%",
                                  height: "100%",
                                  display: "block",
                                  objectFit: "cover",
                                  objectPosition: "top",
                                }}
                              />
                            </Box>
                          )}
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1.2,
                              mb: 1.4,
                              flexWrap: "wrap",
                            }}
                          >
                            <Chip
                              label={project.category}
                              size="small"
                              sx={{
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: "0.72rem",
                                fontWeight: 700,
                                bgcolor: `${pColor}${isDark ? "1C" : "12"}`,
                                color: pColor,
                                border: `1px solid ${pColor}${isDark ? "44" : "3A"}`,
                              }}
                            />
                            {project.impactStat && (
                              <Chip
                                icon={
                                  <BoltRoundedIcon
                                    sx={{
                                      fontSize: "15px !important",
                                      color: isDark
                                        ? "#FCD34D !important"
                                        : "#B45309 !important",
                                    }}
                                  />
                                }
                                label={`${project.impactStat.value} ${project.impactStat.label}`}
                                size="small"
                                sx={{
                                  fontFamily: "'JetBrains Mono', monospace",
                                  fontSize: "0.72rem",
                                  fontWeight: 700,
                                  bgcolor: isDark
                                    ? "rgba(245,176,65,0.16)"
                                    : "rgba(180,83,9,0.1)",
                                  color: isDark ? "#FCD34D" : "#92400E",
                                  border: `1px solid ${
                                    isDark
                                      ? "rgba(245,176,65,0.38)"
                                      : "rgba(180,83,9,0.3)"
                                  }`,
                                }}
                              />
                            )}
                          </Box>

                          <Typography
                            sx={{
                              fontFamily: "'Space Grotesk', sans-serif",
                              fontWeight: 700,
                              fontSize: { xs: "1.3rem", sm: "1.55rem" },
                              lineHeight: 1.25,
                              color: isDark ? "#F8FAFC" : "#0F172A",
                              mb: 0.5,
                            }}
                          >
                            {project.title}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              fontFamily: "'JetBrains Mono', monospace",
                              fontSize: "0.8rem",
                              fontWeight: 600,
                              color: pColor,
                              mb: 1.8,
                            }}
                          >
                            {project.subtitle}
                          </Typography>

                          <Typography
                            variant="body2"
                            sx={{
                              color: isDark ? "#E2E8F0" : "#1E293B",
                              fontSize: "0.95rem",
                              lineHeight: 1.7,
                              mb: 2,
                            }}
                          >
                            {project.description}
                          </Typography>

                          <Stack spacing={1} sx={{ mb: 2.5 }}>
                            {project.bullets.map((b, bIdx) => (
                              <Box
                                key={bIdx}
                                sx={{
                                  display: "flex",
                                  alignItems: "flex-start",
                                  gap: 1,
                                }}
                              >
                                <CheckRoundedIcon
                                  sx={{
                                    fontSize: 18,
                                    mt: "3px",
                                    color: pColor,
                                    flexShrink: 0,
                                  }}
                                />
                                <Typography
                                  variant="body2"
                                  sx={{
                                    color: isDark ? "#CBD5E1" : "#334155",
                                    fontSize: "0.9rem",
                                    lineHeight: 1.6,
                                  }}
                                >
                                  {b}
                                </Typography>
                              </Box>
                            ))}
                          </Stack>

                          <Box
                            sx={{
                              display: "flex",
                              flexWrap: "wrap",
                              gap: 0.85,
                              mb: project.links ? 2.6 : 0,
                            }}
                          >
                            {project.stack.map((tech) => (
                              <Chip
                                key={tech}
                                label={tech}
                                size="small"
                                sx={{
                                  fontFamily: "'JetBrains Mono', monospace",
                                  fontSize: "0.74rem",
                                  fontWeight: 600,
                                  bgcolor: isDark
                                    ? "rgba(255,255,255,0.07)"
                                    : "#F1F5F9",
                                  color: isDark ? "#E2E8F0" : "#0F172A",
                                  border: isDark ? "none" : "1px solid #CBD5E1",
                                }}
                              />
                            ))}
                          </Box>

                          {project.links && (
                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
                              <Button
                                size="small"
                                variant="outlined"
                                startIcon={<GitHubIcon fontSize="small" />}
                                href={project.links.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                sx={{
                                  borderRadius: "10px",
                                  textTransform: "none",
                                  fontWeight: 600,
                                  px: 2.2,
                                  py: 0.85,
                                  color: isDark ? "#E2E8F0" : "#0F172A",
                                  borderColor: isDark
                                    ? "rgba(148,163,184,0.34)"
                                    : "#94A3B8",
                                }}
                              >
                                Source Code
                              </Button>
                            </Box>
                          )}
                        </Grid>

                      </Grid>
                    </TiltSpotlightCard>
                  </motion.div>
                </Grid>
              );
            })}
          </AnimatePresence>
        </Grid>
      </Container>
    </Box>
  );
}

export default Projects;
