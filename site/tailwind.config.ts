import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Sandstone Teal — sun-baked stone ground, deep ink, one teal accent.
        // Red and green are reserved for the product's own states (blocked /
        // passed), so the brand accent is deliberately neither.
        ground: {
          DEFAULT: "#F6F2EA", // page base
          tint: "#F0EBE1", // quieter panels (hero side columns)
        },
        surface: {
          DEFAULT: "#FFFDF8", // cards
          raised: "#FFFFFF", // lifted elements, inputs
        },
        line: {
          DEFAULT: "#E6DFD2", // hairlines
          soft: "#EDE7DC",
          strong: "#D6CDBD",
        },
        ink: {
          DEFAULT: "#1F2421", // primary text
          soft: "#3A3F3C", // secondary text
          muted: "#55595A", // captions (6:1 on ground)
        },
        accent: {
          DEFAULT: "#0E7490", // teal — links, emphasis, the gate's lamp
          soft: "#E3F1F4", // accent tint
          bright: "#5CC8DE", // accent on dark surfaces
        },
        night: {
          DEFAULT: "#1F2421", // dark band (ink as a surface)
          deep: "#151917", // terminal body on the dark band
          line: "#343A36",
          text: "#F6F2EA",
          muted: "#B9B4AA",
        },
        pass: {
          DEFAULT: "#15803D",
          tint: "#DCFCE7",
          wash: "#F0FDF4",
          bright: "#4ADE80",
        },
        fail: {
          DEFAULT: "#B91C1C",
          deep: "#991B1B",
          tint: "#FEE2E2",
          wash: "#FEF2F2",
          edge: "#F2B8B5",
          bright: "#F87171",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
        deva: ["var(--font-deva)", "var(--font-sans)", "sans-serif"],
      },
      maxWidth: {
        content: "70rem",
      },
      boxShadow: {
        card: "0 24px 60px -20px rgba(31,36,33,0.14)",
        lift: "-14px 0 28px -14px rgba(31,36,33,0.30), 14px 0 28px -14px rgba(31,36,33,0.30)",
        "lift-top": "0 -12px 30px -12px rgba(31,36,33,0.40)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
