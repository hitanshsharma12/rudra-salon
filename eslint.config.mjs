/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Cormorant Garamond", "serif"],
        accent: ["Cinzel", "serif"],
      },
      colors: {
        gold: {
          300: "#e8c97e",
          400: "#d4a843",
          500: "#b8860b",
          600: "#9a6f0a",
        },
        dark: {
          900: "#0a0806",
          800: "#120f0a",
          700: "#1a1510",
          600: "#241e16",
        },
        cream: "#f5ede0",
      },
    },
  },
  plugins: [],
};

export default config;