/**
 * Agency Theme Engine - v2.0 (High-End "Heritage" Edition)
 */

export const THEME_MODES = {
  HERITAGE: {
    fontBody: "'Montserrat', sans-serif",
    fontHeading: "'Playfair Display', serif",
    borderRadius: "2px",
    animationSpeed: "1.2s",
    animationType: [0.16, 1, 0.3, 1], // Custom ultra-smooth ease
    shadow: "0 20px 50px rgba(0,0,0,0.15)",
    letterSpacing: "0.15em",
    glass: "rgba(255, 255, 255, 0.05)"
  }
};

export const applyTheme = (config) => {
  const root = document.documentElement;
  const modeSettings = THEME_MODES[config.mode] || THEME_MODES.HERITAGE;

  // Colors based on Bunaphile Research
  root.style.setProperty('--color-primary', config.primary || '#D4AF37'); // Gold
  root.style.setProperty('--color-secondary', config.secondary || '#A52A2A'); // Red Oxide
  root.style.setProperty('--color-bg', config.bg || '#FDFCF0'); // Heritage Cream
  root.style.setProperty('--color-text', config.text || '#1B1B1B'); // Teak
  root.style.setProperty('--color-accent', config.accent || '#228B22'); // Garden Green

  // High-End Aesthetic
  root.style.setProperty('--font-body', modeSettings.fontBody);
  root.style.setProperty('--font-heading', modeSettings.fontHeading);
  root.style.setProperty('--radius', modeSettings.borderRadius);
  root.style.setProperty('--transition-main', `${modeSettings.animationSpeed} cubic-bezier(0.16, 1, 0.3, 1)`);
  root.style.setProperty('--ls-heading', modeSettings.letterSpacing);
  root.style.setProperty('--glass-bg', modeSettings.glass);
};
