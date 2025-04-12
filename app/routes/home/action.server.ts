import { db } from '~/db';
import { foodLogsTable, mealsTable } from '~/db/schema';
import type { Route } from './+types';

export async function actionFn({ request }: Route.ActionArgs) {
	const formData = await request.formData();

	const action = formData.get('action');

	if (action === 'submit-meal-log') {
		const mealType = formData.get('meal-type');
		const mealId = formData.get('meal-id');
		const servings = formData.get('servings');
		const date = formData.get('date');

		const mealLog: typeof foodLogsTable.$inferInsert = {
			mealType: String(mealType),
			mealId: Number(mealId),
			createdAt: date ? new Date(date as string) : new Date(),
			servings: Number(servings),
		};

		await db.insert(foodLogsTable).values(mealLog);

		return { success: true };
	}

	if (action === 'submit-meal') {
		const mealName = formData.get('meal-name');
		const calories = formData.get('calories');
		const protein = formData.get('protein');
		const carbohydrates = formData.get('carbs');
		const fat = formData.get('fat');

		const meal: typeof mealsTable.$inferInsert = {
			calories: Number(calories),
			protein: Number(protein),
			carbohydrates: Number(carbohydrates),
			fat: Number(fat),
			name: String(mealName),
		};

		await db.insert(mealsTable).values(meal);

		return { success: true };
	}

	throw new Error('Invalid action');
}
