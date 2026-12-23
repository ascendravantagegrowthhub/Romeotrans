import type { Config } from "tailwindcss";

const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        mist: v("bg"),          // page background
        card: v("card"),        // cards and panels
        ink: v("text"),         // main text
        muted: v("muted"),      // secondary text
        line: v("border"),      // borders
        onprimary: v("on-primary"),
        primary: { DEFAULT: v("primary"), hover: v("primary-hover"), soft: v("primary-soft") },
        // legacy names used by the app pages, mapped onto the palette
        leaf: { DEFAULT: v("primary"), dark: v("primary-hover"), soft: v("primary-soft") },
        flag: { DEFAULT: v("flag"), soft: v("flag-soft"), text: v("flag-text") },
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
