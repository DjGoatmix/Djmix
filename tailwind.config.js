/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#09090B',
        surface: '#121212',
        elevated: '#18181B',
        highlight: '#1F1F23',
        brand: {
          DEFAULT: '#1DB954',
          light: '#1ED760',
          dark: '#169C46',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      keyframes: {
        eq: {
          '0%, 100%': { transform: 'scaleY(0.3)' },
          '50%': { transform: 'scaleY(1)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        eq: 'eq 0.9s ease-in-out infinite',
        'fade-in': 'fade-in 0.4s ease both',
        'slide-up': 'slide-up 0.35s ease-out both',
      },
    },
  },
  plugins: [],
}
