import { sveltekit } from '@sveltejs/kit/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
	plugins: [tailwindcss(), sveltekit()],
	build: {
		// Three.js is a lazily imported scene chunk (~700 kB), never in the
		// initial route payload. The default 500 kB warning is noise here.
		chunkSizeWarningLimit: 800,
	},
})
