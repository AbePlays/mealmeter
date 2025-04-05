import { Card, Heading, HStack, Text, VStack } from '@chakra-ui/react';
import type { foodLogsTable, mealsTable } from '~/db/schema';

import { toTitleCase } from '~/utils/to-title-case';

type MealCardProps = {
	meal: typeof mealsTable.$inferSelect;
	log: typeof foodLogsTable.$inferSelect;
};

function MealCard(props: MealCardProps) {
	const { log, meal } = props;

	return (
		<Card.Root size="sm" w="full">
			<Card.Header>
				<Heading size="lg">{toTitleCase(log.mealType)}</Heading>
			</Card.Header>
			<Card.Body>
				<Text fontWeight="medium" fontSize="lg">
					{meal.name} x {log.servings}
				</Text>

				<VStack mt="2">
					<HStack justify="space-between" w="full">
						<Text>Total Calories:</Text>
						<Text>{meal.calories * log.servings}</Text>
					</HStack>

					<HStack justify="space-between" w="full">
						<Text>Total Carbohydrates:</Text>
						<Text>{meal.carbohydrates * log.servings}</Text>
					</HStack>

					<HStack justify="space-between" w="full">
						<Text>Total Protein:</Text>
						<Text>{meal.protein * log.servings}</Text>
					</HStack>
				</VStack>
			</Card.Body>
		</Card.Root>
	);
}

export { MealCard };
export type { MealCardProps };
