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
	calories: decimal().notNull(),
	carbohydrates: decimal().notNull(),
	protein: decimal().notNull(),
	fat: decimal().notNull(),
});

export const foodLogsTable = pgTable('food_logs', {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	mealId: integer()
		.notNull()
		.references(() => mealsTable.id),
	servings: decimal().notNull(),
	mealType: varchar({ length: 50 }).notNull(),
	createdAt: timestamp().notNull(),
});
