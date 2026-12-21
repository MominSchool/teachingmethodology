/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        urdu: ['"Noto Sans Arabic"', '"Noto Nastaliq Urdu"', 'Tahoma', 'serif'],
        'urdu-display': ['"Noto Nastaliq Urdu"', '"Noto Sans Arabic"', 'serif'],
      },
      colors: {
        // Remapped to prestigious Emerald Teal & Warm Sage palette
        sky: {
          50: '#f0faf7',
          100: '#daf3ec',
          200: '#b3e6d8',
          300: '#7ad2bc',
          400: '#35b498',
          500: '#0d7c66',
          600: '#0a6553',
          700: '#095244',
          800: '#0a4137',
          900: '#0b352e',
        },
        cyan: {
          50: '#fefaf0',
          100: '#fdf0cf',
          200: '#fae09e',
          300: '#f6ca63',
          400: '#efb036',
          500: '#d97706',
          600: '#b45309',
        },
        ink: '#0f2a2e',
        canvas: '#faf8f2',
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(13, 124, 102, 0.08), 0 2px 6px -1px rgba(15, 42, 46, 0.04)',
        card: '0 8px 30px -6px rgba(15, 42, 46, 0.08), 0 2px 8px -2px rgba(13, 124, 102, 0.06)',
        glow: '0 12px 32px -8px rgba(13, 124, 102, 0.30)',
      },
      animation: {
        'fade-up': 'fadeUp 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'scale-in': 'scaleIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
};
