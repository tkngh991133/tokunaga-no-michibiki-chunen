import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#1B1F2A",
          deep: "#12151D",
          card: "#242A38",
        },
        gold: {
          DEFAULT: "#C6A15B",
          soft: "#D9BE8C",
        },
        plum: {
          DEFAULT: "#8B5A6B",
          soft: "#B48695",
        },
        paper: {
          DEFAULT: "#EDE8DD",
          muted: "#9AA0AF",
        },
      },
      fontFamily: {
        mincho: ["var(--font-mincho)", "serif"],
        gothic: ["var(--font-gothic)", "sans-serif"],
      },
      backgroundImage: {
        dusk: "linear-gradient(180deg, #1B1F2A 0%, #2A2438 55%, #3A2A3A 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
