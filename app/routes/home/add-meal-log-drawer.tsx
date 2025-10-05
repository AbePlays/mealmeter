import {
	Button,
	CloseButton,
	createListCollection,
	Drawer,
	type DrawerRootProps,
	Field,
	For,
	HStack,
	Input,
	RadioGroup,
	Select,
} from '@chakra-ui/react';
import { format } from 'date-fns';
import { useState } from 'react';
import { Form } from 'react-router';

import type { mealsTable } from '~/db/schema';
import { MealTypes } from './constants';

type AddMealLogDrawerProps = {
	date: Date;
	dbMeals: (typeof mealsTable.$inferSelect)[];
} & Omit<DrawerRootProps, 'children'>;

function AddMealLogDrawer(props: AddMealLogDrawerProps) {
	const { date, dbMeals, ...rest } = props;

	const [value, setValue] = useState<string[]>([]);

	const meals = createListCollection({
		items: dbMeals
			.sort((a, b) => a.name.localeCompare(b.name))
			.map((item) => ({
				label: item.name,
				value: item.id.toString(),
			})),
	});

	const selectedMeal = dbMeals.find((meal) => meal.id === +value[0]);

	return (
		<Drawer.Root {...rest}>
			<Drawer.Backdrop />
			<Drawer.Positioner>
				<Drawer.Content>
					<Drawer.Header>
						<Drawer.Title>What did you eat?</Drawer.Title>
					</Drawer.Header>
					<Drawer.Body>
						{/** biome-ignore lint/correctness/useUniqueElementIds: it is fine to use hard-coded id here */}
						<Form id="meal-log-form" method="post">
							<Field.Root>
								<Field.Label>Meal Type</Field.Label>
								<RadioGroup.Root defaultValue="breakfast" name="meal-type">
									<HStack gap="6">
										<For each={MealTypes}>
											{(item) => (
												<RadioGroup.Item key={item.value} value={item.value}>
													<RadioGroup.ItemHiddenInput />
													<RadioGroup.ItemIndicator />
													<RadioGroup.ItemText>
														{item.label}
													</RadioGroup.ItemText>
												</RadioGroup.Item>
											)}
										</For>
									</HStack>
								</RadioGroup.Root>
							</Field.Root>
							<Select.Root
								collection={meals}
								mt="5"
								name="meal-id"
								onValueChange={(e) => setValue(e.value)}
								value={value}
							>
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
							<Field.Root mt="5">
								<HStack>
									<Field.Label>Servings</Field.Label>
									{selectedMeal ? (
										<Field.HelperText>
											({selectedMeal.servingSize} units per serving)
										</Field.HelperText>
									) : null}
								</HStack>
								<Input
									name="servings"
									placeholder="e.g. 2"
									step="0.25"
									type="number"
								/>
							</Field.Root>
							<Field.Root hidden readOnly>
								<Input name="date" value={format(date, 'dd-MM-yyyy')} />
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
		</Drawer.Root>
	);
}

export { AddMealLogDrawer };
export type { AddMealLogDrawerProps };
