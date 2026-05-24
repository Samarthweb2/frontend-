/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#06b6d4',
        secondary: '#0f172a',
        accent: '#00ff41',
        light: '#f0f9ff',
        dark: '#0a0e27',
        'slate': {
          '950': '#0f172a',
          '900': '#0f1419',
        },
        'cyber': {
          '500': '#06b6d4',
          '600': '#0891b2',
        },
        'neon': {
          'green': '#00ff41',
          'pink': '#ff006e',
          'cyan': '#00d9ff',
        },
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-right': 'slideRight 0.6s ease-out forwards',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'scan-pulse': 'scanPulse 2s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          'from': { opacity: '0', transform: 'translateY(20px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        slideRight: {
          'from': { opacity: '0', transform: 'translateX(-20px)' },
          'to': { opacity: '1', transform: 'translateX(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(0, 217, 255, 0.3)' },
          '50%': { opacity: '0.7', boxShadow: '0 0 40px rgba(0, 217, 255, 0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        scanPulse: {
          '0%': { boxShadow: '0 0 0 0 rgba(0, 217, 255, 0.7)' },
          '50%': { boxShadow: '0 0 0 10px rgba(0, 217, 255, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(0, 217, 255, 0)' },
        },
      },
      boxShadow: {
        'neon': '0 0 20px rgba(0, 217, 255, 0.5)',
        'neon-lg': '0 0 40px rgba(0, 217, 255, 0.7)',
        'glow': '0 0 30px rgba(6, 182, 212, 0.4)',
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
}
