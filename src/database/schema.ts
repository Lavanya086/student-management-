/**
 * Database Schema Definition
 * This file defines the structure of all tables in the database using Drizzle ORM.
 * 
 * Table: users
 * - id: Unique identifier (auto-increment)
 * - name: User's full name
 * - email: User's email address (unique)
 * - created_at: Timestamp when user was created
 */

import { pgTable, serial, varchar, timestamp } from 'drizzle-orm/pg-core';

export const usersTable = pgTable('users', {
  // Auto-incrementing primary key
  id: serial('id').primaryKey(),
  // User's name (max 255 characters, required)
  name: varchar('name', { length: 255 }).notNull(),
  // User's email (max 255 characters, unique, required)
  email: varchar('email', { length: 255 }).notNull().unique(),
  // Timestamp when the user was created (defaults to current time)
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Export the table type for TypeScript usage
export type User = typeof usersTable.$inferSelect;
export type UserInsert = typeof usersTable.$inferInsert;
