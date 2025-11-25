import { Chart, useChart } from '@chakra-ui/charts';
import { Box, Heading, SegmentGroup, Stat } from '@chakra-ui/react';
import { format, parse } from 'date-fns';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
	Bar,
	BarChart,
	CartesianGrid,
	ReferenceLine,
	XAxis,
	YAxis,
} from 'recharts';

import { formatNumber } from '~/utils/number';
import type { Route } from './+types';
import { groupByDate } from './helpers';
import { loaderFn } from './loader.server';

type CurrentKey = 'calories' | 'protein' | 'carbs';

const ITEMS = [
	{ id: 1, label: 'Calories', value: 'calories' },
	{ id: 2, label: 'Protein', value: 'protein' },
	{ id: 3, label: 'Carbs', value: 'carbs' },
];

export function meta() {
	return [
		{ title: 'Insights - MealMeter' },
		{ name: 'description', content: 'Insights into your meals' },
	];
}

export const loader = loaderFn;

export default function Insights({ loaderData }: Route.ComponentProps) {
	const processedData = groupByDate(loaderData.foodLogs, loaderData.meals);
	const [currentKey, setCurrentKey] = useState<CurrentKey>('calories');
	const navigate = useNavigate();

	const chart = useChart({
		data: processedData,
		series: [
			{ name: 'calories', color: 'gray.500' },
			{ name: 'protein', color: 'gray.500' },
			{ name: 'carbs', color: 'gray.500' },
		],
	});
	const series = chart.getSeries({ name: currentKey });

	const average =
		processedData.reduce((acc, item) => acc + item[currentKey], 0) / 7;

	return (
		<Box p="5">
			<Heading fontSize="2xl">Nutrition Insights</Heading>

			<SegmentGroup.Root
				mt="5"
				onValueChange={(e) => setCurrentKey(e.value as CurrentKey)}
				value={currentKey}
				width="full"
			>
				<SegmentGroup.Indicator />
				{ITEMS.map((item) => (
					<SegmentGroup.Item key={item.id} value={item.value} width="full">
						<SegmentGroup.ItemText>{item.label}</SegmentGroup.ItemText>
						<SegmentGroup.ItemHiddenInput />
					</SegmentGroup.Item>
				))}
			</SegmentGroup.Root>

			<Stat.Root mt="5">
				<Stat.Label>Average Amount Consumed</Stat.Label>
				<Stat.ValueText>
					{formatNumber(average)} {currentKey === 'calories' ? 'kcal' : 'gm'}
				</Stat.ValueText>
			</Stat.Root>

			<Chart.Root chart={chart} mt="5">
				<BarChart data={chart.data}>
					<CartesianGrid
						stroke={chart.color('border.emphasized')}
						vertical={false}
					/>
					<XAxis
						axisLine={false}
						dataKey={chart.key('date')}
						tickFormatter={(value) => {
							const date = parse(value, 'dd-MM-yyyy', new Date());
							return format(date, 'EEE dd');
						}}
						tickLine={false}
					/>
					<YAxis
						axisLine={false}
						tickFormatter={formatNumber}
						tickLine={false}
						width={35}
					/>
					<Bar
						dataKey={chart.key(currentKey)}
						fill={chart.color(series?.color)}
						onClick={(item) =>
							navigate(`/?date=${item.payload.date}`, { viewTransition: true })
						}
					/>
					<ReferenceLine
						y={average}
						stroke={chart.color('gray.400')}
						strokeDasharray="3 3"
					/>
				</BarChart>
			</Chart.Root>
		</Box>
	);
}
