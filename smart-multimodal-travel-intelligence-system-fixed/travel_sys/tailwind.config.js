/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#0B1220',
        surface: '#0F172A',
        accent: {
          blue: '#2563EB',
          cyan: '#06B6D4',
          violet: '#7C3AED',
        },
      },
      backgroundImage: {
        'grid-glow':
          'radial-gradient(circle at 20% 20%, rgba(37,99,235,0.18), transparent 35%), radial-gradient(circle at 80% 0%, rgba(124,58,237,0.18), transparent 35%), radial-gradient(circle at 50% 100%, rgba(6,182,212,0.15), transparent 40%)',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(15, 23, 42, 0.25)',
        glow: '0 0 40px rgba(37, 99, 235, 0.25)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.6s ease-out both',
        floaty: 'floaty 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
