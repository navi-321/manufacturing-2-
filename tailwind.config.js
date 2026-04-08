/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'slate-deep': '#0a0f1a',
        'slate-dark': '#111827',
        'slate-mid': '#1f2937',
        'slate-light': '#374151',
        graphite: '#4b5563',
        pearl: '#f8fafc',
        'pearl-dim': '#94a3b8',
        amber: '#d97706',
        'amber-hover': '#b45309',
        'surface-1': '#0d1320',
        'surface-2': '#161f2e',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        label: '0.12em',
        wide: '0.06em',
      },
    },
  },
  plugins: [],
};