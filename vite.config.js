const { defineConfig } = require("vite")
const { svelte } = require("@sveltejs/vite-plugin-svelte")
const electron = require("vite-plugin-electron/simple").default

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    electron({
      main: {
        entry: 'electron/main.js'
      },
      preload: {
        input: 'electron/preload.js'
      }
    }),
    svelte()
  ],
})
