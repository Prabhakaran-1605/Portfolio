import React, { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Grid,
  Snackbar,
  SnackbarContent,
  IconButton,
  Tooltip,
  useTheme,
} from "@mui/material";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { PERSONAL_INFO } from "../data/resumeData";
import SectionHeader from "../components/motion/SectionHeader";
import TiltSpotlightCard from "../components/motion/TiltSpotlightCard";
import MagneticButton from "../components/motion/MagneticButton";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

const initialErrors = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

const Contact = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState(initialErrors);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setStatusMessage("Email copied to clipboard!");
      setOpenSnackbar(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatusMessage("Could not copy email automatically.");
      setOpenSnackbar(true);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (value.startsWith(" ")) return;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    const { name, email, phone, message } = formData;

    if (!name) {
      newErrors.name = "Name is required";
    } else if (name !== name.trim()) {
      newErrors.name = "Name cannot start or end with spaces";
    } else if (name.length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    } else if (name.length > 50) {
      newErrors.name = "Name must not exceed 50 characters";
    } else if (!/^[A-Za-z]+(?:\s[A-Za-z]+)*$/.test(name)) {
      newErrors.name =
        "Name can contain only letters with single spaces between words";
    }

    if (!email) {
      newErrors.email = "Email is required";
    } else if (email !== email.trim()) {
      newErrors.email = "Email cannot start or end with spaces";
    } else if (email.length > 100) {
      newErrors.email = "Email must not exceed 100 characters";
    } else if (
      !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)
    ) {
      newErrors.email = "Please enter a valid email address";
    }

    if (phone) {
      if (phone !== phone.trim()) {
        newErrors.phone = "Phone cannot start or end with spaces";
      } else if (!/^\+?[0-9]{10,15}$/.test(phone.replace(/[\s-]/g, ""))) {
        newErrors.phone = "Please enter a valid phone number";
      }
    }

    if (!message) {
      newErrors.message = "Message is required";
    } else if (message !== message.trim()) {
      newErrors.message = "Message cannot start or end with spaces";
    } else if (message.length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    } else if (message.length > 500) {
      newErrors.message = "Message must not exceed 500 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSending(true);
    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
    };

    try {
      await emailjs.send(
        "service_26r0i0b",
        "template_bya2hpr",
        payload,
        "OfQhbwjUPj07NrXw3"
      );
      setStatusMessage("Message sent successfully!");
      setFormData(initialFormData);
      setErrors(initialErrors);
      setOpenSnackbar(true);
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatusMessage("Failed to send message. Please try again.");
      setOpenSnackbar(true);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Box id="contact" sx={{ py: { xs: 8, md: 11 }, position: "relative" }}>
      <Container maxWidth="lg">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title="Let's Build Something Impactful"
          subtitle="Have a senior engineering opportunity, product idea, or collaboration in mind? Reach out directly via EmailJS or connect below."
        />

        <Grid container spacing={3.5} alignItems="stretch">
          {/* Contact Information */}
          <Grid item xs={12} md={5}>
            <motion.div
              initial={{ opacity: 0, x: -26 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              style={{ height: "100%" }}
            >
              <TiltSpotlightCard
                accent="#22D3EE"
                intensity={3.5}
                sx={{
                  p: { xs: 3, sm: 3.6 },
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.3rem",
                    color: isDark ? "#F8FAFC" : "#0F172A",
                    mb: 1,
                  }}
                >
                  Contact Information
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: isDark ? "#94A3B8" : "#475569",
                    lineHeight: 1.7,
                    mb: 3,
                  }}
                >
                  I'd love to hear from you! Whether you're hiring for a Full
                  Stack / MERN role, starting a new project, or just want to
                  connect—drop a message and I'll respond promptly.
                </Typography>

                {/* Email */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1,
                    p: 1.6,
                    mb: 1.8,
                    borderRadius: "14px",
                    bgcolor: isDark
                      ? "rgba(255,255,255,0.04)"
                      : "#F1F5F9",
                    border: `1px solid ${
                      isDark
                        ? "rgba(148,163,184,0.16)"
                        : "#CBD5E1"
                    }`,
                  }}
                >
                  <Box
                    component="a"
                    href={`mailto:${PERSONAL_INFO.email}`}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.2,
                      textDecoration: "none",
                      color: isDark ? "#F1F5F9" : "#0F172A",
                      fontSize: "0.92rem",
                      fontWeight: 500,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    <EmailRoundedIcon
                      sx={{ color: isDark ? "#22D3EE" : "#1D4ED8", flexShrink: 0 }}
                    />
                    <Box component="span" sx={{ overflow: "hidden", textOverflow: "ellipsis" }}>
                      {PERSONAL_INFO.email}
                    </Box>
                  </Box>
                  <Tooltip title={copied ? "Copied!" : "Copy email"}>
                    <IconButton
                      size="small"
                      aria-label="Copy email"
                      onClick={handleCopyEmail}
                      sx={{ color: isDark ? "#22D3EE" : "#1D4ED8" }}
                    >
                      {copied ? (
                        <CheckRoundedIcon fontSize="small" />
                      ) : (
                        <ContentCopyRoundedIcon fontSize="small" />
                      )}
                    </IconButton>
                  </Tooltip>
                </Box>

                {/* Phone */}
                <Box
                  component="a"
                  href={PERSONAL_INFO.phoneHref}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.2,
                    p: 1.6,
                    mb: 3,
                    borderRadius: "14px",
                    textDecoration: "none",
                    color: isDark ? "#F1F5F9" : "#0F172A",
                    fontSize: "0.92rem",
                    fontWeight: 500,
                    bgcolor: isDark
                      ? "rgba(255,255,255,0.04)"
                      : "#F1F5F9",
                    border: `1px solid ${
                      isDark
                        ? "rgba(148,163,184,0.16)"
                        : "#CBD5E1"
                    }`,
                    "&:hover": {
                      borderColor: isDark ? "#22D3EE" : "#1D4ED8",
                    },
                  }}
                >
                  <PhoneRoundedIcon
                    sx={{ color: isDark ? "#10B981" : "#059669" }}
                  />
                  <span>{PERSONAL_INFO.phone}</span>
                </Box>

                {/* Social Links */}
                <Box sx={{ mt: "auto" }}>
                  <Typography
                    sx={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.72rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: isDark ? "#94A3B8" : "#64748B",
                      mb: 1.2,
                    }}
                  >
                    Connect Online
                  </Typography>
                  <Box sx={{ display: "flex", gap: 1.2, flexWrap: "wrap" }}>
                    {[
                      {
                        label: "LinkedIn",
                        href: PERSONAL_INFO.links.linkedin,
                        icon: <LinkedInIcon fontSize="small" />,
                      },
                      {
                        label: "GitHub",
                        href: PERSONAL_INFO.links.github,
                        icon: <GitHubIcon fontSize="small" />,
                      },
                      {
                        label: "Portfolio",
                        href: PERSONAL_INFO.links.portfolio,
                        icon: <LanguageRoundedIcon fontSize="small" />,
                      },
                    ].map((s) => (
                      <MagneticButton key={s.label} strength={0.28}>
                        <Button
                          size="small"
                          startIcon={s.icon}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          sx={{
                            borderRadius: "10px",
                            textTransform: "none",
                            fontWeight: 600,
                            px: 1.6,
                            color: isDark ? "#E2E8F0" : "#0F172A",
                            border: `1px solid ${
                              isDark
                                ? "rgba(148,163,184,0.22)"
                                : "rgba(15,23,42,0.14)"
                            }`,
                            "&:hover": {
                              color: isDark ? "#22D3EE" : "#1D4ED8",
                              borderColor: isDark ? "#22D3EE" : "#1D4ED8",
                            },
                          }}
                        >
                          {s.label}
                        </Button>
                      </MagneticButton>
                    ))}
                  </Box>
                </Box>
              </TiltSpotlightCard>
            </motion.div>
          </Grid>

          {/* Direct EmailJS Form */}
          <Grid item xs={12} md={7}>
            <motion.div
              initial={{ opacity: 0, x: 26 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              style={{ height: "100%" }}
            >
              <TiltSpotlightCard
                accent="#8B5CF6"
                intensity={2.5}
                sx={{ p: { xs: 3, sm: 3.6 } }}
              >
                <form onSubmit={handleSubmit} noValidate>
                  <Grid container spacing={2.2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Name"
                        name="name"
                        variant="outlined"
                        value={formData.name}
                        onChange={handleChange}
                        error={Boolean(errors.name)}
                        helperText={errors.name}
                        required
                        inputProps={{ maxLength: 50 }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Phone"
                        name="phone"
                        type="tel"
                        variant="outlined"
                        value={formData.phone}
                        onChange={handleChange}
                        error={Boolean(errors.phone)}
                        helperText={errors.phone || "Optional"}
                        inputProps={{ maxLength: 15 }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Email"
                        name="email"
                        type="email"
                        variant="outlined"
                        value={formData.email}
                        onChange={handleChange}
                        error={Boolean(errors.email)}
                        helperText={errors.email}
                        required
                        inputProps={{ maxLength: 100 }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Message"
                        name="message"
                        variant="outlined"
                        multiline
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        error={Boolean(errors.message)}
                        helperText={
                          errors.message ||
                          `${formData.message.length}/500 characters`
                        }
                        required
                        inputProps={{ maxLength: 500 }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        disabled={isSending}
                        endIcon={<SendRoundedIcon />}
                        sx={{
                          py: 1.45,
                          borderRadius: "14px",
                          fontWeight: 700,
                          textTransform: "none",
                          fontSize: "0.98rem",
                          color: isDark ? "#07080D" : "#FFFFFF",
                          background: isDark
                            ? "linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%)"
                            : "linear-gradient(135deg, #1D4ED8 0%, #6D28D9 100%)",
                          boxShadow: isDark
                            ? "0 10px 26px rgba(34,211,238,0.28)"
                            : "0 10px 24px rgba(29,78,216,0.25)",
                          "&:hover": {
                            opacity: 0.94,
                          },
                          "&.Mui-disabled": {
                            color: isDark ? "#07080D" : "#FFFFFF",
                            opacity: 0.65,
                          },
                        }}
                      >
                        {isSending ? "Sending Message..." : "Send Message"}
                      </Button>
                    </Grid>
                  </Grid>
                </form>
              </TiltSpotlightCard>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={3200}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        sx={{
          zIndex: 1500,
          mt: { xs: 7, sm: 8 },
        }}
      >
        <SnackbarContent
          message={statusMessage}
          sx={{
            backgroundColor:
              statusMessage.includes("successfully") ||
              statusMessage.includes("copied")
                ? "#059669"
                : "#DC2626",
            color: "#FFFFFF",
            borderRadius: "12px",
            fontWeight: 600,
            px: 2.5,
          }}
        />
      </Snackbar>
    </Box>
  );
};

export default Contact;
