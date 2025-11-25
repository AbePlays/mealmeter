import { endOfDay, parse, startOfDay } from 'date-fns';
import { and, gte, lt } from 'drizzle-orm';

import { db } from '~/db';
import { foodLogsTable, mealsTable } from '~/db/schema';
import type { Route } from './+types';

export async function loaderFn({ request }: Route.LoaderArgs) {
	const url = new URL(request.url);
	const dateParam = url.searchParams.get('date');

	const selectedDate = dateParam
		? parse(dateParam, 'dd-MM-yyyy', new Date())
		: new Date();

	const adjustedDate = new Date(
		selectedDate.getTime() + 5 * 60 * 60 * 1000 + 30 * 60 * 1000,
	);

	const sevenDaysAgo = new Date(
		adjustedDate.getTime() - 7 * 24 * 60 * 60 * 1000,
	);

	const [meals, foodLogs] = await Promise.all([
		db.select().from(mealsTable),
		db
			.select()
			.from(foodLogsTable)
			.where(
				and(
					gte(foodLogsTable.createdAt, startOfDay(sevenDaysAgo)),
					lt(foodLogsTable.createdAt, endOfDay(adjustedDate)),
				),
			),
	]);

	return { meals, foodLogs };
}
