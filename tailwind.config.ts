import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Lora", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        cream: {
          50: "#fdfcf9",
          100: "#f8f5ef",
          200: "#f0ebe0",
        },
        ink: {
          DEFAULT: "#1a1a2e",
          light: "#2d2d44",
          muted: "#5a5a7a",
        },
        accent: {
          DEFAULT: "#7c6fcd",
          light: "#a89fd8",
          dark: "#5a4fb0",
        },
        sage: {
          DEFAULT: "#6b8f71",
          light: "#a8c4ac",
        },
      },
      typography: {
        DEFAULT: {
          css: {
            color: "#1a1a2e",
            fontFamily: "Lora, Georgia, serif",
            "h1, h2, h3": {
              fontFamily: "Lora, Georgia, serif",
              color: "#1a1a2e",
            },
            a: {
              color: "#7c6fcd",
              "&:hover": { color: "#5a4fb0" },
            },
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
