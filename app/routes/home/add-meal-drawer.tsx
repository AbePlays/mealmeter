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

function AddMealDrawer(props: Omit<DrawerRootProps, 'children'>) {
	return (
		<Portal>
			<Drawer.Root {...props}>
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
										fontSize="md"
										name="meal-name"
										placeholder="e.g. Grilled Chicken"
										type="text"
									/>
								</Field.Root>
								<Field.Root mt="5">
									<Field.Label>Calories</Field.Label>
									<Input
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
										fontSize="md"
										inputMode="decimal"
										name="serving-size"
										placeholder="e.g. 50"
										step="0.25"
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
			</Drawer.Root>
		</Portal>
	);
}

export { AddMealDrawer };
