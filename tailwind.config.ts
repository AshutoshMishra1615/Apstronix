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
        background: "#F3F6F8", // Light Cool Gray / Cloud
        surface: {
          50: "#111827", // Gray 900 - Primary Text
          100: "#1f2937", // Gray 800 - Secondary Text
          200: "#374151", // Gray 700
          300: "#4b5563", // Gray 600 - Muted Text
          400: "#6b7280", // Gray 500
          500: "#9ca3af", // Gray 400
          600: "#d1d5db", // Gray 300
          700: "#e5e7eb", // Gray 200 - Borders
          800: "#f3f4f6", // Gray 100 - Light BGs/Hover
          900: "#ffffff", // Pure White Cards
          950: "#ffffff", // Pure White
        },
        brand: {
          DEFAULT: "#2196F3", // Sky Blue
          50: "#E3F2FD",
          100: "#BBDEFB",
          200: "#90CAF9",
          300: "#64B5F6",
          400: "#42A5F5",
          500: "#2196F3",
          600: "#1E88E5",
          700: "#1976D2",
          800: "#1565C0",
          900: "#0D47A1",
          950: "#0A3D91",
        },
        accent: {
          DEFAULT: "#4CAF50", // Leaf Green
          50: "#E8F5E9",
          100: "#C8E6C9",
          200: "#A5D6A7",
          300: "#81C784",
          400: "#66BB6A",
          500: "#4CAF50",
          600: "#43A047",
          700: "#388E3C",
          800: "#2E7D32",
          900: "#1B5E20",
          950: "#0E3E10",
        },
        highlight: {
          DEFAULT: "#FFEB3B", // Sun Yellow
          50: "#FFFDE7",
          100: "#FFF9C4",
          200: "#FFF59D",
          300: "#FFF176",
          400: "#FFEE58",
          500: "#FFEB3B",
          600: "#FDD835",
          700: "#FBC02D",
          800: "#F9A825",
          900: "#F57F17",
          950: "#E65100",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "sans-serif"],
        heading: ["var(--font-outfit)", "sans-serif"],
        mono: ["var(--font-space-grotesk)", "monospace"],
        poppins: ["var(--font-poppins)", "sans-serif"],
      },
      animation: {
        "spin-slow": "spin 12s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
