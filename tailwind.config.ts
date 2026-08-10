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
        asphalt: "#0A0A0A",
        charcoal: "#171717",
        "dirty-white": "#F1EFE8",
        "electric-blue": "#135DFF",
        "spray-purple": "#7B2CFF",
        "tape-yellow": "#F6C515",
        "muted-gray": "#949494",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "rise-in": {
          "0%": { opacity: "0", transform: "translateY(24px) scale(0.98)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "glow-on": {
          "0%": { boxShadow: "0 0 0 rgba(19,93,255,0)" },
          "100%": { boxShadow: "0 0 60px rgba(19,93,255,0.35)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.5s ease-out forwards",
        "rise-in": "rise-in 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        "glow-on": "glow-on 0.9s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
