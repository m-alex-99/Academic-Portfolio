/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
      colors: {
        ink: { 950: '#07090d', 900: '#0b0f16', 800: '#121823', 700: '#1c2434' },
        signal: { DEFAULT: '#22d3ee', dim: '#0e7490' },
      },
    },
  },
  plugins: [],
};
