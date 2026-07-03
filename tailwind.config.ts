import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#111111",
        secondary: "#123C69",
        accent: "#FACC15",
        cream: "#E6F7FA",
        light: "#F8FAFC",
        muted: "#64748B",
        teal: "#0F7C8A"
      },
      boxShadow: {
        soft: "0 16px 50px rgba(15, 23, 42, 0.10)",
        lift: "0 22px 70px rgba(15, 23, 42, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
