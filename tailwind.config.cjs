/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gameBg: '#0F172A',      // Dark slate background
        gameSurface: '#1E293B', // Slate surface for cards/panels
        snakeGreen: '#22C55E',  // Primary snake color
        snakeDark: '#16A34A',   // Secondary snake shader
        foodRose: '#F43F5E',    // Food color
        textGray: '#E2E8F0',    // Light text color
      },
    },
  },
  plugins: [],
}
