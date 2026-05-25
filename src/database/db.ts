/**
 * Database Connection Module
 * This module initializes and exports the database connection using Drizzle ORM.
 * It connects to PostgreSQL and provides a reusable database instance.
 */

import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

// Validate DATABASE_URL is configured
if (!process.env.DATABASE_URL) {
  throw new Error(
    'DATABASE_URL environment variable is not set. Please configure it in your .env file.',
  );
}

// Create a connection pool for PostgreSQL with proper error handling
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Handle pool errors
pool.on('error', (err) => {
  console.error('Unexpected connection pool error:', err);
});

// Initialize Drizzle ORM with the pool and schema
export const db = drizzle(pool, { schema });
