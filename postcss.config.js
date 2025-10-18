// PostCSS configuration to enable Tailwind CSS v4 and Autoprefixer with Vite
import tailwind from '@tailwindcss/postcss'

export default {
  plugins: [
    tailwind(),
    /* other plugins */
  ],
}
