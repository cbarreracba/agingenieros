/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./App.tsx",
    "./index.tsx",
    "./components/**/*.{ts,tsx}",
    "./pages/**/*.{ts,tsx}",
    "./utils/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#071828",
        accent: "#C5B358",
        "background-light": "#f6f7f8",
        "background-dark": "#071828",
        "surface-dark": "#081e30",
        "authority-bg": "#0D2136",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "Liberation Mono",
          "Courier New",
          "monospace",
        ],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(to bottom, rgba(7, 24, 40, 0.3), rgba(7, 24, 40, 0.95))",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      },
      animation: {
        "fade-in-up": "fadeInUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fadeIn 1s ease-out forwards",
        "bounce-slow": "bounce 2s infinite",
        breathe: "breathe 3s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite",
        "progress-expand": "expandWidth 1.5s ease-out forwards",
        "zoom-slow": "zoomSlow 20s linear infinite alternate",
        reveal: "reveal 1.2s cubic-bezier(0.77, 0, 0.175, 1) forwards",
        "luxury-enter": "luxuryEnter 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
        "luxury-exit": "luxuryExit 0.4s cubic-bezier(0.7, 0, 0.84, 0) forwards",
        "spin-slow": "spin 8s linear infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        luxuryEnter: {
          "0%": { opacity: "0", transform: "translateY(20px) scale(0.98)", filter: "blur(4px)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)", filter: "blur(0)" },
        },
        luxuryExit: {
          "0%": { opacity: "1", transform: "translateY(0) scale(1)", filter: "blur(0)" },
          "100%": { opacity: "0", transform: "translateY(-20px) scale(0.98)", filter: "blur(4px)" },
        },
        progress: {
          "0%": { width: "0%", opacity: "1" },
          "50%": { width: "70%", opacity: "1" },
          "100%": { width: "100%", opacity: "1" },
        },
        expandWidth: {
          "0%": { width: "0%" },
          "100%": { width: "100%" },
        },
        breathe: {
          "0%, 100%": { transform: "scale(1)", opacity: "1", filter: "brightness(1)" },
          "50%": { transform: "scale(1.05)", opacity: "0.9", filter: "brightness(1.2)" },
        },
        glow: {
          "0%, 100%": { textShadow: "0 0 5px rgba(197,179,88,0.1)" },
          "50%": { textShadow: "0 0 25px rgba(197,179,88,0.6)" },
        },
        zoomSlow: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.1)" },
        },
        reveal: {
          "0%": { clipPath: "inset(0 0 100% 0)" },
          "100%": { clipPath: "inset(0 0 0 0)" },
        },
      },
    },
  },
  plugins: [],
};
