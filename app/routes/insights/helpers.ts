import { format } from 'date-fns';
import type { foodLogsTable, mealsTable } from '~/db/schema';

export function groupByDate(
	foodLogs: (typeof foodLogsTable.$inferSelect)[],
	meals: (typeof mealsTable.$inferSelect)[],
) {
	const result: {
		date: string;
		carbs: number;
		protein: number;
		calories: number;
	}[] = [];

	for (let i = 0; i < 7; i++) {
		result.push({
			date: format(
				new Date(Date.now() - i * 24 * 60 * 60 * 1000),
				'dd-MM-yyyy',
			),
			carbs: 0,
			protein: 0,
			calories: 0,
		});
	}

	for (const food of foodLogs) {
		const meal = meals.find((meal) => meal.id === food.mealId);
		if (!meal) throw new Error(`Meal not found for food log ${food.id}`);

		const { carbohydrates, protein, calories } = meal;

		const index = result.findIndex(
			(item) => item.date === format(food.createdAt, 'dd-MM-yyyy'),
		);
		if (index !== -1) {
			result[index].carbs += carbohydrates * food.servings;
			result[index].protein += protein * food.servings;
			result[index].calories += calories * food.servings;
		}
	}

	return result.reverse();
}
