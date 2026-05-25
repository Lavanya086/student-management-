/**
 * Database Connection Module
 * This module initializes and exports the database connection using Drizzle ORM.
 * It connects to PostgreSQL and provides a reusable database instance.
 */

import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

// DATABASE_URL is loaded by ConfigModule in app.module.ts
// This check ensures a clear error if it is missing
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error(
    'DATABASE_URL environment variable is not set.\n' +
    'Please set it in your .env file:\n' +
    'DATABASE_URL=postgresql://user:password@localhost:5432/student_db',
  );
}

// Create a connection pool for PostgreSQL
const pool = new Pool({
  connectionString: databaseUrl,
});

// Handle pool errors gracefully
pool.on('error', (err) => {
  console.error('Unexpected connection pool error:', err);
});

// Initialize Drizzle ORM with the pool and schema
export const db = drizzle(pool, { schema });
