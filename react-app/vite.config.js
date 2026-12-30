// Reading guide: this file configures the project's development or build tools.
// The exported options are read by the tool; they are not a page shown to the user.
import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    VitePWA({
      includeAssets: [
        'Image  (3).png',
        'Image  (4).png',
        'Image  (5).png',
        'mask-icon.svg'
      ],
      manifest: {
        name: 'StudyPulse',
        short_name: 'StudyPulse',
        description: 'StudyPulse is a student productivity app with motivational messages, a to-do list, personal journal, and focus timer.',
        theme_color: '#0f172a',
        icons: [
          {
            src: 'Image  (1).png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'Image  (2).png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  base: '/Coursework_app/',
})