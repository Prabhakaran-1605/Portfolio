import React from "react";
import { Box, Container, Typography, Grid, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import FormatQuoteRoundedIcon from "@mui/icons-material/FormatQuoteRounded";
import { TESTIMONIALS } from "../data/resumeData";
import SectionHeader from "../components/motion/SectionHeader";
import TiltSpotlightCard from "../components/motion/TiltSpotlightCard";
import { getAccent } from "../theme/accent";

function Testimonial() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box id="testimonials" sx={{ py: { xs: 8, md: 11 }, position: "relative" }}>
      <Container maxWidth="lg">
        <SectionHeader
          index="06"
          eyebrow="Testimonials"
          title="Trusted by Engineers, Leads & Product Teams"
          subtitle="Feedback from teammates I've collaborated with across frontend, DevOps, QA, and product engineering."
        />

        <Grid container spacing={2.8}>
          {TESTIMONIALS.map((item, idx) => {
            const tColor = getAccent(item.accent, isDark);
            return (
              <Grid item xs={12} sm={6} md={4} key={item.name}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: (idx % 3) * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ height: "100%" }}
                >
                  <TiltSpotlightCard
                    accent={item.accent}
                    intensity={2.5}
                    sx={{ p: 2.8, position: "relative" }}
                  >
                    <FormatQuoteRoundedIcon
                      sx={{
                        position: "absolute",
                        top: 16,
                        right: 16,
                        fontSize: 40,
                        color: `${tColor}${isDark ? "30" : "22"}`,
                      }}
                    />

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.6,
                        mb: 2,
                      }}
                    >
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: "14px",
                          display: "grid",
                          placeItems: "center",
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontWeight: 700,
                          fontSize: "0.95rem",
                          color: "#FFFFFF",
                          background: `linear-gradient(135deg, ${tColor}, #4F46E5)`,
                          boxShadow: `0 6px 14px ${tColor}35`,
                          flexShrink: 0,
                        }}
                      >
                        {item.initials}
                      </Box>
                      <Box>
                        <Typography
                          sx={{
                            fontFamily: "'Space Grotesk', sans-serif",
                            fontWeight: 700,
                            fontSize: "1.02rem",
                            color: isDark ? "#F8FAFC" : "#0F172A",
                            lineHeight: 1.2,
                          }}
                        >
                          {item.name}
                        </Typography>
                        <Typography
                          sx={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: "0.74rem",
                            fontWeight: 600,
                            color: tColor,
                            mt: 0.2,
                          }}
                        >
                          {item.role}
                        </Typography>
                      </Box>
                    </Box>

                    <Typography
                      variant="body2"
                      sx={{
                        color: isDark ? "#E2E8F0" : "#1E293B",
                        lineHeight: 1.72,
                        fontSize: "0.92rem",
                        flexGrow: 1,
                      }}
                    >
                      "{item.feedback}"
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

export default Testimonial;
