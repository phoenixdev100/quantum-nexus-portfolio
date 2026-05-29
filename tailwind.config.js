/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: "#000000",
          dark: "#05050b",
          panel: "rgba(8, 8, 16, 0.65)",
          border: "rgba(0, 243, 255, 0.15)",
          borderPurple: "rgba(189, 0, 255, 0.15)",
          cyan: "#00f3ff",
          purple: "#bd00ff",
          pink: "#ff007f",
          blue: "#0072ff",
          green: "#39ff14",
          text: "#8c9fc2",
          textBright: "#f1f5f9",
        }
      },
      fontFamily: {
        mono: ['"Fira Code"', 'Consolas', 'monospace'],
        display: ['Orbitron', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'glow-pulse': 'glowPulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'floatSlow 8s ease-in-out infinite',
        'float-medium': 'floatSlow 5s ease-in-out infinite',
        'scanline': 'scanline 10s linear infinite',
        'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { opacity: 0.8, filter: 'drop-shadow(0 0 2px rgba(0, 243, 255, 0.3))' },
          '50%': { opacity: 1, filter: 'drop-shadow(0 0 10px rgba(189, 0, 255, 0.6))' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' }
        }
      },
      boxShadow: {
        'cyber-neon': '0 0 15px rgba(0, 243, 255, 0.25)',
        'cyber-purple': '0 0 15px rgba(189, 0, 255, 0.25)',
        'cyber-pink': '0 0 15px rgba(255, 0, 127, 0.25)',
      }
    },
  },
  plugins: [],
}
