import {
	Box,
	Button,
	Drawer,
	For,
	HStack,
	Heading,
	Portal,
	Spacer,
	Text,
	VStack,
} from '@chakra-ui/react';
import { LuBox, LuPlus } from 'react-icons/lu';

import type { Route } from './+types';
import { actionFn } from './action.server';
import { AddMealDrawer } from './add-meal-drawer';
import { AddMealLogDrawer } from './add-meal-log-drawer';
import { processFoodLogs } from './helpers';
import { loaderFn } from './loader.server';
import { MealCard } from './meal-card';

export function meta() {
	return [
		{ title: 'MealMeter' },
		{ name: 'description', content: 'Welcome to MealMeter!' },
	];
}

export const action = actionFn;

export const loader = loaderFn;

export default function Home({ loaderData }: Route.ComponentProps) {
	const { meals, foodLogs } = loaderData;
	const processedFoodLogs = processFoodLogs(foodLogs);

	return (
		<Box p="5">
			<VStack alignItems="left">
				<Heading as="h1">Welcome to MealMeter!</Heading>
				<Text>Start tracking your meals and calories today!</Text>
			</VStack>
			<HStack mt="5" gap="5">
				<Drawer.Root placement="bottom">
					<Drawer.Backdrop />
					<Drawer.Trigger asChild>
						<Button variant="surface">
							<LuPlus />
							Add Meal
						</Button>
					</Drawer.Trigger>
					<Portal>
						<AddMealDrawer />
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
						<AddMealLogDrawer dbMeals={meals} />
					</Portal>
				</Drawer.Root>
			</HStack>

			<Box mt="5">
				<Heading size="lg">Today's Meals</Heading>
				<VStack mt="5" spaceY="5">
					<For
						each={processedFoodLogs}
						fallback={
							<VStack fontWeight="medium" mt="16" textAlign="center">
								<LuBox />
								No items to show
							</VStack>
						}
					>
						{(item) => <MealCard key={item.type} item={item} meals={meals} />}
					</For>
				</VStack>
				<Spacer />
			</Box>
		</Box>
	);
}
