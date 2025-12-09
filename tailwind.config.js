/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#0b1220',
          darker: '#070d15',
          panel: '#0f1722',
          border: '#1a2332',
        },
        accent: {
          cyan: '#00d1ff',
          cyanDark: '#0099cc',
          blue: '#0077ff',
        },
        text: {
          primary: '#ffffff',
          secondary: '#a0aec0',
          muted: '#64748b',
        },
        status: {
          success: '#10b981',
          warning: '#f59e0b',
          error: '#ef4444',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(0, 209, 255, 0.3)',
        'panel': '0 4px 6px -1px rgba(0, 0, 0, 0.3)',
      }
    },
  },
  plugins: [],
}
