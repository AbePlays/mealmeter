import {
	Button,
	CloseButton,
	Drawer,
	type DrawerRootProps,
	Field,
	Input,
	Portal,
} from '@chakra-ui/react';
import { Form } from 'react-router';
import type { mealsTable } from '~/db/schema';

export function EditMealDrawer(
	props: Omit<DrawerRootProps, 'children'> & {
		meal: typeof mealsTable.$inferSelect | null;
	},
) {
	return (
		<Portal>
			<Drawer.Root {...props}>
				<Drawer.Backdrop />
				<Drawer.Positioner>
					<Drawer.Content>
						<Drawer.Header>
							<Drawer.Title>Edit Meal</Drawer.Title>
						</Drawer.Header>
						<Drawer.Body>
							<Form id="meal-form" method="post">
								<Field.Root>
									<Field.Label>Meal Name</Field.Label>
									<Input
										defaultValue={props.meal?.name}
										fontSize="md"
										name="meal-name"
										placeholder="e.g. Grilled Chicken"
										type="text"
									/>
								</Field.Root>
								<Field.Root mt="5">
									<Field.Label>Calories</Field.Label>
									<Input
										defaultValue={props.meal?.calories}
										fontSize="md"
										inputMode="decimal"
										name="calories"
										placeholder="e.g. 300"
										step="0.25"
										type="number"
									/>
								</Field.Root>
								<Field.Root mt="5">
									<Field.Label>Carbs</Field.Label>
									<Input
										defaultValue={props.meal?.carbohydrates}
										fontSize="md"
										inputMode="decimal"
										name="carbs"
										placeholder="e.g. 50"
										step="0.25"
										type="number"
									/>
								</Field.Root>
								<Field.Root mt="5">
									<Field.Label>Protein</Field.Label>
									<Input
										defaultValue={props.meal?.protein}
										fontSize="md"
										inputMode="decimal"
										name="protein"
										placeholder="e.g. 50"
										step="0.25"
										type="number"
									/>
								</Field.Root>
								<Field.Root mt="5">
									<Field.Label>Fat</Field.Label>
									<Input
										defaultValue={props.meal?.fat}
										fontSize="md"
										inputMode="decimal"
										name="fat"
										placeholder="e.g. 50"
										step="0.25"
										type="number"
									/>
								</Field.Root>
								<Field.Root mt="5">
									<Field.Label>Serving Size</Field.Label>
									<Input
										defaultValue={props.meal?.servingSize}
										fontSize="md"
										inputMode="decimal"
										name="serving-size"
										placeholder="e.g. 50"
										step="0.25"
										type="number"
									/>
								</Field.Root>
								<Input
									defaultValue={props.meal?.id}
									hidden
									name="meal-id"
									type="number"
								/>
							</Form>
						</Drawer.Body>
						<Drawer.Footer>
							<Button
								form="meal-form"
								name="action"
								type="submit"
								value="edit-meal"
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
