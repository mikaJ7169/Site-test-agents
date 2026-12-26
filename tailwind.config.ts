import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './data/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#0C0D0C',
        surface: '#151714',
        elevated: '#1D201C',
        hover: '#262A24',
        paper: '#F2EFE6',
        muted: '#B9BBB2',
        accent: '#FFD21F',
        line: '#666B62',
        subtle: '#343832',
        grid: '#242720',
        success: '#8FD6A4',
        error: '#FF9B8F'
      },
      fontFamily: {
        sans: ['Arial', 'Helvetica', 'sans-serif'],
        display: ['Verdana', 'Arial', 'sans-serif'],
        mono: ['"Courier New"', 'ui-monospace', 'monospace']
      },
      maxWidth: { site: '1440px' },
      transitionTimingFunction: { industrial: 'cubic-bezier(.2,.75,.25,1)' }
    }
  },
  plugins: []
};

export default config;
