import { parse } from 'date-fns';
import { eq } from 'drizzle-orm';

import { db } from '~/db';
import { workoutLogsTable } from '~/db/schema';
import type { Route } from './+types';

export async function actionFn({ request }: Route.ActionArgs) {
	const formData = await request.formData();
	const date = formData.get('date') as string;

	const formattedDate = parse(date, 'dd-MM-yyyy', new Date());

	const data = await db
		.select()
		.from(workoutLogsTable)
		.where(eq(workoutLogsTable.date, formattedDate));

	if (data.length) {
		const result = await db
			.update(workoutLogsTable)
			.set({ completed: !data[0].completed })
			.where(eq(workoutLogsTable.date, formattedDate));

		return result;
	}

	const result = await db
		.insert(workoutLogsTable)
		.values({ date: formattedDate, completed: true });

	return result;
}
