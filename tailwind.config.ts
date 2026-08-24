import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0A1220",
          elevated: "#111B2E",
          panel: "#162238",
          soft: "#1A2840",
        },
        ink: {
          DEFAULT: "#F2F6FC",
          muted: "#9AABC4",
          faint: "#6B7D99",
        },
        accent: {
          DEFAULT: "#3ECFBE",
          dim: "#2BB3A3",
          soft: "rgba(62, 207, 190, 0.14)",
          warm: "#D4A574",
        },
        gain: "#3DD68C",
        loss: "#F07178",
        warn: "#E8B84A",
        info: "#6BA3E8",
        border: {
          DEFAULT: "rgba(168, 190, 220, 0.14)",
          strong: "rgba(168, 190, 220, 0.26)",
        },
      },
      fontFamily: {
        sans: ["var(--font-plex-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        sm: "8px",
        DEFAULT: "12px",
        md: "14px",
        lg: "18px",
      },
      boxShadow: {
        panel:
          "0 1px 0 rgba(255,255,255,0.04) inset, 0 12px 32px rgba(4, 10, 24, 0.35)",
        soft: "0 8px 24px rgba(4, 10, 24, 0.28)",
        focus: "0 0 0 3px rgba(62, 207, 190, 0.22)",
      },
      keyframes: {
        pulseNode: {
          "0%, 100%": {
            opacity: "1",
            boxShadow: "0 0 0 0 rgba(62, 207, 190, 0.35)",
          },
          "50%": {
            opacity: "0.95",
            boxShadow: "0 0 0 10px rgba(62, 207, 190, 0)",
          },
        },
        tickerFlash: {
          "0%": { backgroundColor: "transparent" },
          "30%": { backgroundColor: "rgba(62, 207, 190, 0.14)" },
          "100%": { backgroundColor: "transparent" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "pulse-node": "pulseNode 2.2s ease-in-out infinite",
        "ticker-flash": "tickerFlash 0.6s ease-out",
        "fade-up": "fadeUp 0.35s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
