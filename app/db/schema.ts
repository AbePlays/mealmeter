import { integer, pgTable, varchar } from 'drizzle-orm/pg-core';

export const mealsTable = pgTable('meals', {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar({ length: 255 }).notNull(),
	calories: integer().notNull(),
	carbohydrates: integer().notNull(),
	protein: integer().notNull(),
});
