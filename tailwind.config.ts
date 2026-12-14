import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        universe: {
          bg: '#070913',
          surface: '#0F1424',
          elevated: '#161D34',
          lightBg: '#F6F8FC',
          lightSurface: '#FFFFFF',
          violet: '#7C5CFF',
          violetGlow: '#947DFF',
          cyan: '#22D3EE',
          cyanGlow: '#5DE6FF',
          amber: '#FFB020',
          amberGlow: '#FFBA4B',
          emerald: '#10B981',
        },
      },
      borderRadius: {
        card: '24px',
        inner: '16px',
      },
      boxShadow: {
        glass: '0 20px 50px -15px rgba(2, 4, 15, 0.72), inset 0 1px 0 0 rgba(255, 255, 255, 0.08)',
        'glass-light': '0 18px 42px -18px rgba(15, 23, 42, 0.14), inset 0 1px 0 0 rgba(255, 255, 255, 0.9)',
        amber: '0 10px 30px -8px rgba(255, 176, 32, 0.45)',
      },
    },
  },
  plugins: [],
};

export default config;
