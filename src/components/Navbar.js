import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Box,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import { motion } from "framer-motion";
import { PERSONAL_INFO } from "../data/resumeData";

function Navbar({ scrollToSection, sections, activeSection, mode, onToggleMode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (item, fromDrawer = false) => {
    if (fromDrawer) {
      setMobileOpen(false);
      // Let MUI Drawer release its body scroll lock before scrolling smoothly
      window.setTimeout(() => {
        scrollToSection(item.ref, item.id);
      }, 90);
      return;
    }
    scrollToSection(item.ref, item.id);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: scrolled
            ? isDark
              ? "rgba(7, 8, 13, 0.92)"
              : "rgba(255, 255, 255, 0.96)"
            : isDark
            ? "transparent"
            : "rgba(248, 250, 252, 0.72)",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled
            ? `1px solid ${
                isDark ? "rgba(148,163,184,0.16)" : "#E2E8F0"
              }`
            : "1px solid transparent",
          boxShadow: scrolled && !isDark ? "0 1px 8px rgba(15,23,42,0.05)" : "none",
          transition: "all 0.3s ease",
          px: { xs: 1, md: 3 },
          py: 0.4,
        }}
      >
        <Toolbar sx={{ maxWidth: 1280, width: "100%", mx: "auto" }}>
          {/* Brand Monogram */}
          <Box
            component={motion.button}
            type="button"
            onClick={() => handleNavClick(sections[0])}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            sx={{
              all: "unset",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 1.2,
            }}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "11px",
                display: "grid",
                placeItems: "center",
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "0.95rem",
                color: isDark ? "#07080D" : "#FFFFFF",
                background: isDark
                  ? "linear-gradient(135deg, #22D3EE, #8B5CF6)"
                  : "linear-gradient(135deg, #1D4ED8, #6D28D9)",
                boxShadow: isDark
                  ? "0 0 18px rgba(34,211,238,0.4)"
                  : "0 6px 16px rgba(29,78,216,0.28)",
              }}
            >
              PH
            </Box>
            <Box sx={{ textAlign: "left" }}>
              <Typography
                sx={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.98rem",
                  lineHeight: 1.1,
                  color: isDark ? "#F8FAFC" : "#0F172A",
                }}
              >
                {PERSONAL_INFO.firstName}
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
                  fontSize: "0.66rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  color: isDark ? "#94A3B8" : "#475569",
                  display: { xs: "none", sm: "block" },
                }}
              >
                FULL STACK MERN
              </Typography>
            </Box>
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          {/* Desktop Navigation Pills */}
          {!isMobile ? (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.4 }}>
              {sections.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Box key={item.id} sx={{ position: "relative" }}>
                    {isActive && (
                      <motion.div
                        layoutId="navActivePill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: 999,
                          background: isDark
                            ? "rgba(34,211,238,0.14)"
                            : "rgba(29,78,216,0.1)",
                          border: `1px solid ${
                            isDark
                              ? "rgba(34,211,238,0.35)"
                              : "rgba(29,78,216,0.22)"
                          }`,
                        }}
                      />
                    )}
                    <Button
                      onClick={() => handleNavClick(item)}
                      sx={{
                        position: "relative",
                        zIndex: 1,
                        borderRadius: "999px",
                        px: 1.6,
                        py: 0.7,
                        textTransform: "none",
                        fontSize: "0.86rem",
                        fontWeight: isActive ? 700 : 500,
                        color: isActive
                          ? isDark
                            ? "#22D3EE"
                            : "#1D4ED8"
                          : isDark
                          ? "#CBD5E1"
                          : "#334155",
                        "&:hover": {
                          bgcolor: "transparent",
                          color: isDark ? "#22D3EE" : "#1D4ED8",
                        },
                      }}
                    >
                      {item.label}
                    </Button>
                  </Box>
                );
              })}

              <IconButton
                aria-label="Toggle color theme"
                onClick={onToggleMode}
                sx={{
                  ml: 1,
                  width: 38,
                  height: 38,
                  borderRadius: "12px",
                  border: `1px solid ${
                    isDark ? "rgba(148,163,184,0.22)" : "rgba(15,23,42,0.12)"
                  }`,
                  color: isDark ? "#F5B041" : "#1D4ED8",
                  bgcolor: isDark
                    ? "rgba(255,255,255,0.04)"
                    : "rgba(255,255,255,0.8)",
                  transition: "transform 0.35s ease",
                  "&:hover": { transform: "rotate(20deg) scale(1.06)" },
                }}
              >
                {mode === "dark" ? (
                  <LightModeRoundedIcon fontSize="small" />
                ) : (
                  <DarkModeRoundedIcon fontSize="small" />
                )}
              </IconButton>
            </Box>
          ) : (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
              <IconButton
                aria-label="Toggle color theme"
                onClick={onToggleMode}
                sx={{
                  color: isDark ? "#F5B041" : "#1D4ED8",
                  border: `1px solid ${
                    isDark ? "rgba(148,163,184,0.22)" : "rgba(15,23,42,0.12)"
                  }`,
                }}
              >
                {mode === "dark" ? (
                  <LightModeRoundedIcon fontSize="small" />
                ) : (
                  <DarkModeRoundedIcon fontSize="small" />
                )}
              </IconButton>
              <IconButton
                aria-label="Open menu"
                onClick={() => setMobileOpen(true)}
                sx={{ color: isDark ? "#F8FAFC" : "#0F172A" }}
              >
                <MenuRoundedIcon />
              </IconButton>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{
          sx: {
            width: 270,
            bgcolor: isDark ? "rgba(9, 12, 20, 0.96)" : "rgba(255,255,255,0.96)",
            backdropFilter: "blur(20px)",
            borderLeft: `1px solid ${
              isDark ? "rgba(148,163,184,0.16)" : "rgba(15,23,42,0.1)"
            }`,
            p: 2,
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Typography
            sx={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              color: isDark ? "#22D3EE" : "#1D4ED8",
            }}
          >
            Navigation
          </Typography>
          <IconButton
            onClick={() => setMobileOpen(false)}
            sx={{ color: isDark ? "#F8FAFC" : "#0F172A" }}
          >
            <CloseRoundedIcon />
          </IconButton>
        </Box>
        <List>
          {sections.map((item, idx) => {
            const isActive = activeSection === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <ListItemButton
                  onClick={() => handleNavClick(item, true)}
                  sx={{
                    borderRadius: "12px",
                    mb: 0.6,
                    position: "relative",
                    borderLeft: isActive
                      ? `3px solid ${isDark ? "#22D3EE" : "#1D4ED8"}`
                      : "3px solid transparent",
                    bgcolor: isActive
                      ? isDark
                        ? "rgba(34,211,238,0.12)"
                        : "rgba(29,78,216,0.08)"
                      : "transparent",
                    color: isActive
                      ? isDark
                        ? "#22D3EE"
                        : "#1D4ED8"
                      : isDark
                      ? "#E2E8F0"
                      : "#0F172A",
                    transition: "all 0.2s ease",
                  }}
                >
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontWeight: isActive ? 700 : 500,
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  />
                </ListItemButton>
              </motion.div>
            );
          })}
        </List>
      </Drawer>
    </>
  );
}

export default Navbar;
