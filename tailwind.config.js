/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          'positivus': {
            green: '#B9FF66',
            dark: '#191A23',
            gray: '#F3F3F3',
            'dark-gray': '#292A32',
          }
        },
        fontFamily: {
          'space': ['Space Grotesk', 'sans-serif'],
        },
        screens: {
          'sm': '640px',
          'md': '768px',
          'lg': '1024px',
          'xl': '1280px',
          '2xl': '1536px',
        },
      },
    },
    plugins: [],
  }