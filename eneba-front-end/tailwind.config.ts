import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'eneba-purple': '#4114A4',
        'eneba-card': '#24184B',
        'eneba-border': '#5B2BCE',
      },
    },
  },
  plugins: [],
} satisfies Config
