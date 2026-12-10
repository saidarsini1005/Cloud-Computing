/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#09090b",
        ember: "#dc2626",
        gold: "#eab308",
      },
      fontFamily: {
        display: ["Cinzel", "Georgia", "serif"],
        story: ["Playfair Display", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
