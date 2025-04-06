import type { foodLogsTable } from '~/db/schema';
import type { FoodLog, MealType } from './types';

export function processFoodLogs(
	foodLogs: (typeof foodLogsTable.$inferSelect)[],
): FoodLog {
	const orderedFoodLogs = foodLogs.sort((a, b) => {
		const order = ['snack', 'breakfast', 'lunch', 'dinner'];
		return order.indexOf(a.mealType) - order.indexOf(b.mealType);
	});

	const mergedFoodLog = orderedFoodLogs.reduce((acc, curr) => {
		const { mealType } = curr;
		const exisitingMealType = acc.find((item) => item.type === mealType);

		if (exisitingMealType) {
			exisitingMealType.logs.push(curr);
		} else {
			acc.push({
				type: mealType as MealType,
				logs: [curr],
			});
		}

		return acc;
	}, [] as FoodLog);

	return mergedFoodLog;
}
