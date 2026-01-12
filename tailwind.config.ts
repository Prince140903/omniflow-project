import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Industrial color palette - navy, grays, accent
        primary: {
          50: "#e6eef5",
          100: "#ccdcea",
          200: "#99b9d5",
          300: "#6697c0",
          400: "#3374ab",
          500: "#005196", // Main navy blue
          600: "#004178",
          700: "#00315a",
          800: "#00203c",
          900: "#00101e",
        },
        accent: {
          orange: "#e74c3c", // Armstrong/Param red-orange
          red: "#c0392b",
          yellow: "#bfd730", // Lime green/yellow from reference
        },
        industrial: {
          gray: {
            50: "#f8f9fa",
            100: "#f1f3f5",
            200: "#e9ecef",
            300: "#dee2e6",
            400: "#ced4da",
            500: "#adb5bd",
            600: "#6c757d",
            700: "#495057",
            800: "#343a40",
            900: "#212529",
          },
        },
      },
      spacing: {
        // Custom industrial spacing - tight, controlled
        "12": "3rem", // 48px - standard section padding
        "14": "3.5rem", // 56px
        "16": "4rem", // 64px - section padding upper range
        "18": "4.5rem", // 72px
        "20": "5rem", // 80px - hero padding
        "22": "5.5rem", // 88px
        "24": "6rem", // 96px
      },
      fontSize: {
        // Tight, professional typography
        xs: ["0.75rem", { lineHeight: "1.2" }],
        sm: ["0.875rem", { lineHeight: "1.4" }],
        base: ["1rem", { lineHeight: "1.5" }],
        lg: ["1.125rem", { lineHeight: "1.5" }],
        xl: ["1.25rem", { lineHeight: "1.4" }],
        "2xl": ["1.5rem", { lineHeight: "1.3" }],
        "3xl": ["1.875rem", { lineHeight: "1.25" }],
        "4xl": ["2.25rem", { lineHeight: "1.2" }],
        "5xl": ["3rem", { lineHeight: "1.1" }],
      },
      fontFamily: {
        sans: [
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
      },
      maxWidth: {
        "8xl": "90rem",
        "9xl": "100rem",
      },
    },
  },
  plugins: [],
};
export default config;
