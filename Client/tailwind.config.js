import daisyui from "daisyui";
import THEMES from "./src/constants/index.js";
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      animation: {
        "alternate-pulse":
          "alternate-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        "alternate-pulse": {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.4 },
        },
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: THEMES,
    darkTheme: "dark", // explicitly set dark theme
    base: true,
    styled: true,
    utils: true,
  },
};
