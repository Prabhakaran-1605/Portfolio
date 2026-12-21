import React from "react";
import {
  Box,
  Container,
  Typography,
  IconButton,
  Button,
  useTheme,
} from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import { PERSONAL_INFO } from "../data/resumeData";
import MagneticButton from "./motion/MagneticButton";

const Footer = ({ scrollToSection, sections }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      component="footer"
      sx={{
        position: "relative",
        zIndex: 1,
        mt: 4,
        pt: 6,
        pb: 4,
        borderTop: `1px solid ${
          isDark ? "rgba(148,163,184,0.16)" : "#E2E8F0"
        }`,
        bgcolor: isDark ? "#07080D" : "#FFFFFF",
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            gap: 3,
            mb: 4,
          }}
        >
          <Box sx={{ textAlign: { xs: "center", md: "left" } }}>
            <Typography
              sx={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "1.45rem",
                color: isDark ? "#F8FAFC" : "#0F172A",
              }}
            >
              {PERSONAL_INFO.name}
              <Box
                component="span"
                sx={{ color: isDark ? "#22D3EE" : "#1D4ED8" }}
              >
                .
              </Box>
            </Typography>
            <Typography
              sx={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.78rem",
                color: isDark ? "#94A3B8" : "#64748B",
                mt: 0.4,
              }}
            >
              {PERSONAL_INFO.roleTitle}
            </Typography>
          </Box>

          {/* Navigation links */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 1.5,
            }}
          >
            {sections.map((item) => (
              <Button
                key={item.id}
                size="small"
                onClick={() => scrollToSection(item.ref)}
                sx={{
                  textTransform: "none",
                  fontSize: "0.86rem",
                  fontWeight: 500,
                  color: isDark ? "#CBD5E1" : "#334155",
                  "&:hover": { color: isDark ? "#22D3EE" : "#1D4ED8" },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          {/* Socials + Back to Top */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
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
                label: "Portfolio",
                href: PERSONAL_INFO.links.portfolio,
                icon: <LanguageRoundedIcon fontSize="small" />,
              },
              {
                label: "Email",
                href: `mailto:${PERSONAL_INFO.email}`,
                icon: <EmailRoundedIcon fontSize="small" />,
              },
            ].map((s) => (
              <MagneticButton key={s.label} strength={0.3}>
                <IconButton
                  aria-label={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={
                    s.href.startsWith("mailto:")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  sx={{
                    color: isDark ? "#CBD5E1" : "#334155",
                    border: `1px solid ${
                      isDark
                        ? "rgba(148,163,184,0.2)"
                        : "rgba(15,23,42,0.14)"
                    }`,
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
            <MagneticButton strength={0.3}>
              <IconButton
                aria-label="Back to top"
                onClick={() => scrollToSection(sections[0].ref)}
                sx={{
                  ml: 0.6,
                  color: isDark ? "#111827" : "#FFFFFF",
                  bgcolor: isDark ? "#D97706" : "#9A3412",
                  "&:hover": {
                    bgcolor: isDark ? "#F59E0B" : "#7C2D12",
                  },
                }}
              >
                <ArrowUpwardRoundedIcon fontSize="small" />
              </IconButton>
            </MagneticButton>
          </Box>
        </Box>

        <Box
          sx={{
            pt: 2.5,
            borderTop: `1px solid ${
              isDark ? "rgba(148,163,184,0.1)" : "rgba(15,23,42,0.08)"
            }`,
            textAlign: "center",
          }}
        >
          <Typography
            variant="caption"
            sx={{
              color: isDark ? "#64748B" : "#64748B",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            © {new Date().getFullYear()} {PERSONAL_INFO.name} • Crafted with
            React, Material UI &amp; Framer Motion
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
