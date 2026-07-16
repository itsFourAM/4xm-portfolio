/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // "4am" palette: the deep blue-black of a late night, an electric-violet
      // (UV / blacklight) accent, and a faint warm glow used sparingly.
      colors: {
        ink: '#060910',    // page background — near-black navy, not pure black
        panel: '#0c121d',  // raised surfaces / cards
        raise: '#111a28',  // hover / elevated surfaces
        line: '#1c2635',   // hairline borders
        mist: '#8a97ab',   // muted / secondary text
        fog: '#5c6a80',    // dim text, captions
        paper: '#d8e0ec',  // primary text
        signal: {
          DEFAULT: '#b45cff', // electric-violet primary accent
          soft: '#d8a8ff',
          dim: '#6a2fb0',
        },
        dawn: '#ff8a5b', // warm glow accent — used with restraint
      },
      fontFamily: {
        disp: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        site: '72rem',
      },
    },
  },
  plugins: [],
}
