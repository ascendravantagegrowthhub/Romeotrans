import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1220",
        mist: "#F1F3F8",
        line: "#D9DEE8",
        night: "#0B1220",
        night2: "#121C36",
        gold: "#E8B64C",
        leaf: { DEFAULT: "#1E2F5C", dark: "#0B1220", soft: "#E6EAF5" },
        flag: { DEFAULT: "#E8B64C", soft: "#FBF0D2" },
      },
      fontFamily: {
        display: ["Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
