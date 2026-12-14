import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        page: "#f6f5f2",
        navy: { DEFAULT: "#16264a", soft: "#24386b" },
        brand: "#2563eb",
        gold: { DEFAULT: "#c9973a", dark: "#b0832f" },
        ink: "#1c2536",
        muted: "#5d6678",
        edge: "#e6e3dc",
        steel: "#2f5f8f",
        tag: { bg: "#ece9e2", fg: "#3f4a5f" },
        verdict: "#f0ede7",
        warn: { bg: "#fffbe6", edge: "#f4e3a1", fg: "#92560e" },
        good: "#2f9e6b",
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
