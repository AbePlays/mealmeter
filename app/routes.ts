import { type RouteConfig, route } from '@react-router/dev/routes';

export default [
	route('/', 'routes/home/index.tsx'),
	route('/insights', 'routes/insights/index.tsx'),
	route('/meals', 'routes/meals/index.tsx'),
	route('/activity', 'routes/activity/index.tsx'),
] satisfies RouteConfig;
