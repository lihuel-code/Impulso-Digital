import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Manual de marca v1.0: neutros institucionales (grafito, marfil, gris mineral)
        ink: {
          DEFAULT: "#20242C",
          50:  "#F5F4F0",
          100: "#D9DDE3",
          200: "#C3C8D0",
          300: "#9AA1AC",
          400: "#6C727D",
          500: "#4A505B",
          600: "#353A44",
          700: "#2B303A",
          800: "#252932",
          900: "#20242C",
        },
        // Color del área Marketing: fondo #DCE8FA, acento #3459BD
        brand: {
          DEFAULT: "#3459BD",
          50:  "#DCE8FA",
          100: "#C7D8F6",
          200: "#A9C0EE",
          300: "#8AA5E3",
          400: "#5F80D3",
          500: "#3459BD",
          600: "#2B4A9E",
          700: "#223B7E",
          800: "#1A2C5E",
          900: "#111D3F",
        },
      },
      fontFamily: {
        display: ["var(--font-manrope)", "ui-sans-serif", "system-ui"],
        sans: ["var(--font-manrope)", "ui-sans-serif", "system-ui"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(32,36,44,0.04), 0 6px 24px -10px rgba(32,36,44,0.12)",
        card: "0 2px 8px rgba(32,36,44,0.06), 0 12px 40px -16px rgba(32,36,44,0.18)",
        ring: "0 0 0 1px rgba(52,89,189,0.18)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fadeIn 0.6s ease-out both",
        "blink":   "blink 1.1s steps(2, end) infinite",
        "shimmer": "shimmer 2.4s linear infinite",
      },
      keyframes: {
        fadeUp:  { "0%": { opacity: "0", transform: "translateY(14px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        fadeIn:  { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        blink:   { "50%": { opacity: "0" } },
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
      },
    },
  },
  plugins: [],
};
export default config;
