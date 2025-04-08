import {
	decimal,
	integer,
	pgTable,
	timestamp,
	varchar,
} from 'drizzle-orm/pg-core';

export const mealsTable = pgTable('meals', {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar({ length: 255 }).notNull(),
	calories: decimal().$type<number>().notNull(),
	carbohydrates: decimal().$type<number>().notNull(),
	protein: decimal().$type<number>().notNull(),
	fat: decimal().$type<number>().notNull(),
});

export const foodLogsTable = pgTable('food_logs', {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	mealId: integer()
		.notNull()
		.references(() => mealsTable.id),
	servings: decimal().$type<number>().notNull(),
	mealType: varchar({ length: 50 }).notNull(),
	createdAt: timestamp().notNull(),
});
