import React from "react";
import {
  Container,
  Typography,
  Grid,
  useTheme,
  Box,
  Button,
  IconButton,
  Stack,
} from "@mui/material";
import { motion } from "framer-motion";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import { PERSONAL_INFO } from "../data/resumeData";
import CipherText from "../components/motion/CipherText";
import MagneticButton from "../components/motion/MagneticButton";
import SystemOrbit from "../components/motion/SystemOrbit";
import CountUpNumber from "../components/motion/CountUpNumber";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

function Home({ onExploreProjects, onContact }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      id="home"
      sx={{
        minHeight: { xs: "auto", md: "94vh" },
        display: "flex",
        alignItems: "center",
        pt: { xs: 13, md: 12 },
        pb: { xs: 8, md: 8 },
        position: "relative",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 6, md: 5 }} alignItems="center">
          {/* Left Column: Editorial Hero */}
          <Grid item xs={12} md={6}>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Status Badge */}
              <motion.div variants={fadeUp}>
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 1,
                    px: 1.8,
                    py: 0.65,
                    mb: 2.5,
                    borderRadius: "999px",
                    border: `1px solid ${
                      isDark
                        ? "rgba(16,185,129,0.35)"
                        : "rgba(16,185,129,0.4)"
                    }`,
                    bgcolor: isDark
                      ? "rgba(16,185,129,0.1)"
                      : "rgba(16,185,129,0.08)",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.74rem",
                    fontWeight: 600,
                    color: isDark ? "#34D399" : "#047857",
                  }}
                >
                  <Box
                    component={motion.span}
                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0.45, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: "#10B981",
                      boxShadow: "0 0 10px #10B981",
                    }}
                  />
                  Open to Senior Full Stack &amp; MERN Roles
                </Box>
              </motion.div>

              {/* Name Display */}
              <motion.div variants={fadeUp}>
                <Typography
                  variant="h1"
                  sx={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: { xs: "2.5rem", sm: "3.3rem", md: "3.7rem" },
                    lineHeight: 1.06,
                    letterSpacing: "-0.035em",
                    mb: 1.6,
                    color: isDark ? "#F8FAFC" : "#0F172A",
                  }}
                >
                  {PERSONAL_INFO.firstName}
                  <Box
                    component="span"
                    sx={{
                      display: "block",
                      background: isDark
                        ? "linear-gradient(95deg, #22D3EE 0%, #8B5CF6 55%, #F5B041 100%)"
                        : "linear-gradient(95deg, #0E7490 0%, #6D28D9 60%, #B45309 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {PERSONAL_INFO.lastName}
                  </Box>
                </Typography>
              </motion.div>

              {/* Cipher Decode Role */}
              <motion.div variants={fadeUp}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.2,
                    mb: 2.5,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: { xs: "0.95rem", sm: "1.1rem" },
                    fontWeight: 600,
                    color: isDark ? "#22D3EE" : "#1D4ED8",
                  }}
                >
                  <Box component="span" sx={{ opacity: 0.65 }}>
                    &gt;_
                  </Box>
                  <CipherText items={PERSONAL_INFO.roles} intervalMs={3100} />
                </Box>
              </motion.div>

              {/* Concise Summary */}
              <motion.div variants={fadeUp}>
                <Typography
                  variant="body1"
                  sx={{
                    color: isDark
                      ? "rgba(203,213,225,0.88)"
                      : "rgba(51,65,85,0.92)",
                    fontSize: { xs: "0.98rem", md: "1.06rem" },
                    lineHeight: 1.7,
                    mb: 2.6,
                    maxWidth: 540,
                  }}
                >
                  Building scalable <strong>React.js</strong>,{" "}
                  <strong>Next.js</strong>, <strong>Node.js</strong>,{" "}
                  <strong>Express.js</strong>, <strong>MongoDB</strong> &amp;{" "}
                  <strong>TypeScript</strong> platforms — accelerated with{" "}
                  <strong>AI agents (Claude &amp; Cursor)</strong>, clean
                  architecture, and performance-first engineering.
                </Typography>
              </motion.div>

              {/* Highlight lines */}
              <motion.div variants={fadeUp}>
                <Stack spacing={0.9} sx={{ mb: 3.4 }}>
                  {PERSONAL_INFO.coreHighlights.slice(0, 3).map((item, i) => (
                    <Stack
                      key={i}
                      direction="row"
                      spacing={1.1}
                      alignItems="flex-start"
                    >
                      <CheckCircleRoundedIcon
                        sx={{
                          fontSize: 18,
                          mt: "3px",
                          color: isDark ? "#22D3EE" : "#1D4ED8",
                        }}
                      />
                      <Typography
                        variant="body2"
                        sx={{
                          color: isDark ? "#CBD5E1" : "#334155",
                          lineHeight: 1.5,
                        }}
                      >
                        {item}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </motion.div>

              {/* Magnetic CTAs */}
              <motion.div variants={fadeUp}>
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: 1.8,
                    mb: 3.5,
                  }}
                >
                  <MagneticButton>
                    <Button
                      variant="contained"
                      endIcon={<ArrowForwardRoundedIcon />}
                      onClick={onExploreProjects}
                      sx={{
                        px: 3,
                        py: 1.25,
                        borderRadius: "14px",
                        textTransform: "none",
                        fontWeight: 700,
                        fontSize: "0.95rem",
                        color: isDark ? "#07080D" : "#FFFFFF",
                        background: isDark
                          ? "linear-gradient(135deg, #22D3EE 0%, #38BDF8 100%)"
                          : "linear-gradient(135deg, #1D4ED8 0%, #6D28D9 100%)",
                        boxShadow: isDark
                          ? "0 10px 28px rgba(34,211,238,0.32)"
                          : "0 10px 24px rgba(29,78,216,0.28)",
                        "&:hover": {
                          background: isDark
                            ? "linear-gradient(135deg, #67E8F9 0%, #22D3EE 100%)"
                            : "linear-gradient(135deg, #1E40AF 0%, #5B21B6 100%)",
                        },
                      }}
                    >
                      View Projects
                    </Button>
                  </MagneticButton>

                  <MagneticButton>
                    <Button
                      variant="outlined"
                      startIcon={<DownloadRoundedIcon />}
                      href={PERSONAL_INFO.resumePath}
                      download={PERSONAL_INFO.resumeDownloadName}
                      sx={{
                        px: 2.6,
                        py: 1.2,
                        borderRadius: "14px",
                        textTransform: "none",
                        fontWeight: 600,
                        fontSize: "0.95rem",
                        borderColor: isDark
                          ? "rgba(148,163,184,0.35)"
                          : "rgba(15,23,42,0.22)",
                        color: isDark ? "#F8FAFC" : "#0F172A",
                        bgcolor: isDark
                          ? "rgba(255,255,255,0.03)"
                          : "rgba(255,255,255,0.75)",
                        "&:hover": {
                          borderColor: isDark ? "#22D3EE" : "#1D4ED8",
                          bgcolor: isDark
                            ? "rgba(34,211,238,0.08)"
                            : "rgba(29,78,216,0.06)",
                        },
                      }}
                    >
                      Download Resume
                    </Button>
                  </MagneticButton>

                  <Box sx={{ display: "flex", gap: 0.6 }}>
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
                        label: "Email",
                        onClick: onContact,
                        icon: <EmailRoundedIcon fontSize="small" />,
                      },
                    ].map((s) => (
                      <MagneticButton key={s.label} strength={0.35}>
                        <IconButton
                          aria-label={s.label}
                          href={s.href}
                          target={s.href ? "_blank" : undefined}
                          rel={s.href ? "noopener noreferrer" : undefined}
                          onClick={s.onClick}
                          sx={{
                            border: `1px solid ${
                              isDark
                                ? "rgba(148,163,184,0.2)"
                                : "rgba(15,23,42,0.14)"
                            }`,
                            color: isDark ? "#E2E8F0" : "#0F172A",
                            bgcolor: isDark
                              ? "rgba(255,255,255,0.04)"
                              : "rgba(255,255,255,0.8)",
                            "&:hover": {
                              color: isDark ? "#22D3EE" : "#1D4ED8",
                              borderColor: isDark ? "#22D3EE" : "#1D4ED8",
                            },
                          }}
                        >
                          {s.icon}
                        </IconButton>
                      </MagneticButton>
                    ))}
                  </Box>
                </Box>
              </motion.div>

              {/* Animated Count-Up Telemetry Stats */}
              <motion.div variants={fadeUp}>
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "repeat(2, 1fr)",
                      sm: "repeat(4, 1fr)",
                    },
                    gap: 1.5,
                    p: 2,
                    borderRadius: "18px",
                    bgcolor: isDark
                      ? "rgba(15, 20, 32, 0.9)"
                      : "#FFFFFF",
                    border: `1px solid ${
                      isDark
                        ? "rgba(148,163,184,0.18)"
                        : "#E2E8F0"
                    }`,
                    boxShadow: isDark
                      ? "0 12px 30px rgba(0,0,0,0.35)"
                      : "0 1px 3px rgba(15,23,42,0.05), 0 10px 26px -10px rgba(15,23,42,0.1)",
                  }}
                >
                  {PERSONAL_INFO.quickStats.map((stat) => (
                    <Box key={stat.label} sx={{ textAlign: "center" }}>
                      <Typography
                        sx={{
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontWeight: 700,
                          fontSize: { xs: "1.5rem", sm: "1.7rem" },
                          lineHeight: 1.1,
                          color: isDark ? "#22D3EE" : "#0E7490",
                        }}
                      >
                        <CountUpNumber
                          value={stat.value}
                          suffix={stat.suffix}
                        />
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: isDark ? "#94A3B8" : "#475569",
                          fontSize: "0.74rem",
                          fontWeight: 600,
                        }}
                      >
                        {stat.label}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </motion.div>
            </motion.div>
          </Grid>

          {/* Right Column: Interactive Full-Stack System Orbit */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SystemOrbit />
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default Home;
