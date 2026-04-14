/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172026",
        coral: "#E85D56",
        mint: "#2DAA8A",
        sky: "#2D7DD2",
        lemon: "#F4C95D"
      }
    }
  },
  plugins: []
};
