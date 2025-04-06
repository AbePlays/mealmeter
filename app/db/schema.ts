import { integer, pgTable, timestamp, varchar } from 'drizzle-orm/pg-core';

export const mealsTable = pgTable('meals', {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar({ length: 255 }).notNull(),
	calories: integer().notNull(),
	carbohydrates: integer().notNull(),
	protein: integer().notNull(),
	fat: integer().notNull(),
});

export const foodLogsTable = pgTable('food_logs', {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	mealId: integer()
		.notNull()
		.references(() => mealsTable.id),
	servings: integer().notNull(),
	mealType: varchar({ length: 50 }).notNull(),
	createdAt: timestamp().notNull(),
});
