/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#000000',
        surface: '#0A0A0A',
        card: '#111111',
        hairline: '#222222',
        'hairline-hover': '#333333',
        signal: '#22C55E',
        'signal-muted': '#16A34A',
        'signal-dim': 'rgba(34, 197, 94, 0.12)',
        danger: '#EF4444',
        'danger-dim': 'rgba(239, 68, 68, 0.10)',
        muted: '#8A8A8A',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
}

