/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class", '[data-theme="dark"]'],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Sora", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        campus: {
          bg: "rgb(var(--campus-bg) / <alpha-value>)",
          panel: "rgb(var(--campus-panel))",
          border: "rgb(var(--campus-border))",
          text: "rgb(var(--campus-text) / <alpha-value>)",
          muted: "rgb(var(--campus-muted) / <alpha-value>)",
          accent: "rgb(var(--campus-accent) / <alpha-value>)",
          success: "rgb(var(--campus-success) / <alpha-value>)",
          warning: "rgb(var(--campus-warning) / <alpha-value>)",
          danger: "rgb(var(--campus-danger) / <alpha-value>)",
        },
      },
      borderRadius: {
        soft: "1rem",
        card: "1.5rem",
        panel: "2rem",
      },
      boxShadow: {
        soft: "0 8px 30px rgba(1, 8, 24, 0.35)",
        glow: "0 14px 40px rgba(73, 226, 255, 0.22)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 rgba(73, 226, 255, 0)" },
          "50%": { boxShadow: "0 0 24px rgba(73, 226, 255, 0.35)" },
        },
      },
      animation: {
        pulseGlow: "pulseGlow 2.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
