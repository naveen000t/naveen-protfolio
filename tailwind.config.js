/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-green': '#00ff00',
        'dark-bg': '#050505',
        'terminal-bg': '#0a0a0a',
        'hacker-gray': '#1a1a1a',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        fira: ['"Fira Code"', 'monospace'],
      },
      boxShadow: {
        'neon': '0 0 5px theme("colors.green.400"), 0 0 20px theme("colors.green.600")',
        'neon-hover': '0 0 10px theme("colors.green.300"), 0 0 30px theme("colors.green.500"), 0 0 50px theme("colors.green.500")',
      },
      animation: {
        'glitch': 'glitch 1s linear infinite',
        'blink': 'blink 1s step-end infinite',
      },
      keyframes: {
        glitch: {
          '2%, 64%': { transform: 'translate(2px,0) skew(0deg)' },
          '4%, 60%': { transform: 'translate(-2px,0) skew(0deg)' },
          '62%': { transform: 'translate(0,0) skew(5deg)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        }
      }
    },
  },
  plugins: [],
}
