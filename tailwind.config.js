/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tealDeep: '#063B46',
        navyDark: '#071D29',
        limeAccent: '#C4E83D',
        offWhite: '#F7F6EF',
        purpleSoft: '#A88BFF',
        inkBlack: '#111111',
      },
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        serifEditorial: ['"Instrument Serif"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
