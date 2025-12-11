/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: '#d4af37',
        green: '#004d40',
        dark: '#1c1917',
        light: '#fdfbf7',
      },
      fontFamily: {
        serif: ['var(--font-cinzel)', 'serif'],
        sans: ['var(--font-montserrat)', 'sans-serif'],
      },
      animation: {
        shine: 'shine 4s linear infinite',
      },
      keyframes: {
        shine: {
          '100%': { backgroundPosition: '200% center' },
        },
      },
    },
  },
  plugins: [],
}