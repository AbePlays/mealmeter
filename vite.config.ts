import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
	plugins: [
		reactRouter(),
		tsconfigPaths(),
		VitePWA({
			devOptions: { enabled: true },
			manifest: {
				name: 'MealMeter',
				short_name: 'MealMeter',
				description: 'A meal tracking app',
				display: 'standalone',
				theme_color: '#ffffff',
				background_color: '#ffffff',
				orientation: 'portrait',
				icons: [
					{
						src: 'pwa-64x64.png',
						sizes: '64x64',
						type: 'image/png',
					},
					{
						src: 'pwa-192x192.png',
						sizes: '192x192',
						type: 'image/png',
					},
					{
						src: 'pwa-512x512.png',
						sizes: '512x512',
						type: 'image/png',
						purpose: 'any',
					},
					{
						src: 'maskable-icon-512x512.png',
						sizes: '512x512',
						type: 'image/png',
						purpose: 'maskable',
					},
				],
			},
			registerType: 'autoUpdate',
		}),
	],
});
