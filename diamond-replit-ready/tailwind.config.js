/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'base-blue': '#0000ff',
        'base-cerulean': '#3c8aff',
      },
      animation: {
        'shimmer': 'shimmer 6s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '0% 0' },
          '100%': { backgroundPosition: '50% 0' },
        },
      },
    },
  },
  plugins: [],
}

