/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#e6f5ea',
          DEFAULT: '#22a06b',
          dark: '#166f4a',
        },
      },
      boxShadow: {
        card: '0 12px 30px rgba(15, 118, 110, 0.08)',
      },
      borderRadius: {
        xl: '1.25rem',
      },
    },
  },
  plugins: [],
}
