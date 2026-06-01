import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Gulf Coast palette pulled from the mockup
        lagoon: {
          50: "#eefafa",
          100: "#d2f1f2",
          200: "#a7e3e5",
          300: "#6fcdd1",
          400: "#36adb3",
          500: "#1c9097", // primary water teal
          600: "#15737a",
          700: "#155c63",
          800: "#114950",
          900: "#0e3d43",
        },
        harbor: "#0f4d54", // deep teal cards / headings
        sand: "#f7f4ee", // warm off-white sections
        shell: "#ffffff",
        sunset: {
          400: "#fbbf5b",
          500: "#f5a623", // primary amber CTA
          600: "#e08c10",
        },
        ink: "#13343a", // body text on light
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui"],
        sans: ["var(--font-body)", "ui-sans-serif", "system-ui"],
      },
      boxShadow: {
        card: "0 4px 24px -8px rgba(15, 77, 84, 0.18)",
        "card-hover": "0 18px 40px -12px rgba(15, 77, 84, 0.28)",
        float: "0 24px 60px -20px rgba(15, 77, 84, 0.35)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
      backgroundImage: {
        "sunset-gradient":
          "linear-gradient(135deg, #6fcdd1 0%, #b7d6c8 45%, #f6c98a 78%, #f5a86a 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
