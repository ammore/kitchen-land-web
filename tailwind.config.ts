import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f6f7f4',
          100: '#e8ebe3',
          200: '#d1d7c7',
          300: '#b3bda3',
          400: '#95a37f',
          500: '#7a8b64',
          600: '#5f6e4e',
          700: '#4a5740',
          800: '#3d4736',
          900: '#343d2f',
        },
        peach: {
          50: '#fef6ee',
          100: '#fcebd7',
          200: '#f8d3ae',
          300: '#f3b47b',
          400: '#ed8d46',
          500: '#e97022',
          600: '#da5818',
          700: '#b54216',
          800: '#903519',
          900: '#742e18',
        },
      },
    },
  },
  plugins: [],
};

export default config;
