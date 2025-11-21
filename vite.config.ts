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
			},
			registerType: 'autoUpdate',
		}),
	],
});
