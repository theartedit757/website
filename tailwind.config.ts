import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gallery: {
          porcelain: '#FAF9F6', // Primary Background
          ivory: '#F0EAE1',     // Sections & Cards
          taupe: '#D8D0C6',     // Subtle Accents
          charcoal: '#242321',  // Typography & Footer
          ochre: '#C19B58',     // Founder quote / gold accent
          gold: '#B88B4A',
          walnut: '#604028',
          'walnut-hover': '#4E331F',
          espresso: '#242321',
          cream: '#FAF6F0',
          border: 'rgba(36, 35, 33, 0.12)',
          'border-dark': 'rgba(240, 234, 225, 0.15)',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Playfair Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        script: ['var(--font-script)', 'Italianno', 'Playfair Display', 'cursive', 'serif'],
      },
      letterSpacing: {
        'widest-luxury': '0.2em',
        'super-wide': '0.28em',
      },
    },
  },
  plugins: [],
};
export default config;
