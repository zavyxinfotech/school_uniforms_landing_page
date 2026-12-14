import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#071B49',
          dark: '#041332',
          light: '#123B78',
        },
        accent: {
          DEFAULT: '#FFD329',
          hover: '#F1BE00',
        },
        background: '#F7F8FC',
        surface: '#FFFFFF',
        ink: {
          DEFAULT: '#111B38',
          muted: '#647089',
        },
        border: '#E3E8F1',
        success: '#18A96B',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(7, 27, 73, 0.06), 0 1px 4px -1px rgba(7, 27, 73, 0.04)',
        'card-hover': '0 14px 32px -4px rgba(7, 27, 73, 0.12), 0 4px 10px -2px rgba(7, 27, 73, 0.06)',
        header: '0 2px 12px rgba(7, 27, 73, 0.06)',
      },
    },
  },
  plugins: [],
};

export default config;
