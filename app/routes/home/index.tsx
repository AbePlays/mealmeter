import { BarSegment, useChart } from '@chakra-ui/charts';
import {
	Accordion,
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
import PullToRefresh from 'react-simple-pull-to-refresh';

import type { Route } from './+types';
import { actionFn } from './action.server';
import { AddMealDrawer } from './add-meal-drawer';
import { AddMealLogDrawer } from './add-meal-log-drawer';
import { prepareChartdata, processFoodLogs } from './helpers';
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
	const chart = useChart({
		sort: { by: 'value', direction: 'desc' },
		data: prepareChartdata(foodLogs, meals),
	});

	let totalCalories = 0;
	for (const food of foodLogs) {
		const meal = meals.find((meal) => meal.id === food.mealId);
		if (!meal) throw new Error(`Meal not found for food log ${food.id}`);
		totalCalories += meal.calories * food.servings;
	}

	return (
		<PullToRefresh
			maxPullDownDistance={50}
			onRefresh={async () => window.location.reload()}
			pullDownThreshold={20}
			pullingContent={null}
		>
			<Box minH="vh" p="5">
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

				<Box display="flex" alignItems="baseline" gap="2" mt="5">
					<Text fontSize="xl" fontWeight="medium">
						{totalCalories}
					</Text>
					<Text>kcal consumed</Text>
				</Box>

				{totalCalories === 0 ? null : (
					<BarSegment.Root chart={chart} barSize="3" mt="5">
						<BarSegment.Content>
							<BarSegment.Value />
							<BarSegment.Bar gap="0.5" />
							<BarSegment.Label />
						</BarSegment.Content>
					</BarSegment.Root>
				)}

				<Box mt="5">
					<Heading size="lg">Today's Meals</Heading>
					<VStack mt="5">
						<Accordion.Root collapsible multiple spaceY="5" variant="plain">
							<For
								each={processedFoodLogs}
								fallback={
									<VStack fontWeight="medium" mt="16" textAlign="center">
										<LuBox />
										No items to show
									</VStack>
								}
							>
								{(item) => (
									<MealCard key={item.type} item={item} meals={meals} />
								)}
							</For>
						</Accordion.Root>
					</VStack>
					<Spacer />
				</Box>
			</Box>
		</PullToRefresh>
	);
}
