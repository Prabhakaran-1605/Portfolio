/**
 * Adaptive Accent Helper
 * Returns luminous accents in dark mode and deep, high-contrast WCAG-AA+
 * accents in light mode so text, chips, icons, and borders stay razor-sharp.
 */
const LIGHT_ACCENT_MAP = {
  "#FF7A59": "#C2410C",
  "#38BDF8": "#0369A1",
  "#FBBF24": "#BE185D",
  "#10B981": "#047857",
  "#F59E0B": "#B45309",
  "#FBBF24": "#B45309",
  "#EC4899": "#BE185D",
  "#A855F7": "#7E22CE",
  "#14B8A6": "#0F766E",
  "#F97316": "#C2410C",
  "#60A5FA": "#C2410C",
  "#06B6D4": "#C2410C",
  "#FBBF24": "#BE185D",
  "#64748B": "#475569",
};

export function getAccent(color, isDark) {
  if (!color) return isDark ? "#FF7A59" : "#C2410C";
  if (isDark) return color;
  return LIGHT_ACCENT_MAP[color.toUpperCase()] || color;
}

export function getAccentBg(color, isDark, darkHex = "18", lightHex = "12") {
  const c = getAccent(color, isDark);
  return `${c}${isDark ? darkHex : lightHex}`;
}

export function getAccentBorder(color, isDark, darkHex = "44", lightHex = "3D") {
  const c = getAccent(color, isDark);
  return `${c}${isDark ? darkHex : lightHex}`;
}
