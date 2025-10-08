module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f4f7f8',
          100: '#e8eef1',
          200: '#c6d8de',
          300: '#a4c2cb',
          400: '#6196a5',
          500: '#497285', // Cor principal
          600: '#3d5f73',
          700: '#324c5e',
          800: '#273948',
          900: '#1d2833',
        },
        secondary: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#2B4450', // Cor secundária escura
          600: '#263d47',
          700: '#20343c',
          800: '#1a2a31',
          900: '#142026',
        },
        accent: {
          50: '#fef7f0',
          100: '#feeee0',
          200: '#fdd5b8',
          300: '#fcbc90',
          400: '#fa9a40',
          500: '#F78536', // Cor de destaque
          600: '#de7730',
          700: '#b8632a',
          800: '#924f23',
          900: '#77401d',
        },
        neutral: {
          50: '#fefefe',
          100: '#fdfdfd',
          200: '#f9fafb',
          300: '#f5f6f7',
          400: '#eef0f1',
          500: '#DFEBED', // Cor neutra clara
          600: '#c9d3d6',
          700: '#a8b0b3',
          800: '#868d90',
          900: '#6e7476',
        },
      },
    },
  },
  plugins: [],
}