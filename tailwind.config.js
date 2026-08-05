/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: '#020409',
          card: '#07111F',
          surface: '#050A12',
          border: '#1E293B',
          blue: {
            DEFAULT: '#00BFFF',
            glow: 'rgba(0, 191, 255, 0.4)',
            dim: 'rgba(0, 191, 255, 0.15)',
          },
          cyan: '#00FFFF',
          green: {
            DEFAULT: '#00FF66',
            glow: 'rgba(0, 255, 102, 0.4)',
            dim: 'rgba(0, 255, 102, 0.15)',
          },
          red: {
            DEFAULT: '#FF3344',
            glow: 'rgba(255, 51, 68, 0.4)',
            dim: 'rgba(255, 51, 68, 0.15)',
          },
          amber: '#FFB000',
          text: '#F5F7FA',
          muted: '#94A3B8',
        }
      },
      fontFamily: {
        mono: ['Fira Code', 'JetBrains Mono', 'Consolas', 'monospace'],
        sans: ['Inter', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'neon-blue': '0 0 15px rgba(0, 191, 255, 0.4), inset 0 0 15px rgba(0, 191, 255, 0.1)',
        'neon-green': '0 0 15px rgba(0, 255, 102, 0.4), inset 0 0 15px rgba(0, 255, 102, 0.1)',
        'neon-red': '0 0 15px rgba(255, 51, 68, 0.4), inset 0 0 15px rgba(255, 51, 68, 0.1)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s infinite ease-in-out',
        'scan-line': 'scanLine 8s linear infinite',
        'matrix-fall': 'matrixFall 10s linear infinite',
        'radar-sweep': 'radarSweep 4s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '1', filter: 'drop-shadow(0 0 8px currentColor)' },
          '50%': { opacity: '0.6', filter: 'drop-shadow(0 0 2px currentColor)' },
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
        radarSweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        }
      }
    },
  },
  plugins: [],
}
