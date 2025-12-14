import type { foodLogsTable } from '~/db/schema';
import type { MealTypes } from './constants';

export type MealType = (typeof MealTypes)[number]['value'];

export type FoodLog = {
	type: MealType;
	logs: (typeof foodLogsTable.$inferSelect)[];
}[];

export type DrawerState =
	| 'none'
	| 'add-meal'
	| 'add-meal-log'
	| 'meal-breakdown';
