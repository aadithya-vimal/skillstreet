/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          blue: '#1e3a8a',
          dark: '#0f172a',
          deep: '#0B0F1A',
        },
        skillstreet: {
          orange: '#FF4500',
        }
      },
    },
  },
  plugins: [],
}
