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
	Show,
	Spacer,
	Stat,
	Text,
	VStack,
} from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { LuBox, LuPlus } from 'react-icons/lu';
import { useRevalidator } from 'react-router';
import PullToRefresh from 'react-simple-pull-to-refresh';

import { toaster } from '~/components/ui/toaster';
import type { Route } from './+types';
import { actionFn } from './action.server';
import { AddMealDrawer } from './add-meal-drawer';
import { AddMealLogDrawer } from './add-meal-log-drawer';
import { prepareChartdata, processFoodLogs } from './helpers';
import { loaderFn } from './loader.server';
import { MealCard } from './meal-card';
import type { DrawerState } from './types';

export function meta() {
	return [
		{ title: 'MealMeter' },
		{ name: 'description', content: 'Welcome to MealMeter!' },
	];
}

export const action = actionFn;

export const loader = loaderFn;

export default function Home({ actionData, loaderData }: Route.ComponentProps) {
	const { meals, foodLogs } = loaderData;
	let totalCalories = 0;
	for (const food of foodLogs) {
		const meal = meals.find((meal) => meal.id === food.mealId);
		if (!meal) throw new Error(`Meal not found for food log ${food.id}`);
		totalCalories += meal.calories * food.servings;
	}
	const processedFoodLogs = processFoodLogs(foodLogs);

	const chart = useChart({
		sort: { by: 'value', direction: 'desc' },
		data: prepareChartdata(foodLogs, meals),
	});
	const { revalidate } = useRevalidator();
	const [drawer, setDrawer] = useState<DrawerState>('none');

	useEffect(() => {
		if (actionData?.success) {
			setDrawer('none');
		}
	}, [actionData]);

	return (
		<PullToRefresh
			maxPullDownDistance={75}
			onRefresh={async () => {
				toaster.promise(
					Promise.allSettled([
						revalidate,
						new Promise((resolve) => setTimeout(resolve, 1500)),
					]),
					{
						success: { title: 'Refreshed successfully' },
						error: { title: 'Failed to refresh' },
						loading: { title: 'Refreshing...' },
					},
				);
			}}
			pullingContent={null}
		>
			<Box minH="vh" p="5">
				<VStack alignItems="left">
					<Heading as="h1">Welcome to MealMeter!</Heading>
					<Text>Start tracking your meals and calories today!</Text>
				</VStack>

				<HStack mt="5" gap="5">
					<Drawer.Root
						onOpenChange={({ open }) => setDrawer(open ? 'add-meal' : 'none')}
						open={drawer === 'add-meal'}
						placement="bottom"
					>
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

					<Drawer.Root
						onOpenChange={({ open }) =>
							setDrawer(open ? 'add-meal-log' : 'none')
						}
						open={drawer === 'add-meal-log'}
						placement="bottom"
					>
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

				<Stat.Root mt="5">
					<Stat.Label fontSize="md">Calories consumed today</Stat.Label>
					<Stat.ValueText>{totalCalories} kcal</Stat.ValueText>
				</Stat.Root>

				<Show when={totalCalories !== 0}>
					<BarSegment.Root chart={chart} barSize="3" mt="5">
						<BarSegment.Content>
							<BarSegment.Value />
							<BarSegment.Bar gap="0.5" />
							<BarSegment.Label css={'> * {display: flex}'} />
						</BarSegment.Content>
					</BarSegment.Root>
				</Show>

				<Box mt="5">
					<Heading size="xl">Today's Meals</Heading>
					<Accordion.Root
						collapsible
						my="5"
						multiple
						spaceY="5"
						variant="plain"
					>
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
					</Accordion.Root>
					<Spacer />
				</Box>
			</Box>
		</PullToRefresh>
	);
}
