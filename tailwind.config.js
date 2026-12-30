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
        ink: {
          950: 'rgb(var(--ink-950) / <alpha-value>)',
          900: 'rgb(var(--ink-900) / <alpha-value>)',
          800: 'rgb(var(--ink-800) / <alpha-value>)',
          700: 'rgb(var(--ink-700) / <alpha-value>)',
        },
        signal: { DEFAULT: 'rgb(var(--signal) / <alpha-value>)', dim: '#0e7490' },
        accent: 'rgb(var(--accent) / <alpha-value>)',
        slate: {
          200: 'rgb(var(--text-200) / <alpha-value>)',
          300: 'rgb(var(--text-300) / <alpha-value>)',
          400: 'rgb(var(--text-400) / <alpha-value>)',
          500: 'rgb(var(--text-500) / <alpha-value>)',
        },
        white: 'rgb(var(--text-heading) / <alpha-value>)',
        red: { 400: 'rgb(var(--error) / <alpha-value>)' },
        amber: { 400: 'rgb(var(--warning) / <alpha-value>)' },
      },
    },
  },
  plugins: [],
};
