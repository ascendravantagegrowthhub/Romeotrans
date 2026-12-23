import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0F1A2B",
        mist: "#EEF2F6",
        line: "#D5DCE5",
        leaf: { DEFAULT: "#0B7A4B", dark: "#085C38", soft: "#E3F3EA" },
        flag: { DEFAULT: "#F2B705", soft: "#FFF3C4" },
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
