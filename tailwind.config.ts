import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Monochromatic blue — único sistema de color
        "b-950": "#020B18",
        "b-900": "#061224",
        "b-800": "#0A1E3D",
        "b-700": "#0D2549",
        "b-600": "#1a3a6b",
        "b-500": "#2563EB",
        "b-400": "#3B82F6",
        "b-300": "#60A5FA",
        "b-200": "#93C5FD",
        // ── Text
        "t-hi":  "#E2E8F0",
        "t-mid": "#7CA3C8",
        "t-lo":  "#3D6080",
        "t-dim": "#1E3A5F",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
        xl: "24px",
        pill: "100px",
      },
      boxShadow: {
        "glow":    "0 0 20px rgba(59,130,246,0.35), 0 0 40px rgba(59,130,246,0.15)",
        "glow-sm": "0 0 10px rgba(59,130,246,0.3)",
        "glow-lg": "0 0 30px rgba(59,130,246,0.55), 0 0 60px rgba(59,130,246,0.2)",
        "ring":    "0 0 0 4px rgba(59,130,246,0.2)",
        "card":    "0 1px 3px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.03)",
      },
      keyframes: {
        "fade-in": {
          "0%":   { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 12px rgba(59,130,246,0.3), 0 0 0 3px rgba(59,130,246,0.15)" },
          "50%":      { boxShadow: "0 0 28px rgba(59,130,246,0.7), 0 0 0 5px rgba(59,130,246,0.25)" },
        },
        "ping-soft": {
          "0%":   { transform: "scale(1)", opacity: "0.5" },
          "100%": { transform: "scale(1.9)", opacity: "0" },
        },
      },
      animation: {
        "fade-in":    "fade-in 0.25s ease-out",
        "glow-pulse": "glow-pulse 2.5s ease-in-out infinite",
        "ping-soft":  "ping-soft 2s cubic-bezier(0,0,0.2,1) infinite",
      },
      backgroundImage: {
        "grid-blue": "linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
