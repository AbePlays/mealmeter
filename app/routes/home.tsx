import {
	Box,
	Button,
	CloseButton,
	Drawer,
	Field,
	HStack,
	Heading,
	Input,
	Portal,
	RadioGroup,
	Text,
	VStack,
} from '@chakra-ui/react';
import { LuPlus } from 'react-icons/lu';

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

export default function Home() {
	return (
		<Box padding="5">
			<HStack justifyContent="space-between" alignItems="start">
				<VStack alignItems="left">
					<Heading as="h1">Welcome to MealMeter!</Heading>
					<Text>Start tracking your meals and calories today!</Text>
				</VStack>
				<Drawer.Root placement="bottom">
					<Drawer.Backdrop />
					<Drawer.Trigger asChild>
						<Button>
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
									<form>
										<Field.Root>
											<Field.Label>Meal Type</Field.Label>
											<RadioGroup.Root defaultValue="1">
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
										<Field.Root mt="4">
											<Field.Label>Meal Name</Field.Label>
											<Input placeholder="e.g. Grilled Chicken" />
										</Field.Root>
										<Field.Root mt="4">
											<Field.Label>Calories</Field.Label>
											<Input placeholder="e.g. 300" />
										</Field.Root>
										<Field.Root mt="4">
											<Field.Label>Carbs</Field.Label>
											<Input placeholder="e.g. 50" />
										</Field.Root>
									</form>
								</Drawer.Body>
								<Drawer.Footer>
									<Button>Save</Button>
								</Drawer.Footer>
								<Drawer.CloseTrigger asChild>
									<CloseButton size="sm" />
								</Drawer.CloseTrigger>
							</Drawer.Content>
						</Drawer.Positioner>
					</Portal>
				</Drawer.Root>
			</HStack>
		</Box>
	);
}
