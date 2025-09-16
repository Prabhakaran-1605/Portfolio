import {
  Container,
  Typography,
  Grid,
  useTheme,
  Box,
  Stack,
  Button,
  Chip,
  Divider
} from "@mui/material";
import { motion } from "framer-motion";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import EmailIcon from "@mui/icons-material/Email";

// Animation variants
const letterVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const textContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

const emojiVariants = {
  hidden: { rotate: 0, y: 0 },
  visible: {
    rotate: [0, -15, 15, -10, 10, 0],
    y: [0, -5, 5, -5, 5, 0],
    transition: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
  }
};

// Extra variants for the right column
const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } }
};

function Home() {
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";

  const tech = [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Redux Toolkit",
    "TypeScript",
    "Javascript",
    "HTML",
    "CSS",
    "Docker",
    "AWS"
  ];

  const highlights = [
    "Built scalable MERN apps with clean, modular architecture",
    "Designed responsive UI with performance-first mindset",
    "Implemented secure APIs, auth flows, and caching",
    "Set up CI/CD and automated testing for reliability"
  ];

  return (
    <Container id="home" sx={{ marginTop: "80px", py: 10 }}>
      <Grid container spacing={6} alignItems="center">
        {/* Left: Rich Text */}
        <Grid item xs={12} md={6}>
          <motion.div initial="hidden" animate="visible" variants={textContainerVariants}>
            <Typography variant="h3" gutterBottom>
              Hi, I'm{" "}
              <motion.span
                variants={letterVariants}
                style={{ color: isDarkMode ? "#FFCC00" : "#1976d2", display: "inline-block" }}
              >
                {"Prabhakaran Haribaskar".split("").map((char, index) => (
                  <motion.span key={index} variants={letterVariants}>
                    {char}
                  </motion.span>
                ))}
              </motion.span>{" "}
              <motion.span variants={emojiVariants} style={{ display: "inline-block" }}>
                🚀
              </motion.span>
            </Typography>

            <motion.div
              animate={{ opacity: 1, color: ["#FF4500", "#f5b041", "#52be80", "#a569bd ", "#FF69B4"] }}
              transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
            >
              <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold" }}>
                Full-Stack MERN Developer & Tech Enthusiast
              </Typography>
            </motion.div>

            <Typography variant="body1" sx={{ mt: 2 }}>
              Welcome to my personal portfolio! I specialize in building scalable web applications using <b>React.js</b>,{" "}
              <b>Node.js</b>, <b>Express.js</b>, <b>MongoDB</b>, and <b>Redux Toolkit</b>. I am passionate about crafting
              engaging user experiences and optimizing performance.
            </Typography>

            <Box sx={{ mt: 3 }}>
              <Typography variant="body2">
                With a focus on <b>responsive design</b>, <b>clean code</b>, and <b>innovation</b>, I continuously explore
                new technologies to enhance the way users interact with digital experiences.
              </Typography>
            </Box>
          </motion.div>
        </Grid>

        {/* Right: Content (image removed) */}
        <Grid item xs={12} md={6}>
          <motion.div initial="hidden" animate="visible" variants={textContainerVariants}>
            {/* Tech Stack */}
            <Typography variant="h6" sx={{ mb: 1 }}>
              Tech Stack
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
              {tech.map((t) => (
                <motion.div key={t} variants={itemVariants}>
                  <Chip
                    label={t}
                    variant="outlined"
                    sx={{
                      borderRadius: "999px",
                      fontWeight: 500
                    }}
                  />
                </motion.div>
              ))}
            </Stack>

            <Divider sx={{ my: 3 }} />

            {/* Highlights */}
            <Typography variant="h6" sx={{ mb: 1 }}>
              Highlights
            </Typography>
            <Stack spacing={1.2}>
              {highlights.map((h, i) => (
                <motion.div key={i} variants={itemVariants}>
                  <Stack direction="row" spacing={1.2} alignItems="center">
                    <CheckCircleRoundedIcon fontSize="small" color="primary" />
                    <Typography variant="body2">{h}</Typography>
                  </Stack>
                </motion.div>
              ))}
            </Stack>

            {/* Quick Stats */}
            <Box
              component={motion.div}
              variants={itemVariants}
              sx={{
                mt: 3,
                p: 2.5,
                borderRadius: 3,
                bgcolor: isDarkMode ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.035)"
              }}
            >
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr 1fr", sm: "1fr 1fr 1fr" },
                  gap: 2
                }}
              >
                {[
                  { k: "Years Experience", v: "3+" },
                  { k: "Projects", v: "15+" },
                  { k: "Certifications", v: "5" }
                ].map(({ k, v }) => (
                  <Box key={k} sx={{ textAlign: "center" }}>
                    <Typography variant="h4" sx={{ fontWeight: 800, lineHeight: 1 }}>
                      {v}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {k}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* CTAs */}
          </motion.div>
        </Grid>
      </Grid>
    </Container>
  );
}

export default Home;
