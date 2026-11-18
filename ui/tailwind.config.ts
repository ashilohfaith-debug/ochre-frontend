import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ochre: {
          DEFAULT: "#C6862B",
          light: "#D9A254",
          dark: "#9C6A22",
        },
        sand: {
          DEFAULT: "#E8DCC8",
          light: "#F2EAD9",
          dark: "#CBB893",
        },
        clay: {
          DEFAULT: "#8A5A3B",
          light: "#A9764F",
          dark: "#5F3D28",
        },
        stone: {
          DEFAULT: "#6B655C",
          light: "#948C80",
          dark: "#454138",
        },
        charcoal: {
          DEFAULT: "#171410",
          light: "#231E17",
          dark: "#0B0906",
        },
        ivory: "#F7F3EC",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "ochre-gradient":
          "linear-gradient(135deg, #C6862B 0%, #9C6A22 55%, #5F3D28 100%)",
        "sunlight-fade":
          "radial-gradient(ellipse at top, rgba(198,134,43,0.18), transparent 60%)",
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
