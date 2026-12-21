import React from "react";
import { Container, Typography, Grid, Box, Chip, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import EmojiEventsRoundedIcon from "@mui/icons-material/EmojiEventsRounded";
import ShieldRoundedIcon from "@mui/icons-material/ShieldRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import { ACHIEVEMENTS, CERTIFICATIONS } from "../data/resumeData";
import SectionHeader from "../components/motion/SectionHeader";
import TiltSpotlightCard from "../components/motion/TiltSpotlightCard";
import { getAccent } from "../theme/accent";

function Credentials() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box id="achievements" sx={{ py: { xs: 8, md: 11 }, position: "relative" }}>
      <Container maxWidth="lg">
        <SectionHeader
          index="05"
          eyebrow="Achievements & Certifications"
          title="Recognition & Verified Credentials"
          subtitle="Awarded for rapid delivery, cross-team problem solving, security diligence, and specialized certifications."
        />

        {/* Achievements */}
        <Grid container spacing={3} sx={{ mb: 6 }}>
          {ACHIEVEMENTS.map((item, idx) => {
            const aColor = getAccent(item.accent, isDark);
            return (
              <Grid item xs={12} md={6} key={item.id}>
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
                    accent={item.accent}
                    intensity={2.5}
                    sx={{ p: { xs: 3, sm: 3.6 } }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 2.2,
                      }}
                    >
                      <Box
                        sx={{
                          width: 52,
                          height: 52,
                          borderRadius: "16px",
                          display: "grid",
                          placeItems: "center",
                          bgcolor: `${aColor}${isDark ? "1C" : "14"}`,
                          color: aColor,
                          border: `1px solid ${aColor}${isDark ? "55" : "40"}`,
                          boxShadow: isDark ? `0 0 22px ${aColor}33` : "none",
                        }}
                      >
                        {item.id === "sprint-performer" ? (
                          <EmojiEventsRoundedIcon fontSize="medium" />
                        ) : (
                          <ShieldRoundedIcon fontSize="medium" />
                        )}
                      </Box>
                      <Chip
                        label={item.badge}
                        size="small"
                        sx={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "0.74rem",
                          fontWeight: 700,
                          bgcolor: `${aColor}${isDark ? "18" : "12"}`,
                          color: aColor,
                          border: `1px solid ${aColor}${isDark ? "44" : "3A"}`,
                        }}
                      />
                    </Box>

                    <Typography
                      sx={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontWeight: 700,
                        fontSize: { xs: "1.2rem", sm: "1.38rem" },
                        color: isDark ? "#F8FAFC" : "#0F172A",
                        mb: 1.2,
                      }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: isDark ? "#E2E8F0" : "#1E293B",
                        fontSize: "0.94rem",
                        lineHeight: 1.7,
                        mb: 2.8,
                      }}
                    >
                      {item.description}
                    </Typography>

                    <Box
                      sx={{
                        mt: "auto",
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 1.6,
                        p: 2,
                        borderRadius: "14px",
                        bgcolor: isDark
                          ? "rgba(255,255,255,0.04)"
                          : "#F1F5F9",
                        border: `1px solid ${
                          isDark ? "rgba(148,163,184,0.14)" : "#CBD5E1"
                        }`,
                      }}
                    >
                      <Box>
                        <Typography
                          sx={{
                            fontFamily: "'Space Grotesk', sans-serif",
                            fontWeight: 700,
                            fontSize: "1.55rem",
                            lineHeight: 1.1,
                            color: aColor,
                          }}
                        >
                          {item.metric}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{
                            color: isDark ? "#CBD5E1" : "#334155",
                            fontSize: "0.75rem",
                            fontWeight: 500,
                            lineHeight: 1.35,
                            display: "block",
                            mt: 0.4,
                          }}
                        >
                          {item.metricLabel}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography
                          sx={{
                            fontFamily: "'Space Grotesk', sans-serif",
                            fontWeight: 700,
                            fontSize: "1.55rem",
                            lineHeight: 1.1,
                            color: isDark ? "#F8FAFC" : "#0F172A",
                          }}
                        >
                          {item.secondaryMetric}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{
                            color: isDark ? "#CBD5E1" : "#334155",
                            fontSize: "0.75rem",
                            fontWeight: 500,
                            lineHeight: 1.35,
                            display: "block",
                            mt: 0.4,
                          }}
                        >
                          {item.secondaryLabel}
                        </Typography>
                      </Box>
                    </Box>
                  </TiltSpotlightCard>
                </motion.div>
              </Grid>
            );
          })}
        </Grid>

        {/* Certifications */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 3 }}>
          <VerifiedRoundedIcon sx={{ color: isDark ? "#22D3EE" : "#0E7490" }} />
          <Typography
            sx={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "1.35rem",
              color: isDark ? "#F8FAFC" : "#0F172A",
            }}
          >
            Certifications
          </Typography>
        </Box>

        <Grid container spacing={2.6}>
          {CERTIFICATIONS.map((cert, idx) => {
            const cColor = getAccent(cert.accent, isDark);
            return (
              <Grid item xs={12} md={4} key={cert.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ height: "100%" }}
                >
                  <TiltSpotlightCard
                    accent={cert.accent}
                    intensity={2.5}
                    sx={{ p: 2.8 }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 1.8,
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "0.74rem",
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          color: cColor,
                        }}
                      >
                        {cert.code}
                      </Typography>
                      <VerifiedRoundedIcon sx={{ fontSize: 22, color: cColor }} />
                    </Box>
                    <Typography
                      sx={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontWeight: 700,
                        fontSize: "1.12rem",
                        lineHeight: 1.3,
                        color: isDark ? "#F8FAFC" : "#0F172A",
                        mb: 0.6,
                      }}
                    >
                      {cert.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.8rem",
                        fontWeight: 700,
                        color: cColor,
                        mb: 1.4,
                      }}
                    >
                      {cert.issuer}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: isDark ? "#CBD5E1" : "#334155",
                        lineHeight: 1.65,
                        mt: "auto",
                      }}
                    >
                      {cert.focus}
                    </Typography>
                  </TiltSpotlightCard>
                </motion.div>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}

export default Credentials;
