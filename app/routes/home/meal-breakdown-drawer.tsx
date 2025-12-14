import {
	Box,
	CloseButton,
	Drawer,
	type DrawerRootProps,
	For,
	Heading,
	HStack,
	Portal,
	Text,
	VStack,
} from '@chakra-ui/react';

import type { foodLogsTable, mealsTable } from '~/db/schema';

type MealBreakdownDrawerProps = {
	meals: (typeof mealsTable.$inferSelect)[];
	selectedMeals: (typeof foodLogsTable.$inferSelect)[];
} & Omit<DrawerRootProps, 'children'>;

function MealBreakdownDrawer(props: MealBreakdownDrawerProps) {
	const { meals, selectedMeals, ...rest } = props;
	return (
		<Portal>
			<Drawer.Root {...rest}>
				<Drawer.Backdrop />
				<Drawer.Positioner>
					<Drawer.Content>
						<Drawer.Header>
							<Drawer.Title>Meal Breakdown</Drawer.Title>
						</Drawer.Header>
						<Drawer.Body spaceY="5">
							<For each={selectedMeals}>
								{(selectedMeal) => {
									const meal = meals.find(
										(meal) => meal.id === selectedMeal.mealId,
									);
									if (!meal)
										throw new Error(
											`Meal not found for food log ${selectedMeal.id}`,
										);

									return (
										<Box key={selectedMeal.id}>
											<Heading as="h3" size="sm">
												{meal.name}
											</Heading>

											<VStack color="fg.muted" mt="2">
												<HStack justify="space-between" w="full">
													<Text>Total Calories:</Text>
													<Text>
														{meal.calories * selectedMeal.servings} kcal
													</Text>
												</HStack>

												<HStack justify="space-between" w="full">
													<Text>Total Carbs:</Text>
													<Text>
														{meal.carbohydrates * selectedMeal.servings}g
													</Text>
												</HStack>

												<HStack justify="space-between" w="full">
													<Text>Total Protein:</Text>
													<Text>{meal.protein * selectedMeal.servings}g</Text>
												</HStack>

												<HStack justify="space-between" w="full">
													<Text>Total Fat:</Text>
													<Text>{meal.fat * selectedMeal.servings}g</Text>
												</HStack>
											</VStack>
										</Box>
									);
								}}
							</For>
						</Drawer.Body>
						<Drawer.Footer />
						<Drawer.CloseTrigger asChild>
							<CloseButton size="sm" />
						</Drawer.CloseTrigger>
					</Drawer.Content>
				</Drawer.Positioner>
			</Drawer.Root>
		</Portal>
	);
}

export { MealBreakdownDrawer };
