/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Derived directly from the authentic Ahura Dessigns logo (solid colors only — zero gradients, zero neon)
        brand: {
          red: '#C81E1E',        // Signal crimson print accent (refined from #FF0000 logo wordmark)
          'red-dark': '#9E1515', // Hover & high-contrast red
          ink: '#161618',        // Press obsidian charcoal (from logo 'Dessigns' text)
          'ink-soft': '#2A2A2E', // Dark surface variant
          amber: '#D4731A',      // Logo dot amber ochre (refined from #F08018)
          cyan: '#0A84B8',       // Logo plate cyan (refined from #00A0E0)
          green: '#4D9E24',      // Logo plate green (refined from #70D038)
        },
        paper: {
          DEFAULT: '#F7F4EF',    // Warm uncoated artboard canvas
          tint: '#EFEAE1',       // Soft spec-sheet tinted surface
          card: '#FFFFFF',       // Crisp sheet surface
          rule: '#D8D1C6',       // Architectural 1px grid divider
          'rule-dark': '#B9B0A2'
        },
        ink: {
          primary: '#161618',
          muted: '#57534E',
          subtle: '#78716C',
        },
      },
      fontFamily: {
        serif: ['"Fraunces"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        // Solid architectural offset frame shadow (no blurry SaaS drop shadows)
        plate: '6px 6px 0px 0px #161618',
        'plate-red': '6px 6px 0px 0px #C81E1E',
        'plate-sm': '3px 3px 0px 0px #161618',
        'plate-rule': '5px 5px 0px 0px #D8D1C6',
      },
    },
  },
  plugins: [],
};
