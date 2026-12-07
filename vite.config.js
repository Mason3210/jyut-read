import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/jyut-read/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        // 9900 個音檔唔預 cache，用 runtime cache：聽過先存本機，之後離線都播得
        globPatterns: ['**/*.{js,css,html,svg,png,webmanifest,json}'],
        runtimeCaching: [
          {
            urlPattern: /\/audio\/\d{5}\.mp3$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'jyut-audio-v1',
              expiration: {
                maxEntries: 3000,
                maxAgeSeconds: 60 * 60 * 24 * 365
              },
              cacheableResponse: { statuses: [0, 200] }
            }
          }
        ]
      },
      manifest: {
        name: '粵讀 — JyutRead',
        short_name: '粵讀',
        description: '學習5000常用漢字嘅粵語發音',
        theme_color: '#1a1a2e',
        background_color: '#1a1a2e',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '.',
        scope: '.',
        lang: 'yue',
        icons: [
          { src: './icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }
        ]
      }
    })
  ]
})
