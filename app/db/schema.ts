import {
	decimal,
	integer,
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
