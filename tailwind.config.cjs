/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        "bg-dark": "#050505",
        "cyan": "#4FF6FF"
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["'Cormorant Garamond'", "serif"]
      },
      boxShadow: {
        "glow": "0 0 20px rgba(79, 246, 255, 0.6)"
      }
    }
  },
  plugins: []
};
