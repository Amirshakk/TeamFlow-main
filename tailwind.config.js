/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0D0D0D',
        foreground: '#FFFFFF',
        card: {
          DEFAULT: '#1A1A1A',
          foreground: '#FFFFFF',
        },
        border: '#262626',
        primary: {
          DEFAULT: '#5E5CE6',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#1A1A1A',
          foreground: '#FFFFFF',
        },
        muted: {
          DEFAULT: '#262626',
          foreground: '#A0A0A0',
        },
        accent: {
          DEFAULT: '#5E5CE6',
          foreground: '#FFFFFF',
        },
      },
      borderRadius: {
        lg: '1rem',
        md: '0.75rem',
        sm: '0.5rem',
      },
      boxShadow: {
        'glow-blue': '0 0 20px rgba(94, 92, 230, 0.3)',
        'glow-blue-lg': '0 0 30px rgba(94, 92, 230, 0.4)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

