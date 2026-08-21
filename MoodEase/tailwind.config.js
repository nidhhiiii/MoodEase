/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",        // If you're using plain HTML
    "./src/**/*.{js,ts,jsx,tsx}", // For React, Vue, etc.
  ],
  theme: {
    extend: {
      colors: {
        primary: "#ff5757", // You mentioned liking this color
        secondary: "#4a4a4a",
        accent: "#ffe5e5",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"], // Modern clean font
        mood: ["Poppins", "sans-serif"], // For headings
      },
      boxShadow: {
        mood: "0 4px 20px rgba(255, 87, 87, 0.4)", // Soft red glow
      },
    },
  },
  plugins: [],
};
