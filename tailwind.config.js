/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',
        surface: '#FFFFFF',
        sand: '#EFE9DF',
        forest: {
          DEFAULT: '#15803D',
          dark: '#166534',
          soft: '#ECFDF5',
        },
        ink: {
          DEFAULT: '#1F2937',
          muted: '#57534E',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
