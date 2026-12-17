import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { ink: "#111111", soft: "#F5F6F8", line: "#E5E7EB", accent: "#385DD6", sun: "#FB732A", muted: "#6E6E73" } } },
  plugins: [],
} satisfies Config;
