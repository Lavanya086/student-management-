/**
 * Drizzle ORM Configuration File
 * This file configures Drizzle ORM for database migrations and schema management.
 * It specifies the database connection, schema location, and migration settings.
 */

import { defineConfig } from 'drizzle-kit';
import * as dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

export default defineConfig({
  // Database driver (postgresql for PostgreSQL)
  dialect: 'postgresql',
  // Database connection using the DATABASE_URL from .env
  dbCredentials: {
    url: process.env.DATABASE_URL || 'postgresql://user:password@localhost:5432/student_db',
  },
  // Path where migrations will be generated
  out: './src/database/migrations',
  // Path to the schema directory
  schema: './src/database/schema.ts',
});

