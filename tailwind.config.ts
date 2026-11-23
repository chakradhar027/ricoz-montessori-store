import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FCFAF6",
          100: "#FAF7F0", // Warm Cream Primary Canvas
          200: "#F4EFE6", // Light Linen Surface
          300: "#E7E2D8", // Neutral Border
        },
        sage: {
          50: "#F2F5F1",
          100: "#E1E8DF",
          200: "#C4D2C1",
          500: "#748B70", // Primary Accent Sage Green
          600: "#5E725A", // Darker Sage for hover
          700: "#495946",
        },
        beige: {
          100: "#F8F5EE",
          200: "#E9DFC9", // Soft Natural Beige
          300: "#D8C7A5",
          400: "#C6AF83",
        },
        charcoal: {
          800: "#363B36",
          900: "#292D29", // Deep Charcoal readable text
        },
        terracotta: {
          500: "#D97757", // Warm terracotta accent
          600: "#BF6143",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-dmsans)", "DM Sans", "system-ui", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 2px 10px rgba(41, 45, 41, 0.04)",
        hover: "0 10px 25px rgba(41, 45, 41, 0.08)",
        drawer: "-4px 0 25px rgba(41, 45, 41, 0.12)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
};
export default config;
