import { Box, Button, Heading, Text } from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';

import { isSameDay } from '~/utils/date';
import type { CalendarDay, HorizontalCalendarProps } from './types';

export function HorizontalCalendar(props: HorizontalCalendarProps) {
	const [currentDate, setCurrentDate] = useState(new Date());
	const [selectedDate, setSelectedDate] = useState(props.selectedDate);
	const [daysInMonth, setDaysInMonth] = useState<CalendarDay[]>([]);
	const [currentMonth, setCurrentMonth] = useState('');
	const [scrollableRef, setScrollableRef] = useState<HTMLDivElement | null>(
		null,
	);

	function changeMonth(increment: number) {
		const newDate = new Date(currentDate);
		newDate.setMonth(newDate.getMonth() + increment);
		setCurrentDate(newDate);
	}

	function changeDate(day: CalendarDay) {
		setSelectedDate(day.date);
		props.onDateChange(day.date);
	}

	useEffect(() => {
		const year = currentDate.getFullYear();
		const month = currentDate.getMonth();

		setCurrentMonth(
			new Date(year, month, 1).toLocaleString('default', {
				month: 'long',
				year: 'numeric',
			}),
		);

		const lastDay = new Date(year, month + 1, 0);
		const daysArray = [];

		for (let i = 1; i <= lastDay.getDate(); i++) {
			const date = new Date(year, month, i);
			daysArray.push({
				date,
				dayOfMonth: i,
				dayOfWeek: date.toLocaleString('default', { weekday: 'short' }),
				isToday: isSameDay(date, new Date()),
			});
		}

		setDaysInMonth(daysArray);
	}, [currentDate]);

	useEffect(() => {
		const todayElement: HTMLButtonElement | null =
			document.querySelector('#selected-date');
		if (scrollableRef && todayElement) {
			const scrollContainer = scrollableRef;

			const containerWidth = scrollContainer.offsetWidth;
			const elementOffset = todayElement.offsetLeft;
			const elementWidth = todayElement.offsetWidth;

			const targetScroll =
				elementOffset - containerWidth / 2 + elementWidth / 2;

			scrollContainer.scrollTo({ left: targetScroll - 20, behavior: 'smooth' });
		}
	}, [scrollableRef]);

	return (
		<Box w="full" mx="auto" rounded="lg">
			<Box display="flex" justifyContent="space-between" alignItems="center">
				<Button onClick={() => changeMonth(-1)} variant="ghost">
					<LuChevronLeft size={20} />
				</Button>

				<Heading size="md">{currentMonth}</Heading>

				<Button onClick={() => changeMonth(1)} variant="ghost">
					<LuChevronRight size={20} />
				</Button>
			</Box>

			<Box overflowX="auto" ref={setScrollableRef} mt="3">
				<Box display="flex" spaceX="2">
					{daysInMonth.map((day) => (
						<Button
							bgColor={
								isSameDay(day.date, selectedDate)
									? 'fg'
									: day.isToday
										? 'bg.emphasized'
										: 'bg.muted'
							}
							color={isSameDay(day.date, selectedDate) ? 'bg' : 'fg'}
							display="grid"
							id={
								isSameDay(day.date, selectedDate) ? 'selected-date' : undefined
							}
							key={day.dayOfMonth}
							onClick={() => changeDate(day)}
							variant="ghost"
							py="2"
							px="5"
							h="max-content"
							w="65px"
						>
							<Text as="span">{day.dayOfWeek}</Text>
							<Text as="span" fontWeight="bold">
								{day.dayOfMonth}
							</Text>
						</Button>
					))}
				</Box>
			</Box>
		</Box>
	);
}
