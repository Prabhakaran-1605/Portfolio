import React, { useRef } from "react";
import {
  Container,
  Typography,
  Box,
  Grid,
  Chip,
  Avatar,
  Stack,
  useTheme,
} from "@mui/material";
import { motion, useScroll, useTransform } from "framer-motion";
import WorkOutlineRoundedIcon from "@mui/icons-material/WorkOutlineRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import CalendarTodayRoundedIcon from "@mui/icons-material/CalendarTodayRounded";
import ArrowRightRoundedIcon from "@mui/icons-material/ArrowRightRounded";
import psgLogo from "../assets/PSG_College_of_Technology_logo.jpeg";
import vedhhaLogo from "../assets/vvks_logo.jpeg";
import stPaulsLogo from "../assets/pauls_logo.jpeg";
import infolobLogo from "../assets/infolob_logo.jpeg";
import { WORK_EXPERIENCE, EDUCATION } from "../data/resumeData";
import SectionHeader from "../components/motion/SectionHeader";
import TiltSpotlightCard from "../components/motion/TiltSpotlightCard";
import { getAccent } from "../theme/accent";

const EDU_LOGOS = {
  psg: psgLogo,
  hsc: vedhhaLogo,
  sslc: stPaulsLogo,
};

function Experience() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const timelineRef = useRef(null);

  // Scroll-linked luminous spine that draws downward as you scroll through experience
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Box id="experience" sx={{ py: { xs: 8, md: 11 }, position: "relative" }}>
      <Container maxWidth="lg">
        <SectionHeader
          index="02"
          eyebrow="Experience & Education"
          title="Career Journey & Academic Foundation"
          subtitle="Proven delivery as Senior Software Engineer across multi-portal EdTech and enterprise Cloud FinOps platforms."
        />

        {/* Scroll-Linked Work Experience Spine */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 3.5 }}>
          <WorkOutlineRoundedIcon
            sx={{ color: isDark ? "#22D3EE" : "#1D4ED8" }}
          />
          <Typography
            sx={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "1.35rem",
              color: isDark ? "#F8FAFC" : "#0F172A",
            }}
          >
            Work Experience
          </Typography>
        </Box>

        <Box ref={timelineRef} sx={{ position: "relative", pl: { xs: 3.5, md: 5 }, mb: 8 }}>
          {/* Background track rail */}
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              left: { xs: 10, md: 15 },
              top: 12,
              bottom: 12,
              width: "2px",
              bgcolor: isDark
                ? "rgba(148,163,184,0.18)"
                : "rgba(15,23,42,0.14)",
              borderRadius: "999px",
            }}
          />

          {/* Growing scroll-linked luminous rail */}
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              left: { xs: 10, md: 15 },
              top: 12,
              bottom: 12,
              width: "2px",
            }}
          >
            <motion.div
              style={{
                scaleY: spineScaleY,
                transformOrigin: "top center",
                width: "100%",
                height: "100%",
                borderRadius: "999px",
                background: isDark
                  ? "linear-gradient(180deg, #22D3EE 0%, #8B5CF6 60%, #10B981 100%)"
                  : "linear-gradient(180deg, #1D4ED8 0%, #6D28D9 60%, #059669 100%)",
                boxShadow: isDark ? "0 0 14px rgba(34,211,238,0.65)" : "none",
              }}
            />
          </Box>

          <Stack spacing={4}>
            {WORK_EXPERIENCE.map((exp, idx) => {
              const eColor = getAccent(exp.accent, isDark);
              return (
              <Box key={exp.id} sx={{ position: "relative" }}>
                {/* Timeline node marker */}
                <Box
                  component={motion.div}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 20,
                    delay: idx * 0.1,
                  }}
                  sx={{
                    position: "absolute",
                    left: { xs: -26, md: -33 },
                    top: 26,
                    width: 18,
                    height: 18,
                    borderRadius: "50%",
                    bgcolor: isDark ? "#07080D" : "#F8FAFC",
                    border: `3px solid ${eColor}`,
                    boxShadow: isDark ? `0 0 16px ${eColor}88` : `0 0 0 4px ${eColor}1F`,
                    zIndex: 2,
                  }}
                />

                <motion.div
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <TiltSpotlightCard
                    accent={exp.accent}
                    intensity={2}
                    sx={{ p: { xs: 2.6, sm: 3.4, md: 4 } }}
                  >
                    {/* Header Row */}
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: { xs: "column", md: "row" },
                        justifyContent: "space-between",
                        alignItems: { xs: "flex-start", md: "flex-start" },
                        gap: 2,
                        mb: 2,
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        {exp.id === "infolob" ? (
                          <Avatar
                            src={infolobLogo}
                            alt={exp.company}
                            sx={{
                              width: 56,
                              height: 56,
                              borderRadius: "14px",
                              border: `1.5px solid ${eColor}55`,
                              bgcolor: "#fff",
                            }}
                          />
                        ) : (
                          <Box
                            sx={{
                              width: 56,
                              height: 56,
                              borderRadius: "14px",
                              display: "grid",
                              placeItems: "center",
                              fontFamily: "'Space Grotesk', sans-serif",
                              fontWeight: 700,
                              fontSize: "1.2rem",
                              color: "#FFFFFF",
                              background: `linear-gradient(135deg, ${eColor}, #6D28D9)`,
                              boxShadow: `0 8px 20px ${eColor}38`,
                              flexShrink: 0,
                            }}
                          >
                            KA
                          </Box>
                        )}
                        <Box>
                          <Typography
                            sx={{
                              fontFamily: "'Space Grotesk', sans-serif",
                              fontWeight: 700,
                              fontSize: { xs: "1.15rem", sm: "1.32rem" },
                              lineHeight: 1.25,
                              color: isDark ? "#F8FAFC" : "#0F172A",
                            }}
                          >
                            {exp.role}
                          </Typography>
                          <Typography
                            sx={{
                              fontWeight: 700,
                              fontSize: "0.96rem",
                              color: eColor,
                              mt: 0.3,
                            }}
                          >
                            {exp.company}
                          </Typography>
                        </Box>
                      </Box>

                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: { xs: "flex-start", md: "flex-end" },
                          gap: 0.6,
                        }}
                      >
                        <Chip
                          icon={
                            <CalendarTodayRoundedIcon
                              sx={{ fontSize: "14px !important", color: `${eColor} !important` }}
                            />
                          }
                          label={exp.period}
                          size="small"
                          sx={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: "0.74rem",
                            fontWeight: 600,
                            bgcolor: `${eColor}${isDark ? "1A" : "12"}`,
                            color: isDark ? "#F8FAFC" : "#0F172A",
                            border: `1px solid ${eColor}${isDark ? "44" : "3A"}`,
                          }}
                        />
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.4,
                            fontSize: "0.84rem",
                            fontWeight: 500,
                            color: isDark ? "#CBD5E1" : "#475569",
                          }}
                        >
                          <LocationOnRoundedIcon sx={{ fontSize: 16, color: eColor }} />
                          <span>{exp.location}</span>
                        </Box>
                      </Box>
                    </Box>

                    {/* Project Banner */}
                    <Box
                      sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: 1.2,
                        p: 1.6,
                        mb: 2.4,
                        borderRadius: "12px",
                        bgcolor: isDark
                          ? "rgba(255,255,255,0.04)"
                          : "#F1F5F9",
                        border: `1px solid ${
                          isDark
                            ? "rgba(148,163,184,0.14)"
                            : "#CBD5E1"
                        }`,
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "0.74rem",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                          color: eColor,
                        }}
                      >
                        Project
                      </Typography>
                      <Typography
                        sx={{
                          fontWeight: 700,
                          fontSize: "0.95rem",
                          color: isDark ? "#F1F5F9" : "#0F172A",
                        }}
                      >
                        {exp.project}
                      </Typography>
                      <Box sx={{ flexGrow: 1 }} />
                      <Chip
                        label={exp.badge}
                        size="small"
                        sx={{
                          fontSize: "0.72rem",
                          fontWeight: 600,
                          fontFamily: "'JetBrains Mono', monospace",
                          bgcolor: isDark
                            ? "rgba(255,255,255,0.08)"
                            : "#FFFFFF",
                          color: isDark ? "#E2E8F0" : "#1E293B",
                          border: isDark ? "none" : "1px solid #CBD5E1",
                        }}
                      />
                    </Box>

                    {/* Bullets */}
                    <Stack spacing={1.2} sx={{ mb: 2.6 }}>
                      {exp.highlights.map((bullet, bIdx) => (
                        <Box
                          key={bIdx}
                          sx={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: 0.8,
                          }}
                        >
                          <ArrowRightRoundedIcon
                            sx={{
                              color: eColor,
                              mt: "2px",
                              flexShrink: 0,
                            }}
                          />
                          <Typography
                            variant="body2"
                            sx={{
                              color: isDark ? "#E2E8F0" : "#1E293B",
                              fontSize: "0.95rem",
                              lineHeight: 1.68,
                            }}
                          >
                            {bullet}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>

                    {/* Stack Pills */}
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.85 }}>
                      {exp.stack.map((tech) => (
                        <Chip
                          key={tech}
                          label={tech}
                          size="small"
                          sx={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: "0.74rem",
                            fontWeight: 600,
                            bgcolor: `${eColor}${isDark ? "16" : "10"}`,
                            color: isDark ? "#E2E8F0" : "#0F172A",
                            border: `1px solid ${eColor}${isDark ? "3A" : "33"}`,
                          }}
                        />
                      ))}
                    </Box>
                  </TiltSpotlightCard>
                </motion.div>
              </Box>
            );
            })}
          </Stack>
        </Box>

        {/* Education Grid */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 3 }}>
          <SchoolRoundedIcon sx={{ color: isDark ? "#F5B041" : "#B45309" }} />
          <Typography
            sx={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "1.35rem",
              color: isDark ? "#F8FAFC" : "#0F172A",
            }}
          >
            Education
          </Typography>
        </Box>

        <Grid container spacing={2.5}>
          {EDUCATION.map((edu, idx) => (
            <Grid item xs={12} md={edu.primary ? 6 : 3} key={edu.id}>
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                style={{ height: "100%" }}
              >
                <TiltSpotlightCard
                  accent={edu.primary ? "#F5B041" : "#64748B"}
                  intensity={4}
                  sx={{ p: 2.6, display: "flex", flexDirection: "column" }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1.6 }}>
                    <Avatar
                      src={EDU_LOGOS[edu.id]}
                      alt={edu.institution}
                      sx={{
                        width: edu.primary ? 62 : 48,
                        height: edu.primary ? 62 : 48,
                        border: `1.5px solid ${
                          edu.primary
                            ? "rgba(245,176,65,0.55)"
                            : "rgba(148,163,184,0.25)"
                        }`,
                        bgcolor: "#fff",
                      }}
                    />
                    <Box>
                      <Typography
                        sx={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          color: edu.primary
                            ? isDark
                              ? "#F5B041"
                              : "#D97706"
                            : isDark
                            ? "#94A3B8"
                            : "#64748B",
                        }}
                      >
                        {edu.period}
                      </Typography>
                      {edu.primary && (
                        <Chip
                          label="Undergraduate Degree"
                          size="small"
                          sx={{
                            mt: 0.4,
                            height: 20,
                            fontSize: "0.64rem",
                            fontFamily: "'JetBrains Mono', monospace",
                            bgcolor: "rgba(245,176,65,0.16)",
                            color: isDark ? "#FCD34D" : "#B45309",
                          }}
                        />
                      )}
                    </Box>
                  </Box>

                  <Typography
                    sx={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 700,
                      fontSize: edu.primary ? "1.08rem" : "0.96rem",
                      lineHeight: 1.3,
                      color: isDark ? "#F8FAFC" : "#0F172A",
                      mb: 0.6,
                    }}
                  >
                    {edu.degree}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: isDark ? "#94A3B8" : "#475569",
                      mb: 1.6,
                      flexGrow: 1,
                    }}
                  >
                    {edu.institution}
                  </Typography>

                  <Box
                    sx={{
                      pt: 1.2,
                      borderTop: `1px solid ${
                        isDark
                          ? "rgba(148,163,184,0.14)"
                          : "rgba(15,23,42,0.08)"
                      }`,
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        color: edu.primary
                          ? isDark
                            ? "#F5B041"
                            : "#B45309"
                          : isDark
                          ? "#E2E8F0"
                          : "#1E293B",
                      }}
                    >
                      {edu.score}
                    </Typography>
                  </Box>
                </TiltSpotlightCard>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default Experience;
