import {
	Box,
	Button,
	Card,
	CloseButton,
	Drawer,
	Field,
	For,
	HStack,
	Heading,
	Input,
	Portal,
	RadioGroup,
	Select,
	Spacer,
	Text,
	VStack,
	createListCollection,
} from '@chakra-ui/react';
import { and, gte, lt } from 'drizzle-orm';
import { LuBox, LuPlus } from 'react-icons/lu';
import { Form } from 'react-router';

import { db } from '~/db';
import { foodLogsTable, mealsTable } from '~/db/schema';
import { toTitleCase } from '~/utils/to-title-case';
import type { Route } from './+types/home';

export function meta() {
	return [
		{ title: 'MealMeter' },
		{ name: 'description', content: 'Welcome to MealMeter!' },
	];
}

const mealTypes = [
	{
		label: 'Breakfast',
		value: 'breakfast',
	},
	{
		label: 'Lunch',
		value: 'lunch',
	},
	{
		label: 'Dinner',
		value: 'dinner',
	},
	{
		label: 'Snack',
		value: 'snack',
	},
];

export async function action({ request }: Route.ActionArgs) {
	const formData = await request.formData();

	const action = formData.get('action');

	if (action === 'submit-meal-log') {
		const mealType = formData.get('meal-type');
		const mealId = formData.get('meal-id');
		const servings = formData.get('servings');

		const mealLog: typeof foodLogsTable.$inferInsert = {
			mealType: String(mealType),
			mealId: Number(mealId),
			createdAt: new Date(),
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

		const meal: typeof mealsTable.$inferInsert = {
			calories: Number(calories),
			protein: Number(protein),
			carbohydrates: Number(carbohydrates),
			name: String(mealName),
		};

		await db.insert(mealsTable).values(meal);

		return { success: true };
	}

	throw new Error('Invalid action');
}

export async function loader() {
	const today = new Date();
	const startOfDay = new Date(
		today.getFullYear(),
		today.getMonth(),
		today.getDate(),
	);
	const endOfDay = new Date(
		today.getFullYear(),
		today.getMonth(),
		today.getDate() + 1,
	);

	const [meals, foodLog] = await Promise.all([
		db.select().from(mealsTable),
		db
			.select()
			.from(foodLogsTable)
			.where(
				and(
					gte(foodLogsTable.createdAt, startOfDay),
					lt(foodLogsTable.createdAt, endOfDay),
				),
			),
	]);

	return { meals, foodLog };
}

export default function Home({ loaderData }: Route.ComponentProps) {
	const { meals: mealsFromDb, foodLog: foodLogFromDb } = loaderData;

	const meals = createListCollection({
		items: mealsFromDb.map((item) => ({
			id: item.id,
			label: item.name,
			value: item.id,
		})),
	});

	return (
		<Box padding="5">
			<VStack alignItems="left">
				<Heading as="h1">Welcome to MealMeter!</Heading>
				<Text>Start tracking your meals and calories today!</Text>
			</VStack>
			<HStack mt="5">
				<Drawer.Root placement="bottom">
					<Drawer.Backdrop />
					<Drawer.Trigger asChild>
						<Button variant="surface">
							<LuPlus />
							Add Meal
						</Button>
					</Drawer.Trigger>
					<Portal>
						<Drawer.Backdrop />
						<Drawer.Positioner>
							<Drawer.Content>
								<Drawer.Header>
									<Drawer.Title>Add Meal</Drawer.Title>
								</Drawer.Header>
								<Drawer.Body>
									<Form id="meal-form" method="post">
										<Field.Root>
											<Field.Label>Meal Name</Field.Label>
											<Input
												name="meal-name"
												placeholder="e.g. Grilled Chicken"
											/>
										</Field.Root>
										<Field.Root mt="4">
											<Field.Label>Calories</Field.Label>
											<Input
												name="calories"
												placeholder="e.g. 300"
												type="number"
											/>
										</Field.Root>
										<Field.Root mt="4">
											<Field.Label>Carbs</Field.Label>
											<Input name="carbs" placeholder="e.g. 50" type="number" />
										</Field.Root>
										<Field.Root mt="4">
											<Field.Label>Protein</Field.Label>
											<Input
												name="protein"
												placeholder="e.g. 50"
												type="number"
											/>
										</Field.Root>
									</Form>
								</Drawer.Body>
								<Drawer.Footer>
									<Button
										form="meal-form"
										name="action"
										type="submit"
										value="submit-meal"
									>
										Save
									</Button>
								</Drawer.Footer>
								<Drawer.CloseTrigger asChild>
									<CloseButton size="sm" />
								</Drawer.CloseTrigger>
							</Drawer.Content>
						</Drawer.Positioner>
					</Portal>
				</Drawer.Root>

				<Drawer.Root placement="bottom">
					<Drawer.Backdrop />
					<Drawer.Trigger asChild>
						<Button>
							<LuPlus />
							Add Food Log
						</Button>
					</Drawer.Trigger>
					<Portal>
						<Drawer.Backdrop />
						<Drawer.Positioner>
							<Drawer.Content>
								<Drawer.Header>
									<Drawer.Title>What did you eat?</Drawer.Title>
								</Drawer.Header>
								<Drawer.Body>
									<Form id="meal-log-form" method="post">
										<Field.Root>
											<Field.Label>Meal Type</Field.Label>
											<RadioGroup.Root
												defaultValue="breakfast"
												name="meal-type"
											>
												<HStack gap="6">
													{mealTypes.map((item) => (
														<RadioGroup.Item
															key={item.value}
															value={item.value}
														>
															<RadioGroup.ItemHiddenInput />
															<RadioGroup.ItemIndicator />
															<RadioGroup.ItemText>
																{item.label}
															</RadioGroup.ItemText>
														</RadioGroup.Item>
													))}
												</HStack>
											</RadioGroup.Root>
										</Field.Root>
										<Select.Root collection={meals} mt="4" name="meal-id">
											<Select.HiddenSelect />
											<Select.Label>Meal</Select.Label>
											<Select.Control>
												<Select.Trigger>
													<Select.ValueText placeholder="Select Meal" />
												</Select.Trigger>
												<Select.IndicatorGroup>
													<Select.Indicator />
												</Select.IndicatorGroup>
											</Select.Control>
											<Select.Positioner>
												<Select.Content>
													{meals.items.map((meal) => (
														<Select.Item item={meal} key={meal.value}>
															{meal.label}
															<Select.ItemIndicator />
														</Select.Item>
													))}
												</Select.Content>
											</Select.Positioner>
										</Select.Root>
										<Field.Root mt="4">
											<Field.Label>Servings</Field.Label>
											<Input
												name="servings"
												placeholder="e.g. 2"
												type="number"
											/>
										</Field.Root>
									</Form>
								</Drawer.Body>
								<Drawer.Footer>
									<Button
										form="meal-log-form"
										name="action"
										type="submit"
										value="submit-meal-log"
									>
										Save
									</Button>
								</Drawer.Footer>
								<Drawer.CloseTrigger asChild>
									<CloseButton size="sm" />
								</Drawer.CloseTrigger>
							</Drawer.Content>
						</Drawer.Positioner>
					</Portal>
				</Drawer.Root>
			</HStack>

			<Box mt="5">
				<Heading size="lg">Today's Meals</Heading>
				<VStack mt="5" spaceY="5">
					<For
						each={foodLogFromDb}
						fallback={
							<VStack textAlign="center" fontWeight="medium">
								<LuBox />
								No items to show
							</VStack>
						}
					>
						{(food) => {
							const meal = mealsFromDb.find((meal) => meal.id === food.mealId);
							if (!meal) throw new Error(`Meal not found for food ${food.id}`);

							return (
								<Card.Root key={food.id} size="sm" w="full">
									<Card.Header>
										<Heading size="lg">{toTitleCase(food.mealType)}</Heading>
									</Card.Header>
									<Card.Body>
										<Text fontWeight="medium" fontSize="lg">
											{meal.name} x {food.servings}
										</Text>

										<VStack mt="2">
											<HStack justify="space-between" w="full">
												<Text>Total Calories:</Text>
												<Text>{meal.calories * food.servings}</Text>
											</HStack>

											<HStack justify="space-between" w="full">
												<Text>Total Carbohydrates:</Text>
												<Text>{meal.carbohydrates * food.servings}</Text>
											</HStack>

											<HStack justify="space-between" w="full">
												<Text>Total Protein:</Text>
												<Text>{meal.protein * food.servings}</Text>
											</HStack>
										</VStack>
									</Card.Body>
								</Card.Root>
							);
						}}
					</For>
				</VStack>
				<Spacer />
			</Box>
		</Box>
	);
}
