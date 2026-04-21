/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        cream:  '#f0ebe0',
        brown:  '#3d2314',
        terra:  '#c45a5a',
        amber:  '#e8c97a',
        sage:   '#a8a48a',
        card:   '#faf7f2',
        muted:  '#9a8878',
        border: '#e0d8cc',
      },
      fontFamily: {
        sans:          ['DMSans_400Regular'],
        'sans-medium': ['DMSans_500Medium'],
        'sans-bold':   ['DMSans_700Bold'],
        'sans-extrabold': ['DMSans_800ExtraBold'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '22px',
        '4xl': '28px',
      },
    },
  },
  plugins: [],
}
