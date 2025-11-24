import { eq } from 'drizzle-orm';

import { db } from '~/db';
import { mealsTable } from '~/db/schema';
import type { Route } from './+types';

export async function actionFn({ request }: Route.ActionArgs) {
	const formData = await request.formData();

	const action = formData.get('action');

	if (action === 'delete-meal') {
		const mealId = formData.get('meal-id');

		await db.delete(mealsTable).where(eq(mealsTable.id, Number(mealId)));

		return { success: true };
	}

	if (action === 'edit-meal') {
		const mealName = formData.get('meal-name');
		const calories = formData.get('calories');
		const protein = formData.get('protein');
		const carbohydrates = formData.get('carbs');
		const fat = formData.get('fat');
		const servingSize = formData.get('serving-size');
		const mealId = formData.get('meal-id');

		const meal: typeof mealsTable.$inferInsert = {
			calories: Number(calories),
			protein: Number(protein),
			carbohydrates: Number(carbohydrates),
			fat: Number(fat),
			name: String(mealName),
			servingSize: Number(servingSize),
		};

		await db
			.update(mealsTable)
			.set(meal)
			.where(eq(mealsTable.id, Number(mealId)));

		return { success: true };
	}

	throw new Error('Invalid action');
}
