import {
	Alert,
	Box,
	Button,
	CloseButton,
	Drawer,
	type DrawerRootProps,
	Flex,
	For,
	Heading,
	HStack,
	IconButton,
	Input,
	Portal,
	Text,
	VStack,
} from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { LuTrash } from 'react-icons/lu';
import { Form, useActionData } from 'react-router';

import type { foodLogsTable, mealsTable } from '~/db/schema';
import type { action } from '.';

type MealBreakdownDrawerProps = {
	meals: (typeof mealsTable.$inferSelect)[];
	selectedMeals: (typeof foodLogsTable.$inferSelect)[];
} & Omit<DrawerRootProps, 'children'>;

function MealBreakdownDrawer(props: MealBreakdownDrawerProps) {
	const { meals, selectedMeals, ...rest } = props;
	const actionData = useActionData<typeof action>();
	const [deleteModalData, setDeleteModalData] = useState<{
		isOpen: boolean;
		mealId: number | null;
	}>({ isOpen: false, mealId: null });

	useEffect(() => {
		if (actionData?.success) {
			setDeleteModalData({ isOpen: false, mealId: null });
		}
	}, [actionData]);

	return (
		<>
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
												<Flex justifyContent="space-between">
													<Heading as="h3" size="sm">
														{meal.name}
													</Heading>

													<IconButton
														aria-label="Delete meal"
														onClick={() => {
															setDeleteModalData({
																isOpen: true,
																mealId: selectedMeal.id,
															});
														}}
														size="2xs"
														variant="ghost"
													>
														<LuTrash />
													</IconButton>
												</Flex>

												<VStack color="fg.muted" mt="3">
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

			<Portal>
				<Drawer.Root
					open={deleteModalData.isOpen}
					onOpenChange={(e) =>
						setDeleteModalData({ isOpen: e.open, mealId: null })
					}
					placement="bottom"
				>
					<Drawer.Backdrop zIndex="modal" />
					<Drawer.Positioner>
						<Drawer.Content>
							<Drawer.Header>
								<Drawer.Title>Delete Meal Log</Drawer.Title>
							</Drawer.Header>
							<Drawer.Body>
								<Form id="meal-form" method="post">
									<Input
										type="hidden"
										name="meal-id"
										value={deleteModalData.mealId!}
									/>
								</Form>

								<Text color="fg.muted">
									Are you sure you want to delete this meal log? This will
									permanently delete your meal log and remove it from the
									database.
								</Text>

								<Alert.Root mt="5" size="sm" status="error" variant="surface">
									<Alert.Indicator />
									<Alert.Content>
										<Alert.Description>This is irreversable.</Alert.Description>
									</Alert.Content>
								</Alert.Root>
							</Drawer.Body>
							<Drawer.Footer>
								<Button
									form="meal-form"
									name="action"
									type="submit"
									value="delete-meal"
								>
									Delete
								</Button>
							</Drawer.Footer>
							<Drawer.CloseTrigger asChild>
								<CloseButton size="sm" />
							</Drawer.CloseTrigger>
						</Drawer.Content>
					</Drawer.Positioner>
				</Drawer.Root>
			</Portal>
		</>
	);
}

export { MealBreakdownDrawer };
