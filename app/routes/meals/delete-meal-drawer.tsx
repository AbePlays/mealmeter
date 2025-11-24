import {
	Alert,
	Button,
	CloseButton,
	Drawer,
	type DrawerRootProps,
	Input,
	Portal,
	Text,
} from '@chakra-ui/react';
import { Form } from 'react-router';
import type { mealsTable } from '~/db/schema';

export function DeleteMealDrawer(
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
							<Drawer.Title>Delete Meal</Drawer.Title>
						</Drawer.Header>
						<Drawer.Body>
							<Form id="meal-form" method="post">
								<Input type="hidden" name="meal-id" value={props.meal?.id} />
							</Form>

							<Text color="fg.muted">
								Are you sure you want to delete this meal? This will permanently
								delete your meal and remove it from the database.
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
	);
}
