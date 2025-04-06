import { Card, For, Heading, HStack, Text, VStack } from '@chakra-ui/react';
import type { mealsTable } from '~/db/schema';

import { toTitleCase } from '~/utils/to-title-case';
import type { FoodLog } from './types';

type MealCardProps = {
	item: FoodLog[number];
	meals: (typeof mealsTable.$inferSelect)[];
};

function MealCard(props: MealCardProps) {
	const { item, meals } = props;

	return (
		<Card.Root size="sm" w="full" shadow="xs">
			<Card.Header>
				<Heading size="lg">{toTitleCase(item.type)}</Heading>
			</Card.Header>
			<Card.Body>
				<For each={item.logs}>
					{(food) => {
						const meal = meals.find((meal) => meal.id === food.mealId);
						if (!meal)
							throw new Error(`Meal not found for food log ${food.id}`);

						return (
							<Text fontWeight="medium" fontSize="lg" key={food.id}>
								{meal.name} &times; {food.servings}
							</Text>
						);
					}}
				</For>

				<VStack mt="2">
					<HStack justify="space-between" w="full">
						<Text>Total Calories:</Text>
						<Text>
							{item.logs.reduce((acc, log) => {
								const meal = meals.find((meal) => meal.id === log.mealId);
								if (!meal)
									throw new Error(`Meal not found for food log ${log.id}`);

								return acc + meal.calories * log.servings;
							}, 0)}{' '}
							kcal
						</Text>
					</HStack>

					<HStack justify="space-between" w="full">
						<Text>Total Carbs:</Text>
						<Text>
							{item.logs.reduce((acc, log) => {
								const meal = meals.find((meal) => meal.id === log.mealId);
								if (!meal)
									throw new Error(`Meal not found for food log ${log.id}`);

								return acc + meal.carbohydrates * log.servings;
							}, 0)}{' '}
							g
						</Text>
					</HStack>

					<HStack justify="space-between" w="full">
						<Text>Total Protein:</Text>
						<Text>
							{item.logs.reduce((acc, log) => {
								const meal = meals.find((meal) => meal.id === log.mealId);
								if (!meal)
									throw new Error(`Meal not found for food log ${log.id}`);

								return acc + meal.protein * log.servings;
							}, 0)}{' '}
							g
						</Text>
					</HStack>

					<HStack justify="space-between" w="full">
						<Text>Total Fat:</Text>
						<Text>
							{item.logs.reduce((acc, log) => {
								const meal = meals.find((meal) => meal.id === log.mealId);
								if (!meal)
									throw new Error(`Meal not found for food log ${log.id}`);

								return acc + meal.fat * log.servings;
							}, 0)}{' '}
							g
						</Text>
					</HStack>
				</VStack>
			</Card.Body>
		</Card.Root>
	);
}

export { MealCard };
export type { MealCardProps };
