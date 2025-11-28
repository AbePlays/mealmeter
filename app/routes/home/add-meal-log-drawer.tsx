import {
	Button,
	CloseButton,
	Combobox,
	createListCollection,
	Drawer,
	type DrawerRootProps,
	Field,
	For,
	HStack,
	Input,
	Portal,
	RadioGroup,
	useFilter,
	useListCollection,
} from '@chakra-ui/react';
import { format } from 'date-fns';
import { useState } from 'react';
import { Form } from 'react-router';

import type { mealsTable } from '~/db/schema';
import { pluralize } from '~/utils/pluralize';
import { MealTypes } from './constants';

type AddMealLogDrawerProps = {
	date: Date;
	dbMeals: (typeof mealsTable.$inferSelect)[];
} & Omit<DrawerRootProps, 'children'>;

function AddMealLogDrawer(props: AddMealLogDrawerProps) {
	const { date, dbMeals, ...rest } = props;

	const meals = createListCollection({
		items: dbMeals
			.sort((a, b) => a.name.localeCompare(b.name))
			.map((item) => ({
				label: item.name,
				value: item.id.toString(),
			})),
	});

	const { contains } = useFilter({ sensitivity: 'base' });
	const { collection, filter } = useListCollection({
		initialItems: meals.items,
		filter: contains,
	});
	const [value, setValue] = useState<string[]>([]);

	const selectedMeal = dbMeals.find((meal) => meal.id === +value[0]);

	return (
		<Portal>
			<Drawer.Root {...rest}>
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

								<Combobox.Root
									collection={collection}
									mt="5"
									onInputValueChange={(e) => filter(e.inputValue)}
									onValueChange={(e) => setValue(e.value)}
									value={value}
								>
									<Combobox.Label>Select Meal</Combobox.Label>
									<Combobox.Control>
										<Combobox.Input
											fontSize="md"
											placeholder="Type to search"
										/>
										<Combobox.IndicatorGroup>
											<Combobox.ClearTrigger />
											<Combobox.Trigger />
										</Combobox.IndicatorGroup>
									</Combobox.Control>
									<Combobox.Positioner>
										<Combobox.Content>
											<Combobox.Empty>No items found</Combobox.Empty>
											{collection.items.map((item) => (
												<Combobox.Item item={item} key={item.value}>
													{item.label}
													<Combobox.ItemIndicator />
												</Combobox.Item>
											))}
										</Combobox.Content>
									</Combobox.Positioner>
								</Combobox.Root>

								<Field.Root mt="5">
									<HStack>
										<Field.Label>Servings</Field.Label>
										{selectedMeal ? (
											<Field.HelperText>
												({selectedMeal.servingSize}{' '}
												{pluralize(selectedMeal.servingSize, 'unit')} per
												serving)
											</Field.HelperText>
										) : null}
									</HStack>

									<Input
										fontSize="md"
										inputMode="decimal"
										name="servings"
										placeholder="e.g. 2"
										step="0.25"
										type="number"
									/>
								</Field.Root>

								<Field.Root hidden readOnly>
									<Input name="date" value={format(date, 'dd-MM-yyyy')} />
								</Field.Root>

								{selectedMeal ? (
									<Field.Root hidden readOnly>
										<Input name="meal-id" value={selectedMeal.id} />
									</Field.Root>
								) : null}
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
		</Portal>
	);
}

export { AddMealLogDrawer };
export type { AddMealLogDrawerProps };
