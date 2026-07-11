/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // "4am" palette: the deep blue-black of a late night, an electric violet
      // nightclub accent, and a faint warm glow used sparingly for atmosphere.
      colors: {
        ink: '#060910', // page background — near-black navy, not pure black
        panel: '#0c121d', // raised surfaces / cards
        raise: '#111a28', // hover / elevated surfaces
        line: '#1c2635', // hairline borders
        mist: '#8a97ab', // muted / secondary text
        fog: '#5c6a80', // dim text, captions
        paper: '#d8e0ec', // primary text
        signal: {
          DEFAULT: '#b45cff', // electric violet primary accent (UV / blacklight)
          soft: '#d8a8ff',
          dim: '#6a2fb0',
        },
        dawn: '#ff8a5b', // warm glow accent — used with restraint
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'caret-blink': {
          '0%, 45%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'caret': 'caret-blink 1.1s steps(1) infinite',
      },
    },
  },
  plugins: [],
}
