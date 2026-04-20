import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        // Warm cozy-modern palette
        canvas: "#F7F3ED",      // warm cream page background
        paper: "#FFFFFF",       // elevated surface
        ink: "#1F1B17",         // primary text
        muted: "#6B6358",       // secondary text
        line: "#E8E0D2",        // warm hairline borders
        terracotta: "#C97B5A",  // primary accent
        clay: "#A85A3C",        // accent deep
        sand: "#EFE6D6",        // subtle fill
        sage: "#8B9A7B",        // secondary accent
        honey: "#D4A657",       // tertiary warm
      },
      boxShadow: {
        cozy: "0 1px 2px rgba(31,27,23,0.04), 0 8px 24px rgba(31,27,23,0.06)",
        "cozy-lg": "0 2px 4px rgba(31,27,23,0.05), 0 20px 50px rgba(31,27,23,0.10)",
        inset: "inset 0 1px 0 rgba(255,255,255,0.6)",
      },
      backgroundImage: {
        "warm-glow":
          "radial-gradient(1000px 500px at 50% -10%, rgba(201,123,90,0.12), transparent 60%)",
        "paper-noise":
          "radial-gradient(circle at 20% 30%, rgba(201,123,90,0.04) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(139,154,123,0.04) 0%, transparent 50%)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "slide-up": "slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
        "float": "float 7s ease-in-out infinite",
        "shimmer": "shimmer 2.2s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
