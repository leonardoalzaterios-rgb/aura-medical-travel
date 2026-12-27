/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        aura: {
          cream: '#F5F2E6',
          ivory: '#FCFBF7',
          navy: '#072233',
          'navy-soft': '#0E3147',
          ink: '#0B1F2A',
          slate: '#475569',
          jade: '#0E6B5E',
          'jade-hover': '#0B564B',
          gold: '#B8924A',
          'gold-soft': '#E9DEC7',
          border: '#E4DEC9',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
