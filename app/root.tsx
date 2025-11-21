import { Container } from '@chakra-ui/react';
import {
	isRouteErrorResponse,
	Links,
	type LinksFunction,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
} from 'react-router';
import { Provider } from '~/components/ui/provider';
import type { Route } from './+types/root';
import { Toaster } from './components/ui/toaster';

export const links: LinksFunction = () => [
	{ rel: 'manifest', href: '/manifest.webmanifest' },
	{
		rel: 'icon',
		href: '/favicon.ico',
		sizes: '48x48',
	},
	{
		rel: 'icon',
		href: '/favicon.svg',
		sizes: 'any',
		type: 'image/svg+xml',
	},
	{
		rel: 'apple-touch-icon',
		href: '/apple-touch-icon-180x180.png',
	},
];

export function Layout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<Meta />
				<Links />
			</head>
			<body>
				<Provider>
					<Toaster />
					<Container maxW="xl" p="0">
						{children}
					</Container>
				</Provider>
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

export default function App() {
	return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	let message = 'Oops!';
	let details = 'An unexpected error occurred.';
	let stack: string | undefined;

	if (isRouteErrorResponse(error)) {
		message = error.status === 404 ? '404' : 'Error';
		details =
			error.status === 404
				? 'The requested page could not be found.'
				: error.statusText || details;
	} else if (import.meta.env.DEV && error && error instanceof Error) {
		details = error.message;
		stack = error.stack;
	}

	return (
		<main className="pt-16 p-4 container mx-auto">
			<h1>{message}</h1>
			<p>{details}</p>
			{stack && (
				<pre className="w-full p-4 overflow-x-auto">
					<code>{stack}</code>
				</pre>
			)}
		</main>
	);
}
