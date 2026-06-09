/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#E11D48',
          'red-dark': '#BE123C',
          gold: '#F59E0B',
          'gold-light': '#FDE68A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -4px rgba(0, 0, 0, 0.08)',
        sticky: '0 -4px 24px -4px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
}
