/** @type {import('tailwindcss').Config} */
import flowbite from 'flowbite/plugin';

module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",

    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    './node_modules/flowbite/**/*.js'
  ],
  theme: {
    screens:{
      'xs': '320px',
      'xxs': '375px',
      'ssm': '550px',
      'sm': '640px',       // existing tailwind default (or your custom one)
      'md': '768px',
      'lg': '1024px',
      'lgg':'1110px',
      'llg': '1280px',
      'xl': '1440px',
      'xll': '1536px',
      'xlll': '1700px',
      'xxl': '1920px',
    },
    extend: {
      colors:{
        'grey-btn':'#1F2937',
        'primary':'#39823E',
        'lightBlack':'#414141',
        'heading':'#4A4A4A',
        'para':'#A4A4A4',
        'background':'#F5F5F5'
      },
      fontFamily: {
        inter: ["var(--font-inter)", "sans-serif"],
        jakarta: ["var(--font-plus-jakarta)", "sans-serif"],
        dmSans:["var(--font-dmSans)","sans-serif"]
      },
    },
  },
  plugins: [flowbite],
};
