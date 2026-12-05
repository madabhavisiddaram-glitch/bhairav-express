/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#092B55',
          950: '#04162d',
          900: '#061f3f',
          800: '#0b3567',
          700: '#134179',
          600: '#1f5496',
          200: '#c3d3e8',
          100: '#e1e9f4',
        },
        orange: {
          DEFAULT: '#FF8A24',
          600: '#f07a12',
          700: '#b9560a', // text-safe orange for use on white
          100: '#ffe9d3',
        },
        ink: '#202B38',
        mist: '#F4F7FB',
      },
      fontFamily: {
        sans: ['"Manrope Variable"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        lift: '0 18px 40px -18px rgba(9,43,85,.35)',
        soft: '0 8px 24px -12px rgba(9,43,85,.25)',
      },
      maxWidth: { page: '80rem' },
    },
  },
  plugins: [],
}
