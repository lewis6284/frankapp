/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",       // same as bg-blue-600
        onPrimary: "#ffffff",
        secondary: "#f3f4f6",     // same as bg-gray-100
        onSecondary: "#1f2937",   // same as text-gray-800
        background: "#ffffff",
        onBackground: "#111827",  // same as text-gray-900
        active: "#facc15",        // same as border-yellow-400
      },
    },
  },
  plugins: [],
}
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      animation: {
        gradient: "gradientMove 8s ease infinite",
      },
      keyframes: {
        gradientMove: {
          "0%": { "background-position": "0% 50%" },
          "50%": { "background-position": "100% 50%" },
          "100%": { "background-position": "0% 50%" },
        },
      },
    },
  },
  plugins: [],
};


