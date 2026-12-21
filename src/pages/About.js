import React from "react";
import {
  Container,
  Typography,
  Box,
  Grid,
  Button,
  Chip,
  Divider,
  IconButton,
  Stack,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import TerminalRoundedIcon from "@mui/icons-material/TerminalRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import SpeedRoundedIcon from "@mui/icons-material/SpeedRounded";
import LayersRoundedIcon from "@mui/icons-material/LayersRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import WorkOutlineRoundedIcon from "@mui/icons-material/WorkOutlineRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import profileImage from "../assets/profile.jpg";
import { PERSONAL_INFO } from "../data/resumeData";
import SectionHeader from "../components/motion/SectionHeader";
import TiltSpotlightCard from "../components/motion/TiltSpotlightCard";
import { getAccent } from "../theme/accent";

const PILLARS = [
  {
    icon: <LayersRoundedIcon />,
    title: "Clean Architecture",
    text: "Modular React, Next.js & MERN codebases built for long-term scalability and maintainability.",
    accent: "#22D3EE",
  },
  {
    icon: <SpeedRoundedIcon />,
    title: "Performance First",
    text: "Code splitting, lazy loading, memoization, rendering optimization, and Lighthouse tuning.",
    accent: "#10B981",
  },
  {
    icon: <AutoAwesomeRoundedIcon />,
    title: "AI-Augmented Velocity",
    text: "Leveraging Claude, Cursor, LangChain & vector workflows to accelerate delivery and debugging.",
    accent: "#8B5CF6",
  },
  {
    icon: <TerminalRoundedIcon />,
    title: "Full-Stack Ownership",
    text: "From pixel-accurate, accessible UIs to REST/GraphQL APIs, RBAC auth, MongoDB & PostgreSQL.",
    accent: "#F59E0B",
  },
];

function About() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box id="about" sx={{ py: { xs: 8, md: 11 }, position: "relative" }}>
      <Container maxWidth="lg">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Engineering Scalable Web Systems with Craft & Precision"
          subtitle="Full Stack Developer | MERN Stack Developer — 4 years of production delivery across EdTech and enterprise FinOps."
        />

        <Grid container spacing={{ xs: 4, md: 5 }} alignItems="stretch">
          {/* Portrait Card */}
          <Grid item xs={12} md={4}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{ height: "100%" }}
            >
              <TiltSpotlightCard
                accent="#22D3EE"
                sx={{
                  p: 2.5,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    borderRadius: "16px",
                    overflow: "hidden",
                    mb: 2.2,
                    border: `1px solid ${
                      isDark
                        ? "rgba(34,211,238,0.28)"
                        : "rgba(29,78,216,0.18)"
                    }`,
                  }}
                >
                  <Box
                    component="img"
                    src={profileImage}
                    alt={PERSONAL_INFO.name}
                    sx={{
                      width: "100%",
                      height: { xs: 280, sm: 320, md: 300 },
                      objectFit: "cover",
                      objectPosition: "top",
                      display: "block",
                      transition: "transform 0.6s ease",
                      "&:hover": { transform: "scale(1.04)" },
                    }}
                  />
                  {/* Subtle gradient fade at bottom of portrait */}
                  <Box
                    sx={{
                      position: "absolute",
                      inset: "auto 0 0 0",
                      height: 80,
                      background: isDark
                        ? "linear-gradient(to top, rgba(15,19,30,0.85), transparent)"
                        : "linear-gradient(to top, rgba(15,23,42,0.55), transparent)",
                    }}
                  />
                </Box>

                <Typography
                  sx={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.2rem",
                    color: isDark ? "#F8FAFC" : "#0F172A",
                  }}
                >
                  {PERSONAL_INFO.name}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    color: isDark ? "#22D3EE" : "#0E7490",
                    mt: 0.4,
                    mb: 1.8,
                  }}
                >
                  {PERSONAL_INFO.roleTitle}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: 0.8,
                    mb: 2.2,
                  }}
                >
                  {["4 Yrs Exp", "MERN & Next.js", "AI Workflows"].map((tag) => (
                    <Chip
                      key={tag}
                      label={tag}
                      size="small"
                      sx={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.72rem",
                        fontWeight: 600,
                        bgcolor: isDark
                          ? "rgba(255,255,255,0.06)"
                          : "#F1F5F9",
                        color: isDark ? "#E2E8F0" : "#0F172A",
                        border: isDark ? "none" : "1px solid #CBD5E1",
                      }}
                    />
                  ))}
                </Box>

                {/* Quick Profile Snapshot (fills desktop card space cleanly) */}
                <Box
                  sx={{
                    width: "100%",
                    flexGrow: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    textAlign: "left",
                    p: 2,
                    mb: 2.2,
                    borderRadius: "14px",
                    bgcolor: isDark ? "rgba(255,255,255,0.035)" : "#F8FAFC",
                    border: `1px solid ${
                      isDark ? "rgba(148,163,184,0.14)" : "#E2E8F0"
                    }`,
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: isDark ? "#22D3EE" : "#0E7490",
                      mb: 1.4,
                    }}
                  >
                    Quick Snapshot
                  </Typography>

                  <Stack spacing={1.25}>
                    {[
                      {
                        icon: <WorkOutlineRoundedIcon sx={{ fontSize: 17 }} />,
                        label: "Recent Role",
                        value: "Senior SWE • KodeAstra",
                      },
                      {
                        icon: <SchoolRoundedIcon sx={{ fontSize: 17 }} />,
                        label: "Education",
                        value: "B.E. • PSG Tech (7.19)",
                      },
                      {
                        icon: <EmailRoundedIcon sx={{ fontSize: 17 }} />,
                        label: "Email",
                        value: PERSONAL_INFO.email,
                        href: `mailto:${PERSONAL_INFO.email}`,
                      },
                      {
                        icon: <PhoneRoundedIcon sx={{ fontSize: 17 }} />,
                        label: "Phone",
                        value: PERSONAL_INFO.phone,
                        href: PERSONAL_INFO.phoneHref,
                      },
                    ].map((row) => (
                      <Box
                        key={row.label}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.2,
                        }}
                      >
                        <Box
                          sx={{
                            width: 30,
                            height: 30,
                            borderRadius: "9px",
                            display: "grid",
                            placeItems: "center",
                            flexShrink: 0,
                            bgcolor: isDark
                              ? "rgba(34,211,238,0.12)"
                              : "rgba(14,116,144,0.1)",
                            color: isDark ? "#22D3EE" : "#0E7490",
                          }}
                        >
                          {row.icon}
                        </Box>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            sx={{
                              fontSize: "0.68rem",
                              fontFamily: "'JetBrains Mono', monospace",
                              color: isDark ? "#94A3B8" : "#64748B",
                              lineHeight: 1.15,
                            }}
                          >
                            {row.label}
                          </Typography>
                          {row.href ? (
                            <Typography
                              component="a"
                              href={row.href}
                              sx={{
                                display: "block",
                                fontSize: "0.82rem",
                                fontWeight: 600,
                                color: isDark ? "#F1F5F9" : "#0F172A",
                                textDecoration: "none",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                                "&:hover": {
                                  color: isDark ? "#22D3EE" : "#0E7490",
                                },
                              }}
                            >
                              {row.value}
                            </Typography>
                          ) : (
                            <Typography
                              sx={{
                                fontSize: "0.82rem",
                                fontWeight: 600,
                                color: isDark ? "#F1F5F9" : "#0F172A",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {row.value}
                            </Typography>
                          )}
                        </Box>
                      </Box>
                    ))}
                  </Stack>

                  <Divider
                    sx={{
                      my: 1.5,
                      borderColor: isDark
                        ? "rgba(148,163,184,0.14)"
                        : "#E2E8F0",
                    }}
                  />

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      gap: 1,
                    }}
                  >
                    {[
                      {
                        label: "GitHub",
                        href: PERSONAL_INFO.links.github,
                        icon: <GitHubIcon fontSize="small" />,
                      },
                      {
                        label: "LinkedIn",
                        href: PERSONAL_INFO.links.linkedin,
                        icon: <LinkedInIcon fontSize="small" />,
                      },
                      {
                        label: "Live Portfolio",
                        href: PERSONAL_INFO.links.portfolio,
                        icon: <LanguageRoundedIcon fontSize="small" />,
                      },
                    ].map((social) => (
                      <IconButton
                        key={social.label}
                        aria-label={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="small"
                        sx={{
                          width: 36,
                          height: 36,
                          borderRadius: "10px",
                          color: isDark ? "#E2E8F0" : "#0F172A",
                          bgcolor: isDark
                            ? "rgba(255,255,255,0.05)"
                            : "#FFFFFF",
                          border: `1px solid ${
                            isDark ? "rgba(148,163,184,0.2)" : "#CBD5E1"
                          }`,
                          "&:hover": {
                            color: isDark ? "#22D3EE" : "#0E7490",
                            borderColor: isDark ? "#22D3EE" : "#0E7490",
                          },
                        }}
                      >
                        {social.icon}
                      </IconButton>
                    ))}
                  </Box>
                </Box>

                <Button
                  variant="contained"
                  fullWidth
                  startIcon={<DownloadRoundedIcon />}
                  href={PERSONAL_INFO.resumePath}
                  download={PERSONAL_INFO.resumeDownloadName}
                  sx={{
                    py: 1.2,
                    borderRadius: "12px",
                    textTransform: "none",
                    fontWeight: 700,
                    color: isDark ? "#111827" : "#FFFFFF",
                    bgcolor: isDark ? "#D97706" : "#9A3412",
                    "&:hover": {
                      bgcolor: isDark ? "#F59E0B" : "#7C2D12",
                    },
                  }}
                >
                  Download Resume PDF
                </Button>
              </TiltSpotlightCard>
            </motion.div>
          </Grid>

          {/* Summary + Pillars */}
          <Grid item xs={12} md={8}>
            <Box
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                gap: 3,
              }}
            >
              {/* Full Resume Professional Summary */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltSpotlightCard accent="#8B5CF6" intensity={3} sx={{ p: { xs: 2.8, sm: 3.5 } }}>
                  <Typography
                    sx={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.75rem",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      fontWeight: 700,
                      color: isDark ? "#A78BFA" : "#6D28D9",
                      mb: 1.4,
                    }}
                  >
                    ▸ Professional Summary
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: isDark ? "#E2E8F0" : "#1E293B",
                      fontSize: { xs: "0.96rem", sm: "1.02rem" },
                      lineHeight: 1.82,
                    }}
                  >
                    {PERSONAL_INFO.summary}
                  </Typography>
                </TiltSpotlightCard>
              </motion.div>

              {/* 4 Engineering Pillars */}
              <Grid container spacing={2.2} sx={{ flexGrow: 1 }}>
                {PILLARS.map((pillar, idx) => (
                  <Grid item xs={12} sm={6} key={pillar.title}>
                    <motion.div
                      initial={{ opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.55,
                        delay: idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{ height: "100%" }}
                    >
                      <TiltSpotlightCard
                        accent={pillar.accent}
                        intensity={3}
                        sx={{ p: 2.6 }}
                      >
                        {(() => {
                          const pColor = getAccent(pillar.accent, isDark);
                          return (
                            <>
                              <Box
                                sx={{
                                  width: 44,
                                  height: 44,
                                  borderRadius: "12px",
                                  display: "grid",
                                  placeItems: "center",
                                  mb: 1.6,
                                  bgcolor: `${pColor}${isDark ? "1A" : "12"}`,
                                  color: pColor,
                                  border: `1px solid ${pColor}${isDark ? "44" : "38"}`,
                                }}
                              >
                                {pillar.icon}
                              </Box>
                              <Typography
                                sx={{
                                  fontFamily: "'Space Grotesk', sans-serif",
                                  fontWeight: 700,
                                  fontSize: "1.06rem",
                                  mb: 0.6,
                                  color: isDark ? "#F8FAFC" : "#0F172A",
                                }}
                              >
                                {pillar.title}
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{
                                  color: isDark ? "#CBD5E1" : "#334155",
                                  lineHeight: 1.65,
                                }}
                              >
                                {pillar.text}
                              </Typography>
                            </>
                          );
                        })()}
                      </TiltSpotlightCard>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default About;
