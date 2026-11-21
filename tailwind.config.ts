import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        mist: {
          50: "#f6f8f6",
          100: "#eaf0ea",
          200: "#d6e2d6",
          300: "#b5ccb6",
          400: "#8eb190",
          500: "#6e9571",
          600: "#557958",
          700: "#446047",
          800: "#384e3a",
          900: "#2f4131",
          950: "#18241a",
        },
        wood: {
          50: "#fdf8f4",
          100: "#f9eee5",
          200: "#f1dcce",
          300: "#e6c2ab",
          400: "#d7a181",
          500: "#cb8561",
          600: "#bd6e4a",
          700: "#9d573d",
          800: "#7f4736",
          900: "#673d30",
          950: "#371d17",
        },
        lunar: {
          light: "rgba(255, 255, 255, 0.72)",
          card: "rgba(255, 255, 255, 0.82)",
          glass: "rgba(255, 255, 255, 0.65)",
          border: "rgba(255, 255, 255, 0.45)",
          dark: "rgba(18, 26, 21, 0.85)",
        }
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'sans-serif'],
        display: ['var(--font-display)', 'serif'],
      },
      backdropBlur: {
        'xs': '2px',
      },
      boxShadow: {
        'glass': '0 20px 40px -15px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(255, 255, 255, 0.6) inset',
        'glass-hover': '0 25px 50px -12px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(255, 255, 255, 0.8) inset',
        'pill': '0 10px 25px -5px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(255, 255, 255, 0.9) inset',
        'glow': '0 0 40px -10px rgba(110, 149, 113, 0.35)',
      }
    },
  },
  plugins: [],
};
export default config;
