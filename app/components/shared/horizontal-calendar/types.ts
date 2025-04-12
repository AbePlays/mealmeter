export type HorizontalCalendarProps = {
	selectedDate: Date;
	onDateChange: (date: Date) => void;
};

export type CalendarDay = {
	date: Date;
	dayOfMonth: number;
	dayOfWeek: string;
	isToday: boolean;
};
