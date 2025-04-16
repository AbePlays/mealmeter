import type { foodLogsTable, mealsTable } from '~/db/schema';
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
			const existingLogIndex = exisitingMealType.logs.findIndex(
				(item) => item.mealId === curr.mealId,
			);

			if (existingLogIndex !== -1) {
				const existingLog = exisitingMealType.logs[existingLogIndex];
				const updatedLog = {
					...existingLog,
					servings: +existingLog.servings + +curr.servings,
				};
				exisitingMealType.logs[existingLogIndex] = updatedLog;
			} else {
				exisitingMealType.logs.push(curr);
			}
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

export function prepareChartdata(
	foodLogs: (typeof foodLogsTable.$inferSelect)[],
	meals: (typeof mealsTable.$inferSelect)[],
) {
	const result = [
		{ name: 'Carbs', value: 0, color: 'gray.600' },
		{ name: 'Protein', value: 0, color: 'gray.500' },
		{ name: 'Fat', value: 0, color: 'gray.400' },
	];

	for (const food of foodLogs) {
		const meal = meals.find((meal) => meal.id === food.mealId);
		if (!meal) throw new Error(`Meal not found for food log ${food.id}`);

		const { carbohydrates, protein, fat } = meal;
		result[0].value += carbohydrates * food.servings;
		result[1].value += protein * food.servings;
		result[2].value += fat * food.servings;
	}

	return result;
}
