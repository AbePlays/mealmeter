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

	selectedDate.setMinutes(
		selectedDate.getMinutes() - selectedDate.getTimezoneOffset(),
	);

	const [meals, foodLogs] = await Promise.all([
		db.select().from(mealsTable),
		db
			.select()
			.from(foodLogsTable)
			.where(
				and(
					gte(foodLogsTable.createdAt, startOfDay(selectedDate)),
					lt(foodLogsTable.createdAt, endOfDay(selectedDate)),
				),
			),
	]);

	return { meals, foodLogs };
}
