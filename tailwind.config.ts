import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: "#7d8f69",
          deep: "#55663f",
          soft: "#aebc9c",
          paper: "#e7ead9",
        },
        ivory: "#fbf7ec",
        cream: "#f4ecd9",
        gold: {
          DEFAULT: "#b98a2f",
          light: "#d9b45b",
          deep: "#8a6414",
        },
        ink: "#2f3324",
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
