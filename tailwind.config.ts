import forms from "@tailwindcss/forms";
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "terra-cuite": "#C2533A",
        "vert-foret": "#2D5F3F",
        "vert-prairie": "#4A9D5F",
        terracotta: "#8B3A2B",
        beige: "#F5F1ED",
        "gris-pierre": "#45556C",
        "gris-brume": "#62748E",
        ivoire: "#FBF8F2",
      },
      fontFamily: {
        heading: ["\"Playfair Display\"", "serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 40px -25px rgba(28, 55, 41, 0.35)",
        card: "0 12px 30px -15px rgba(45, 95, 63, 0.25)",
      },
      backgroundImage: {
        "hero-texture": "radial-gradient(circle at 20% 20%, rgba(242, 229, 217, 0.65) 0%, transparent 60%), radial-gradient(circle at 80% 10%, rgba(210, 232, 219, 0.5) 0%, transparent 50%)",
      },
    },
  },
  plugins: [forms],
};

export default config;

