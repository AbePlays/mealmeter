import { ilike } from 'drizzle-orm';

import { db } from '~/db';
import { mealsTable } from '~/db/schema';
import type { Route } from './+types';

export async function loaderFn({ request }: Route.LoaderArgs) {
	const url = new URL(request.url);
	const query = (url.searchParams.get('search') || '').trim();

	const pattern = `%${query}%`;

	const result = await db
		.select()
		.from(mealsTable)
		.where(ilike(mealsTable.name, pattern));

	return result.sort((a, b) => a.name.localeCompare(b.name));
}
