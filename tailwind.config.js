/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#14171A',
        surface: '#1C2024',
        surface2: '#23282D',
        paper: '#F3EFE6',
        paperDim: '#E7E0D2',
        rust: '#D9622B',
        rustDeep: '#B84F20',
        rustLight: '#F08A52',
        steel: '#6B7785',
        steelLight: '#9AA6B2',
        chrome: '#C9D2D8',
        line: 'rgba(243,239,230,0.14)',
        lineDark: 'rgba(20,23,26,0.12)',
      },
      fontFamily: {
        display: ['"Big Shoulders Display"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.28em',
      },
      backgroundImage: {
        grain: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        drawline: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        drawline: 'drawline 1.4s cubic-bezier(0.65,0,0.35,1) forwards',
      },
    },
  },
  plugins: [],
}
