import {
	Button,
	CloseButton,
	Drawer,
	type DrawerRootProps,
	Field,
	For,
	HStack,
	Input,
	RadioGroup,
	Select,
	createListCollection,
} from '@chakra-ui/react';
import { format } from 'date-fns';
import { Form } from 'react-router';

import type { mealsTable } from '~/db/schema';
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

	return (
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
							<Select.Root collection={meals} mt="5" name="meal-id">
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
								<Field.Label>Servings</Field.Label>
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
