/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        offwhite: '#F8F5F0',
        forest: '#1C2B1E',
        stone: '#A89070',
        glacial: '#B8D4E3',
        gold: '#C9A84C',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      typography: (theme) => ({
        editorial: {
          css: {
            color: theme('colors.forest'),
            fontFamily: theme('fontFamily.serif').join(', '),
            lineHeight: '1.7',
            h1: { fontFamily: theme('fontFamily.serif').join(', '), color: theme('colors.forest') },
            h2: { fontFamily: theme('fontFamily.serif').join(', '), color: theme('colors.forest') },
            h3: { fontFamily: theme('fontFamily.serif').join(', '), color: theme('colors.forest') },
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
