import { and, gte, lt } from 'drizzle-orm';

import { db } from '~/db';
import { foodLogsTable, mealsTable } from '~/db/schema';

export async function loaderFn() {
	const today = new Date();
	const startOfDay = new Date(
		today.getFullYear(),
		today.getMonth(),
		today.getDate(),
	);
	const endOfDay = new Date(
		today.getFullYear(),
		today.getMonth(),
		today.getDate() + 1,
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
