// client/tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#1a1a2e',
        'dark-card': '#16213e',
        'neon-blue': '#0ff', // Cyan-like
        'neon-purple': '#a626d3',
        'neon-pink': '#ff007f',
        'neon-green': '#39ff14',
      },
      boxShadow: {
        'neon-sm': '0 0 5px var(--tw-shadow-color), 0 0 10px var(--tw-shadow-color)',
        'neon-md': '0 0 10px var(--tw-shadow-color), 0 0 20px var(--tw-shadow-color)',
        'neon-lg': '0 0 15px var(--tw-shadow-color), 0 0 30px var(--tw-shadow-color)',
        'neon-xl': '0 0 20px var(--tw-shadow-color), 0 0 40px var(--tw-shadow-color)',
        'inner-neon': 'inset 0 0 8px var(--tw-shadow-color)',
      },
      keyframes: {
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px #0ff, 0 0 10px #0ff, 0 0 15px #0ff, 0 0 20px #0ff, 0 0 25px #0ff, 0 0 30px #0ff, 0 0 35px #0ff' },
          '50%': { boxShadow: '0 0 10px #0ff, 0 0 20px #0ff, 0 0 30px #0ff, 0 0 40px #0ff, 0 0 50px #0ff, 0 0 60px #0ff, 0 0 70px #0ff' },
        },
        gradientPulse: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        tickAppear: {
          '0%': { transform: 'scale(0) rotate(0deg)', opacity: '0' },
          '50%': { transform: 'scale(1.2) rotate(-5deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
      },
      animation: {
        glow: 'glow 2s infinite alternate',
        gradientPulse: 'gradientPulse 4s ease infinite',
        tickAppear: 'tickAppear 0.3s ease-out forwards',
      },
    },
  },
  plugins: [],
}