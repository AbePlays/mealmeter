import { BarSegment, useChart } from '@chakra-ui/charts';
import {
	Accordion,
	Box,
	Button,
	For,
	HStack,
	Menu,
	Portal,
	Show,
	Spacer,
	Stat,
	Text,
	VStack,
} from '@chakra-ui/react';
import { format, parse } from 'date-fns';
import { useEffect, useState } from 'react';
import { LuPlus, LuUtensils } from 'react-icons/lu';
import { useRevalidator, useSearchParams } from 'react-router';
import PullToRefresh from 'react-simple-pull-to-refresh';

import { HorizontalCalendar } from '~/components/shared/horizontal-calendar';
import { toaster } from '~/components/ui/toaster';
import { formatNumber } from '~/utils/number';
import type { Route } from './+types';
import { actionFn } from './action.server';
import { AddMealDrawer } from './add-meal-drawer';
import { AddMealLogDrawer } from './add-meal-log-drawer';
import { prepareChartdata, processFoodLogs } from './helpers';
import { loaderFn } from './loader.server';
import { MealBreakdownDrawer } from './meal-breakdown-drawer';
import { MealCard } from './meal-card';
import type { DrawerState, FoodLog } from './types';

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
	const [selectedMeal, setSelectedMeal] = useState<
		FoodLog[number]['logs'] | null
	>(null);
	const [searchParams, setSearchParams] = useSearchParams();

	const dateParam = searchParams.get('date');
	const selectedDate = dateParam
		? parse(dateParam, 'dd-MM-yyyy', new Date())
		: new Date();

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
			<Box minH="vh" p="5" position="relative">
				<HorizontalCalendar
					selectedDate={selectedDate}
					onDateChange={(date) => {
						setSearchParams({ date: format(date, 'dd-MM-yyyy') });
					}}
				/>

				<HStack mt="5">
					<Stat.Root>
						<Stat.Label fontSize="md">Calories consumed</Stat.Label>
						<Stat.ValueText>{formatNumber(totalCalories)} kcal</Stat.ValueText>
					</Stat.Root>

					<Menu.Root
						onSelect={({ value }) => {
							if (value === 'add-meal') {
								setDrawer('add-meal');
							} else if (value === 'add-meal-log') {
								setDrawer('add-meal-log');
							} else {
								setDrawer('none');
							}
						}}
					>
						<Menu.Trigger asChild>
							<Button>
								<LuPlus />
								Add
							</Button>
						</Menu.Trigger>
						<Portal>
							<Menu.Positioner>
								<Menu.Content>
									<Menu.Item value="add-meal">Add Meal</Menu.Item>
									<Menu.Separator />
									<Menu.Item value="add-meal-log">Add Meal Log</Menu.Item>
								</Menu.Content>
							</Menu.Positioner>
						</Portal>
					</Menu.Root>
				</HStack>

				<Show when={totalCalories !== 0}>
					<BarSegment.Root chart={chart} barSize="3" mt="5">
						<BarSegment.Content>
							<BarSegment.Value
								css={{
									'& > div': { gap: 0.25 },
									'& > div::after': { content: `"g"` },
								}}
							/>
							<BarSegment.Bar gap="0.5" />
							<BarSegment.Label css={{ '& > div': { display: 'flex' } }} />
						</BarSegment.Content>
					</BarSegment.Root>
				</Show>

				<Accordion.Root collapsible my="5" multiple spaceY="5" variant="plain">
					<For
						each={processedFoodLogs}
						fallback={
							<VStack fontWeight="medium" mt="24" textAlign="center">
								<LuUtensils size="24" />
								<Text as="span">No items to show</Text>
							</VStack>
						}
					>
						{(item) => (
							<MealCard
								key={item.type}
								item={item}
								meals={meals}
								triggerModel={() => {
									setDrawer('meal-breakdown');
									setSelectedMeal(item.logs);
								}}
							/>
						)}
					</For>
				</Accordion.Root>

				<Spacer height="20" />
			</Box>

			<AddMealDrawer
				open={drawer === 'add-meal'}
				onOpenChange={({ open }) => setDrawer(open ? 'add-meal' : 'none')}
				placement="bottom"
			/>

			<AddMealLogDrawer
				date={selectedDate}
				dbMeals={meals}
				key={JSON.stringify(loaderData)}
				open={drawer === 'add-meal-log'}
				onOpenChange={({ open }) => setDrawer(open ? 'add-meal-log' : 'none')}
				placement="bottom"
			/>

			<MealBreakdownDrawer
				meals={meals}
				selectedMeals={selectedMeal!}
				open={drawer === 'meal-breakdown'}
				onOpenChange={({ open }) => setDrawer(open ? 'meal-breakdown' : 'none')}
				placement="bottom"
			/>
		</PullToRefresh>
	);
}
