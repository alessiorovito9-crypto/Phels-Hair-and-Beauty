import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#fdfaf6",
          100: "#fbf5ec",
          200: "#f4ead9"
        },
        blush: {
          50: "#fdf3ef",
          100: "#f9e3da",
          200: "#f1c7b6",
          300: "#e6a98f",
          400: "#d98a6a",
          500: "#c66a48"
        },
        beige: {
          100: "#efe6d8",
          200: "#e4d6bf",
          300: "#cdb89a"
        },
        charcoal: {
          700: "#3a3530",
          800: "#272320",
          900: "#1a1715"
        },
        gold: {
          400: "#d6b67a",
          500: "#c19a55",
          600: "#a07d3d"
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        script: ['"Dancing Script"', "cursive"]
      },
      boxShadow: {
        soft: "0 10px 40px -15px rgba(58, 53, 48, 0.18)",
        card: "0 8px 30px -10px rgba(58, 53, 48, 0.15)"
      },
      backgroundImage: {
        "warm-gradient":
          "linear-gradient(135deg, #fdfaf6 0%, #fbf5ec 40%, #f9e3da 100%)",
        "gold-gradient":
          "linear-gradient(135deg, #d6b67a 0%, #c19a55 60%, #a07d3d 100%)"
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out forwards",
        "fade-in": "fadeIn 1s ease-out forwards",
        "float-slow": "float 6s ease-in-out infinite"
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
