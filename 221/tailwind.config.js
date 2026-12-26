/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: { colors: { ink: '#101827', brand: '#6d5dfc', mint: '#27c6a3' }, boxShadow: { soft: '0 18px 60px rgba(16,24,39,.10)' } } },
  plugins: []
}