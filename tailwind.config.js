/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coral: {
          50: '#fff5f2',
          100: '#ffe8e0',
          200: '#ffd1c1',
          300: '#ffb199',
          400: '#ff8a66',
          500: '#FF6B35',
          600: '#e65a28',
          700: '#cc4a1d',
          800: '#b33d15',
          900: '#99320f',
        },
        amber: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#F7931E',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        'deep-blue': {
          50: '#e6f1f7',
          100: '#cce3ef',
          200: '#99c7df',
          300: '#66abcf',
          400: '#338fbf',
          500: '#004E89',
          600: '#003e6e',
          700: '#002f53',
          800: '#001f38',
          900: '#00101d',
        }
      },
      fontFamily: {
        handwriting: ["'Caveat'", 'cursive'],
      },
    },
  },
  plugins: [],
}
