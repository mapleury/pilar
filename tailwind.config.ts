import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        soft: "#F5F6F8",
        line: "#E5E7EB",
        accent: "#385DD6",
        sun: "#FB732A",
        muted: "#6E6E73",
        pilar: {
          bg: "#F6F8FC",
          primary: "#3B5BDB",
          primaryDark: "#2F4AC2",
          accent: "#F97316",
          accentDark: "#EA580C",
          dark: "#0F172A",
          muted: "#64748B",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
