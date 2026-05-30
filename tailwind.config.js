/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        enterprise: {
          blue: '#0057FF',
          azure: '#0EA5E9',
          dark: '#0F172A',
          gray: '#64748B',
          light: '#F8FAFC',
          border: '#E2E8F0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'enterprise': '0 4px 20px -2px rgba(15, 23, 42, 0.05), 0 2px 10px -1px rgba(15, 23, 42, 0.03)',
        'enterprise-hover': '0 20px 40px -4px rgba(0, 87, 255, 0.08), 0 8px 20px -2px rgba(15, 23, 42, 0.04)',
      }
    },
  },
  plugins: [],
}
