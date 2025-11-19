module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'beige': '#F8F5ED',
        'beige-light': '#FAF8F3',
        'gold': '#C09B5B',
        'gold-dark': '#A8824F',
        'dark-brown': '#2C2C2C',
        'brown': '#333333',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'serif': ['Georgia', 'serif'],
        'display': ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}