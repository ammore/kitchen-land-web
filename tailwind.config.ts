import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        clay: {
          50: '#fdf5f0',
          100: '#f9e6d9',
          200: '#f2c9b2',
          300: '#e8a585',
          400: '#dc7f5a',
          500: '#c8613a',
          600: '#b5492a',
          700: '#963a24',
          800: '#7a3122',
          900: '#652a1f',
        },
        cream: {
          50: '#fefcf9',
          100: '#fdf8f0',
          200: '#faf0e1',
          300: '#f4e3cc',
          400: '#e8cfab',
          500: '#d4b48a',
          600: '#b8926a',
          700: '#957352',
          800: '#7a5e44',
          900: '#5e4835',
        },
        herb: {
          50: '#f4f6f0',
          100: '#e5eadb',
          200: '#cdd6b9',
          300: '#aebb90',
          400: '#8fa06b',
          500: '#72854e',
          600: '#586a3b',
          700: '#445231',
          800: '#39432a',
          900: '#313a26',
        },
        umber: {
          50: '#faf6f3',
          100: '#f0e8e0',
          200: '#e0cfc0',
          300: '#ccae98',
          400: '#b88d72',
          500: '#a87658',
          600: '#96634a',
          700: '#7d503f',
          800: '#674338',
          900: '#4d3229',
        },
      },
    },
  },
  plugins: [],
};

export default config;
