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
          50: "#F4F6FA",
          100: "#E7EBF3",
          200: "#C9D2E3",
          400: "#5C6B8A",
          600: "#33405F",
          800: "#1F2A44",
          900: "#141B2E",
        },
        amber: {
          50: "#FDF4EA",
          100: "#FAE6CC",
          400: "#E8964B",
          500: "#DB8334",
          600: "#BD6C24",
        },
        success: { 50: "#EAF7EE", 500: "#16A34A" },
        danger: { 50: "#FCEAEA", 500: "#DC2626" },
      },
      fontFamily: {
        display: ["Manrope", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(20, 27, 46, 0.06), 0 1px 1px rgba(20, 27, 46, 0.04)",
      },
    },
  },
  plugins: [],
};
export default config;
