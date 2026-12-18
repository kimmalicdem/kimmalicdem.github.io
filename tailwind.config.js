/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Report-paper palette: neutral paper, ink text, one data accent.
        paper: {
          DEFAULT: '#F4F3EF',
          deep: '#E9E7E1', // exhibit mats, subtle fills
        },
        ink: {
          DEFAULT: '#15171A',
          soft: '#50555C', // secondary text, 6.8:1 on paper
          muted: '#686D74', // captions and metadata, 4.5:1 on paper
        },
        rule: '#D9D6CD',
        accent: {
          DEFAULT: '#0B7FA8', // data marks, active states, focus
          ink: '#075E7E', // accent as text (links), 6.5:1 on paper
          track: '#D3E7EF', // unfilled track for meters
          light: '#6CC3E3', // focus and accents on the dark band
        },
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'Cambria', 'serif'],
        sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      maxWidth: {
        page: '76rem',
      },
    },
  },
  plugins: [],
}
