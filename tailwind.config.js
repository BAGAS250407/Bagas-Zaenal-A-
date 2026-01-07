module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{html,js}'],
  theme: {
    extend: {
      colors: {
        dark: '#1e293b',
        primary: '#ef4444', // red-500
      },
      maxWidth: {
        62.5: '250px',
        30: '120px',
      },
      zIndex: {
        9999: '9999',
      },
    },
  },
  plugins: [],
};
