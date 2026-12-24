/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F2EFEA',
        surface: '#FAF8F5',
        stone: {
          50: '#F6F3EE',
          100: '#EFEBE4',
          200: '#DCD6CC',
          300: '#C9C1B4',
        },
        ink: {
          DEFAULT: '#141414',
          soft: '#302E2A',
          muted: '#4D4A44',
          subtle: '#767168',
        },
        obsidian: {
          DEFAULT: '#121211',
          elevated: '#1B1A18',
          card: '#23211E',
          border: '#302E29',
        },
        brand: {
          DEFAULT: '#DF4619',
          dark: '#C43810',
          deep: '#C93B12',
          light: '#F49674',
          tint: '#FCEBE4',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', '"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.038em',
        tightish: '-0.022em',
      },
      boxShadow: {
        editorial: '0 24px 60px -18px rgba(20, 20, 20, 0.16), 0 4px 16px -4px rgba(20, 20, 20, 0.06)',
        float: '0 22px 48px -12px rgba(20, 20, 20, 0.28), 0 6px 16px -6px rgba(20, 20, 20, 0.12)',
        toast: '0 18px 40px -10px rgba(20, 20, 20, 0.16), 0 2px 8px rgba(20, 20, 20, 0.06)',
      },
    },
  },
  plugins: [],
};
