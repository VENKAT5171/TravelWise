/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#effcf6',
          100: '#d8f8e6',
          200: '#b4f0d0',
          300: '#7be3b0',
          400: '#36ce8a',
          500: '#11b96f',
          600: '#0a9458',
          700: '#0b7548',
          800: '#0d5d3a',
          900: '#0c4d32',
        },
        accent: {
          500: '#f59e0b',
          600: '#d97706',
        },
        ink: '#08111f',
      },
      fontFamily: {
        sans: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 20px 60px rgba(17, 185, 111, 0.18)',
      },
      backgroundImage: {
        mesh:
          'radial-gradient(circle at top left, rgba(17,185,111,0.26), transparent 34%), radial-gradient(circle at top right, rgba(245,158,11,0.2), transparent 30%), linear-gradient(180deg, rgba(8,17,31,0.96), rgba(8,17,31,1))',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
};
