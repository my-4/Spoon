/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f4fbf1',
          100: '#e5f5df',
          200: '#c9e9c0',
          300: '#9ed68f',
          400: '#73c764',
          500: '#57b84a',
          600: '#3f9d39',
          700: '#337d31',
          800: '#2d642d',
          900: '#285428',
        },
        accent: {
          50: '#fff8f1',
          100: '#ffedd7',
          200: '#ffd4a3',
          300: '#ffb76c',
          400: '#ff983f',
          500: '#ff8125',
          600: '#f16717',
        },
        ink: '#20262e',
        soft: '#f6f7f2',
      },
      boxShadow: {
        card: '0 18px 44px rgba(59, 107, 50, 0.09)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      fontFamily: {
        sans: ['"Noto Sans SC"', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
      },
      backgroundImage: {
        'page-glow':
          'radial-gradient(circle at top, rgba(202, 235, 188, 0.5), rgba(255,255,255,0) 32%), linear-gradient(180deg, #f9fbf7 0%, #f5f2ea 100%)',
      },
    },
  },
  plugins: [],
};
