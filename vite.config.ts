import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => ({
	// Hanya untuk `npm run dev`; di Pages ditangani src/hooks.server.ts
	server: {
		proxy: {
			'/socket.io': {
				target: loadEnv(mode, process.cwd(), '').API_URL,
				changeOrigin: true,
				ws: true
			}
		}
	},
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter()
		})
	]
}));
