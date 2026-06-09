import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Gill Sans",
          "Gill Sans MT",
          "GillSans",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      colors: {
        ink: {
          950: "#041a21",
          900: "#062630",
          800: "#0a3643",
          700: "#124b5d",
        },
        aura: {
          violet: "#0085a3",
          magenta: "#008ea9",
          rose: "#fdb71a",
          cyan: "#00A887",
          indigo: "#00657c",
        },
        genie: {
          mint: "#00A887",
          teal: "#008ea9",
          deep: "#052f39",
          leaf: "#dbdee0",
        },
        walden: {
          primary: "#0085a3",
          primaryDark: "#00657c",
          secondaryBlue: "#008ea9",
          secondaryGold: "#fdb71a",
          secondaryGreen: "#00A887",
          tertiaryLight: "#dbdee0",
          tertiaryDark: "#5a5d66",
        },
      },
      backgroundImage: {
        "voice-canvas":
          "radial-gradient(ellipse at top, rgba(0,133,163,0.35), transparent 60%), radial-gradient(ellipse at bottom, rgba(0,168,135,0.2), transparent 55%), linear-gradient(180deg, #041a21 0%, #062630 100%)",
        "avatar-canvas":
          "radial-gradient(ellipse at top left, rgba(0,168,135,0.35), transparent 55%), radial-gradient(ellipse at bottom right, rgba(0,142,169,0.25), transparent 50%), linear-gradient(160deg, #052f39 0%, #0a3643 50%, #124b5d 100%)",
        "orb-core":
          "radial-gradient(circle at 30% 30%, #fdb71a 0%, #008ea9 30%, #0085a3 60%, #00657c 100%)",
      },
      boxShadow: {
        orb: "0 0 80px rgba(0,133,163,0.5), 0 0 200px rgba(0,133,163,0.25)",
        glass:
          "inset 0 1px 0 rgba(255,255,255,0.08), 0 10px 40px rgba(0,0,0,0.4)",
      },
      keyframes: {
        breathe: {
          "0%, 100%": { transform: "scale(1)", filter: "brightness(1)" },
          "50%": { transform: "scale(1.04)", filter: "brightness(1.08)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        bob: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "chip-rise": {
          "0%": { opacity: "0", transform: "translateX(18px)", filter: "blur(2px)" },
          "100%": { opacity: "1", transform: "translateX(0)", filter: "blur(0)" },
        },
      },
      animation: {
        breathe: "breathe 5s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        bob: "bob 3.6s ease-in-out infinite",
        "chip-rise": "chip-rise 700ms cubic-bezier(0.16, 1, 0.3, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
