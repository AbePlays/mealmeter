import {
	Box,
	Button,
	Grid,
	Heading,
	HStack,
	Stat,
	Text,
} from '@chakra-ui/react';
import { addMonths, format, parse, startOfMonth, subMonths } from 'date-fns';
import { useCallback, useMemo } from 'react';
import {
	LuBicepsFlexed,
	LuChevronLeft,
	LuChevronRight,
	LuFlame,
	LuTarget,
	LuVolleyball,
	LuZap,
} from 'react-icons/lu';
import { Form, useSearchParams } from 'react-router';

import { activities } from '~/db/schema';
import type { Route } from './+types';
import { actionFn } from './action.server';
import { computeLongestStreak } from './helpers';
import { loaderFn } from './loader.server';

export function meta() {
	return [
		{ title: 'Workout - MealMeter' },
		{ name: 'description', content: 'Track your workouts and progress' },
	];
}

export const loader = loaderFn;

export const action = actionFn;

export default function Workout({ loaderData }: Route.ComponentProps) {
	const [searchParams, setSearchParams] = useSearchParams();
	const date = searchParams.get('date');
	const currentDate = date ? parse(date, 'dd-MM-yyyy', new Date()) : new Date();

	const daysInMonth = useCallback(
		(date: Date) =>
			new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate(),
		[],
	);
	const firstDayOfMonth = useCallback(
		(date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay(),
		[],
	);

	const calendarDays = useMemo(() => {
		const days: (number | null)[] = [];
		const firstDay = firstDayOfMonth(currentDate);

		for (let i = 0; i < firstDay; i++) {
			days.push(null);
		}

		for (let i = 1; i <= daysInMonth(currentDate); i++) {
			days.push(i);
		}

		return days;
	}, [currentDate, daysInMonth, firstDayOfMonth]);

	const monthName = currentDate.toLocaleString('default', {
		month: 'long',
		year: 'numeric',
	});

	return (
		<Box p="5">
			<Heading as="h1" fontSize="2xl">
				Activity
			</Heading>

			<HStack gap="3" mt="5">
				<Stat.Root borderWidth="1px" p="4" rounded="md">
					<HStack justify="space-between">
						<Stat.Label fontWeight="medium">
							<LuTarget />
							This Month
						</Stat.Label>
					</HStack>
					<Stat.ValueText>
						{loaderData.logs.reduce(
							(acc, log) =>
								acc + (activities.includes(log.activityType) ? 1 : 0),
							0,
						)}
					</Stat.ValueText>
				</Stat.Root>

				<Stat.Root borderWidth="1px" p="4" rounded="md">
					<HStack justify="space-between">
						<Stat.Label fontWeight="medium">
							<LuZap />
							Best Streak
						</Stat.Label>
					</HStack>
					<Stat.ValueText>
						{computeLongestStreak(currentDate, loaderData.logs)}
					</Stat.ValueText>
				</Stat.Root>
			</HStack>

			<HStack justifyContent="space-between" mt="5">
				<Button
					aria-label="Previous month"
					onClick={() => {
						setSearchParams({
							date: format(
								subMonths(startOfMonth(currentDate), 1),
								'dd-MM-yyyy',
							),
						});
					}}
					variant="ghost"
				>
					<LuChevronLeft size="16" />
				</Button>

				<Text as="span" fontWeight="medium">
					{monthName}
				</Text>

				<Button
					aria-label="Next month"
					onClick={() => {
						setSearchParams({
							date: format(
								addMonths(startOfMonth(currentDate), 1),
								'dd-MM-yyyy',
							),
						});
					}}
					variant="ghost"
				>
					<LuChevronRight size="16" />
				</Button>
			</HStack>

			<Grid gridTemplateColumns="repeat(7, 1fr)" gap="3" mt="2.5">
				{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
					<Text
						as="span"
						color="fg.muted"
						display="block"
						fontSize="sm"
						fontWeight="medium"
						key={day}
						letterSpacing="wider"
						textAlign="center"
					>
						{day}
					</Text>
				))}
			</Grid>

			<Form method="post">
				<Grid gridTemplateColumns="repeat(7, 1fr)" gap="3" mt="5">
					{calendarDays.map((day, index) => {
						if (day === null) {
							return (
								<Box
									// biome-ignore lint/suspicious/noArrayIndexKey: its alright here
									key={`empty-${index}`}
								/>
							);
						}

						const dateStr = format(
							new Date(currentDate.getFullYear(), currentDate.getMonth(), day),
							'dd-MM-yyyy',
						);

						const activityType = loaderData.logs.find(
							(log) => format(log.date, 'dd-MM-yyyy') === dateStr,
						)?.activityType;

						const isCompleted = activities.includes(activityType);
						const icon =
							activityType === 'football' ? (
								<LuVolleyball />
							) : activityType === 'workout' ? (
								<LuBicepsFlexed />
							) : (
								<LuFlame />
							);

						return (
							<Button
								aria-label={`${monthName} ${day}${isCompleted ? ' - completed' : ''}`}
								key={day}
								name="date"
								type="submit"
								value={dateStr}
								variant={isCompleted ? 'solid' : 'surface'}
							>
								{isCompleted ? icon : <Text>{day}</Text>}
							</Button>
						);
					})}
				</Grid>
			</Form>
		</Box>
	);
}
