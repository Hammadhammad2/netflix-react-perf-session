import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { analyzer } from 'vite-bundle-analyzer';

export default defineConfig({
	plugins: [
		analyzer(),
		react({
			fastRefresh: false,
		}),
	],

	server: {
		fs: { strict: false },
	},

	build: {
		minify: false,
		cssCodeSplit: false,
		assetsInlineLimit: 0,
		chunkSizeWarningLimit: 3000,
	},
});
