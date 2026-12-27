import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#0A4D9C",
          gray: "#F5F7FA",
          ink: "#102033"
        }
      }
    }
  },
  plugins: []
};

export default config;
