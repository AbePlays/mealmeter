import { db } from '~/db';
import { mealsTable } from '~/db/schema';

export async function loaderFn() {
	const result = await db.select().from(mealsTable);

	return result.sort((a, b) => a.name.localeCompare(b.name));
}
