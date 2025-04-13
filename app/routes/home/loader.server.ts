import { and, gte, lt } from 'drizzle-orm';

import { db } from '~/db';
import { foodLogsTable, mealsTable } from '~/db/schema';
import type { Route } from './+types';

export async function loaderFn({ request }: Route.LoaderArgs) {
	const url = new URL(request.url);
	const dateParam = url.searchParams.get('date');

	const selectedDate = dateParam ? new Date(+dateParam) : new Date();

	const startOfDay = new Date(
		selectedDate.getFullYear(),
		selectedDate.getMonth(),
		selectedDate.getDate(),
	);

	const endOfDay = new Date(
		selectedDate.getFullYear(),
		selectedDate.getMonth(),
		selectedDate.getDate() + 1,
	);

	const [meals, foodLogs] = await Promise.all([
		db.select().from(mealsTable),
		db
			.select()
			.from(foodLogsTable)
			.where(
				and(
					gte(foodLogsTable.createdAt, startOfDay),
					lt(foodLogsTable.createdAt, endOfDay),
				),
			),
	]);

	return { meals, foodLogs };
}
