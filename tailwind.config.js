/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './js/app.js'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F2',
        parchment: '#F3EDE2',
        charcoal: '#1E1C1A',
        muted: '#5C564E',
        gold: '#A68246',
        goldLight: '#C5A467',
        hairline: '#E2D9C8',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
