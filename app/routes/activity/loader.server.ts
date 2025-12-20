import { endOfMonth, parse, startOfMonth } from 'date-fns';
import { and, gte, lte } from 'drizzle-orm';

import { db } from '~/db';
import { workoutLogsTable } from '~/db/schema';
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
	const monthStart = startOfMonth(adjustedDate);
	const monthEnd = endOfMonth(adjustedDate);

	const result = await db
		.select()
		.from(workoutLogsTable)
		.where(
			and(
				gte(workoutLogsTable.date, monthStart),
				lte(workoutLogsTable.date, monthEnd),
			),
		);

	return { logs: result };
}
