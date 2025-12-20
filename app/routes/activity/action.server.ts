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
		let newActivity: (typeof workoutLogsTable.$inferSelect)['activityType'] =
			'none';

		switch (data[0].activityType) {
			case 'workout':
				newActivity = 'football';
				break;
			case 'football':
				newActivity = 'both';
				break;
			case 'both':
				newActivity = 'none';
				break;
			case 'none':
				newActivity = 'workout';
				break;
		}

		const result = await db
			.update(workoutLogsTable)
			.set({ activityType: newActivity })
			.where(eq(workoutLogsTable.date, formattedDate));

		return result;
	}

	const result = await db
		.insert(workoutLogsTable)
		.values({ date: formattedDate, activityType: 'workout' });

	return result;
}
