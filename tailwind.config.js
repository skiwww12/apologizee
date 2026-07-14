/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: "#ff4d8d",
        secondary: "#ff94b8",
        dark: "#050505",
      },

      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },

      animation: {
        floating: "floating 4s ease-in-out infinite",
        pulseSlow: "pulseSlow 3s infinite",
      },

      keyframes: {
        floating: {
          "0%,100%": {
            transform: "translateY(0px)",
          },

          "50%": {
            transform: "translateY(-15px)",
          },
        },

        pulseSlow: {
          "0%,100%": {
            opacity: "1",
          },

          "50%": {
            opacity: ".6",
          },
        },
      },
    },
  },

  plugins: [],
};