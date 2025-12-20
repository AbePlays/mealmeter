import type { workoutLogsTable } from '~/db/schema';

export function computeLongestStreak(
	currentDate: Date,
	logs: (typeof workoutLogsTable.$inferSelect)[],
) {
	const completedDays = new Set<number>();

	for (const log of logs) {
		const d = log.date;
		if (!log.activityType || log.activityType === 'none') continue;

		completedDays.add(d.getDate()); // 1..31
	}

	const year = currentDate.getFullYear();
	const month = currentDate.getMonth();
	const daysInMonth = new Date(year, month + 1, 0).getDate();

	let longest = 0;
	let current = 0;

	for (let day = 1; day <= daysInMonth; day++) {
		if (completedDays.has(day)) {
			current += 1;
			if (current > longest) longest = current;
		} else {
			current = 0;
		}
	}

	return longest;
}
