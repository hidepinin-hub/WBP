import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0D1B2A",
          light: "#14213D",
        },
        gold: {
          DEFAULT: "#B79A5B",
          soft: "#CBB584",
        },
        paper: "#FFFFFF",
        mist: "#F5F5F3",
        charcoal: "#333333",
      },
      fontFamily: {
        "serif-en": ["var(--font-serif-en)", "serif"],
        "serif-jp": ["var(--font-serif-jp)", "serif"],
        "sans-en": ["var(--font-sans-en)", "sans-serif"],
        "sans-jp": ["var(--font-sans-jp)", "sans-serif"],
      },
      maxWidth: {
        container: "1280px",
      },
      letterSpacing: {
        wide2: "0.08em",
        wide3: "0.16em",
      },
      transitionTimingFunction: {
        bridge: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "line-draw": {
          from: { strokeDashoffset: "1000" },
          to: { strokeDashoffset: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
