import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#153585"
      },
      fontFamily: {
        sans: ["Helvetica", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;

