/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: 'class',
  theme: {
    container: { center: true, padding: '1rem' },
    extend: {
      // RGB with <alpha-value> supports Tailwind opacity classes like text-white/90,
      // bg-background/95 and border-primary/20 (raw CSS hex variables did not).
      colors: {
        background: 'rgb(244 236 225 / <alpha-value>)',
        foreground: 'rgb(54 56 76 / <alpha-value>)',
        primary: {
          DEFAULT: 'rgb(54 56 76 / <alpha-value>)',
          foreground: 'rgb(244 236 225 / <alpha-value>)',
        },
        secondary: {
          DEFAULT: 'rgb(233 220 205 / <alpha-value>)',
          foreground: 'rgb(54 56 76 / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(190 139 96 / <alpha-value>)',
          foreground: 'rgb(43 31 26 / <alpha-value>)',
        },
        muted: {
          DEFAULT: 'rgb(233 220 205 / <alpha-value>)',
          foreground: 'rgb(92 94 112 / <alpha-value>)',
        },
        card: {
          DEFAULT: 'rgb(251 247 241 / <alpha-value>)',
          foreground: 'rgb(54 56 76 / <alpha-value>)',
        },
        sage: {
          DEFAULT: 'rgb(132 153 116 / <alpha-value>)',
          foreground: 'rgb(30 42 24 / <alpha-value>)',
        },
        deep: {
          DEFAULT: 'rgb(54 56 76 / <alpha-value>)',
          foreground: 'rgb(244 236 225 / <alpha-value>)',
        },
        burgundy: 'rgb(97 58 67 / <alpha-value>)',
        success: {
          DEFAULT: 'rgb(132 153 116 / <alpha-value>)',
          foreground: 'rgb(30 42 24 / <alpha-value>)',
        },
        warning: {
          DEFAULT: 'rgb(190 139 96 / <alpha-value>)',
          foreground: 'rgb(43 31 26 / <alpha-value>)',
        },
        destructive: {
          DEFAULT: 'rgb(138 47 58 / <alpha-value>)',
          foreground: 'rgb(251 247 241 / <alpha-value>)',
        },
        border: 'rgb(216 200 180 / <alpha-value>)',
        input: 'rgb(216 200 180 / <alpha-value>)',
        ring: 'rgb(190 139 96 / <alpha-value>)',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['var(--font-plus-jakarta-sans)', 'sans-serif'],
        display: ['var(--font-fraunces)', 'serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
