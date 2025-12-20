import {
	decimal,
	integer,
	pgEnum,
	pgTable,
	timestamp,
	varchar,
} from 'drizzle-orm/pg-core';

export const mealsTable = pgTable('meals', {
	calories: decimal().$type<number>().notNull(),
	carbohydrates: decimal().$type<number>().notNull(),
	fat: decimal().$type<number>().notNull(),
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar({ length: 255 }).notNull(),
	protein: decimal().$type<number>().notNull(),
	servingSize: decimal().$type<number>().notNull(),
});

export const foodLogsTable = pgTable('food_logs', {
	createdAt: timestamp().notNull(),
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	mealId: integer()
		.notNull()
		.references(() => mealsTable.id),
	mealType: varchar({ length: 50 }).notNull(),
	servings: decimal().$type<number>().notNull(),
});

export const activities = ['workout', 'football', 'both'] as const;

const activityEnum = pgEnum('activity', [...activities, 'none']);

export const workoutLogsTable = pgTable('workout_logs', {
	activityType: activityEnum().default('workout'),
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	date: timestamp().notNull().unique(),
});
