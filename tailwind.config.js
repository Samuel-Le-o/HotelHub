/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        atelier: {
          dark: '#0A0A0A',
          surface: '#121212',
          card: '#1A1A1A',
          beige: '#F5F5F0',
          gold: '#C5A880',
          goldLight: '#E5D5C0',
          neon: '#00E5FF' // Telemetry data point highlight
        }
      },
      fontFamily: {
        serif: ['Didot', 'Bodoni MT', 'Cinzel', 'Georgia', 'serif'],
        sans: ['Inter', 'Montserrat', 'Helvetica', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      }
    },
  },
  plugins: [],
}