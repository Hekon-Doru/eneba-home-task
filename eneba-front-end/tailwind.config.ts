import type { Config } from 'tailwindcss'
import lineClamp from '@tailwindcss/line-clamp'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'eneba-purple': '#4518AC',
        'eneba-card': '#1E1B3C',
        'eneba-border': '#7C3AED',
        'eneba-green': '#4ADE80',
        'eneba-cashback': '#5EEAD4',
        'eneba-cashback-text': '#134E4A',
      },
    },
  },
  plugins: [lineClamp],
} satisfies Config
