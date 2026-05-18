/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        // High fidelity enterprise palette
        brand: {
          bg: {
            light: '#f8fafc',
            dark: '#030712'
          },
          panel: {
            light: 'rgba(255, 255, 255, 0.65)',
            dark: 'rgba(11, 19, 43, 0.45)'
          },
          border: {
            light: 'rgba(226, 232, 240, 0.8)',
            dark: 'rgba(255, 255, 255, 0.08)'
          },
          navy: {
            DEFAULT: '#0b1329',
            light: '#1c2541',
            dark: '#0b0c10'
          },
          blue: {
            50: '#eff6ff',
            100: '#dbeafe',
            500: '#3b82f6',
            600: '#2563eb',
            900: '#1e3a8a'
          },
          cyan: {
            DEFAULT: '#06b6d4',
            light: '#22d3ee',
            glow: 'rgba(6, 182, 212, 0.15)'
          },
          purple: {
            DEFAULT: '#a855f7',
            light: '#c084fc',
            glow: 'rgba(168, 85, 247, 0.15)'
          },
          gray: {
            50: '#f9fafb',
            100: '#f3f4f6',
            200: '#e5e7eb',
            300: '#d1d5db',
            400: '#9ca3af',
            500: '#6b7280',
            600: '#4b5563',
            700: '#374151',
            800: '#1f2937',
            900: '#111827'
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
        md: '12px',
        lg: '24px'
      },
      boxShadow: {
        'glow-cyan': '0 0 25px rgba(6, 182, 212, 0.25)',
        'glow-purple': '0 0 25px rgba(168, 85, 247, 0.25)',
        'glass-light': '0 8px 32px 0 rgba(31, 38, 135, 0.04), inset 0 1px 1px 0 rgba(255, 255, 255, 0.8)',
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 1px 0 rgba(255, 255, 255, 0.05)',
        'premium': '0 12px 40px -10px rgba(0, 0, 0, 0.15)'
      }
    },
  },
  plugins: [],
}
