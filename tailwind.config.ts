import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      boxShadow: {
        arcade: "0 22px 70px rgba(15, 23, 42, 0.22)",
        glow: "0 0 34px rgba(34, 211, 238, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
