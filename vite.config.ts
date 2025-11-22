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
				background_color: '#ffffff',
				description: 'A meal tracking app',
				display_override: ['standalone'],
				display: 'standalone',
				icons: [
					{ src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
					{ src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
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
				name: 'MealMeter',
				orientation: 'portrait',
				screenshots: [
					{ sizes: '1290x2796', src: 'screenshot.png', type: 'image/png' },
				],
				short_name: 'MealMeter',
				theme_color: '#ffffff',
			},
			registerType: 'autoUpdate',
			workbox: {
				globPatterns: ['**/*.{js,css,html,ico,png}'],
			},
		}),
	],
});
