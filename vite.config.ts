import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
	plugins: [
		reactRouter(),
		tsconfigPaths(),
		VitePWA({
			registerType: 'autoUpdate',
		}),
	],
});
