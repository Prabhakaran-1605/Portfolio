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
  useTheme,
} from "@mui/material";
import { Email, Phone } from "@mui/icons-material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

const emojiVariants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    scale: [1, 1.2, 1],
    transition: {
      duration: 1.2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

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
  const isDarkMode = theme.palette.mode === "dark";

  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState(initialErrors);

  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  // ----------------------------------------
  // Handle Input Change
  // ----------------------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Prevent leading spaces
    if (value.startsWith(" ")) {
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear field error while typing
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // ----------------------------------------
  // Validate Form
  // ----------------------------------------
  const validateForm = () => {
    const newErrors = {};

    const name = formData.name;
    const email = formData.email;
    const phone = formData.phone;
    const message = formData.message;

    // ========================================
    // NAME VALIDATION
    // ========================================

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

    // ========================================
    // EMAIL VALIDATION
    // ========================================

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

    // ========================================
    // PHONE VALIDATION
    // ========================================

    if (phone) {
      if (phone !== phone.trim()) {
        newErrors.phone = "Phone cannot start or end with spaces";
      } else if (!/^\+?[0-9]{10,15}$/.test(phone.replace(/[\s-]/g, ""))) {
        newErrors.phone = "Please enter a valid phone number";
      }
    }

    // ========================================
    // MESSAGE VALIDATION
    // ========================================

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

  // ----------------------------------------
  // Handle Submit
  // ----------------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Stop if validation fails
    if (!validateForm()) {
      return;
    }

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
    <Container maxWidth="xl" sx={{ my: 8 }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Box
          sx={{
            maxWidth: "1100px",
            mx: "auto",
          }}
        >
          {/* =========================================
              TITLE
          ========================================= */}
          <Typography
            variant="h4"
            align="center"
            fontWeight="bold"
            gutterBottom
            sx={{
              color: isDarkMode ? "#ffcc00" : "#1976d2",
            }}
          >
            Contact Us{" "}
            <motion.span
              variants={emojiVariants}
              initial="hidden"
              animate="visible"
              style={{
                display: "inline-block",
              }}
            >
              ✉️
            </motion.span>
          </Typography>

          <Grid container spacing={4}>
            {/* =========================================
                LEFT - CONTACT INFORMATION
            ========================================= */}
            <Grid item xs={12} md={5}>
              <Box
                sx={{
                  border: `1px solid ${
                    isDarkMode ? "#444" : "#ccc"
                  }`,
                  borderRadius: 3,
                  p: 3,
                  backgroundColor: isDarkMode
                    ? "#1e1e1e"
                    : "#fafafa",
                  boxShadow: isDarkMode
                    ? "0 2px 10px rgba(0,0,0,0.4)"
                    : "0 2px 12px rgba(0,0,0,0.05)",
                  height: "100%",
                }}
              >
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  gutterBottom
                >
                  Contact Information
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    mb: 3,
                    color: isDarkMode ? "#aaa" : "#666",
                  }}
                >
                  We'd love to hear from you! Whether you have a
                  question, want to start a project, or just say
                  hello—feel free to reach out.
                </Typography>

                {/* Phone */}
                <Box
                  display="flex"
                  alignItems="center"
                  mb={2}
                >
                  <Phone
                    sx={{
                      mr: 1,
                      color: isDarkMode
                        ? "#ff4081"
                        : "#1976d2",
                    }}
                  />
                  +91 7708819449
                </Box>

                {/* Email */}
                <Box display="flex" alignItems="center">
                  <Email
                    sx={{
                      mr: 1,
                      color: isDarkMode
                        ? "#ff4081"
                        : "#1976d2",
                    }}
                  />
                  1605prabhu@gmail.com
                </Box>

                {/* Social Media */}
                <Box mt={4}>
                  <Typography variant="body2" mb={1}>
                    Follow us
                  </Typography>

                  <Box display="flex" gap={2}>
                    <IconButton
                      sx={{
                        color: isDarkMode ? "#fff" : "#333",
                        "&:hover": {
                          color: "#3b5998",
                        },
                      }}
                    >
                      <FacebookIcon />
                    </IconButton>

                    <IconButton
                      sx={{
                        color: isDarkMode ? "#fff" : "#333",
                        "&:hover": {
                          color: "#E4405F",
                        },
                      }}
                    >
                      <InstagramIcon />
                    </IconButton>

                    <IconButton
                      sx={{
                        color: isDarkMode ? "#fff" : "#333",
                        "&:hover": {
                          color: "#0e76a8",
                        },
                      }}
                    >
                      <LinkedInIcon />
                    </IconButton>
                  </Box>
                </Box>
              </Box>
            </Grid>

            {/* =========================================
                RIGHT - CONTACT FORM
            ========================================= */}
            <Grid item xs={12} md={7}>
              <Box
                sx={{
                  border: `1px solid ${
                    isDarkMode ? "#444" : "#ccc"
                  }`,
                  borderRadius: 3,
                  p: 2,
                  backgroundColor: isDarkMode
                    ? "#1e1e1e"
                    : "#fafafa",
                  boxShadow: isDarkMode
                    ? "0 2px 10px rgba(0,0,0,0.4)"
                    : "0 2px 12px rgba(0,0,0,0.05)",
                  height: "100%",
                }}
              >
                <form onSubmit={handleSubmit} noValidate>
                  {/* NAME */}
                  <TextField
                    fullWidth
                    label="Name"
                    name="name"
                    variant="outlined"
                    value={formData.name}
                    onChange={handleChange}
                    error={Boolean(errors.name)}
                    helperText={errors.name}
                    sx={{ mb: 3 }}
                    required
                    inputProps={{
                      maxLength: 50,
                    }}
                  />

                  {/* EMAIL */}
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
                    sx={{ mb: 3 }}
                    required
                    inputProps={{
                      maxLength: 100,
                    }}
                  />

                  {/* PHONE */}
                  <TextField
                    fullWidth
                    label="Phone"
                    name="phone"
                    type="tel"
                    variant="outlined"
                    value={formData.phone}
                    onChange={handleChange}
                    error={Boolean(errors.phone)}
                    helperText={
                      errors.phone || "Optional"
                    }
                    sx={{ mb: 3 }}
                    inputProps={{
                      maxLength: 15,
                    }}
                  />

                  {/* MESSAGE */}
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
                    sx={{ mb: 3 }}
                    required
                    inputProps={{
                      maxLength: 500,
                    }}
                  />

                  {/* SUBMIT BUTTON */}
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    disabled={isSending}
                    sx={{
                      py: 1.5,
                      borderRadius: "30px",
                      fontWeight: "bold",
                      background: isDarkMode
                        ? "linear-gradient(45deg, #ff4081, #ffcc00)"
                        : "linear-gradient(45deg, #1976d2, #21cbf3)",
                      color: "#fff",

                      "&:hover": {
                        opacity: 0.9,
                      },

                      "&.Mui-disabled": {
                        color: "#fff",
                        opacity: 0.7,
                      },
                    }}
                  >
                    {isSending
                      ? "Sending..."
                      : "Send Message"}
                  </Button>
                </form>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </motion.div>

      {/* =========================================
          SNACKBAR
      ========================================= */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <SnackbarContent
          message={statusMessage}
          sx={{
            backgroundColor: statusMessage.includes(
              "successfully"
            )
              ? "green"
              : "#d32f2f",
            color: "#fff",
            borderRadius: 2,
            px: 3,
            py: 1,
          }}
        />
      </Snackbar>
    </Container>
  );
};

export default Contact;