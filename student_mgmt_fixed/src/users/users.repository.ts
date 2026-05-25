/**
 * Users Repository
 * This repository handles all database operations for the users table.
 * It acts as the data access layer, abstracting database queries from the service.
 * 
 * Repository Pattern Benefits:
 * - Separation of concerns (database logic separate from business logic)
 * - Easy testing (can mock repository)
 * - Reusable database operations
 */

import { Injectable } from '@nestjs/common';
import { db } from '../database/db';
import { usersTable, User, UserInsert } from '../database/schema';
import { eq } from 'drizzle-orm';

@Injectable()
export class UsersRepository {
  /**
   * Create a new user in the database
   * @param data - User data to insert (name and email)
   * @returns The created user
   */
  async create(data: UserInsert): Promise<User> {
    const result = await db.insert(usersTable).values(data).returning();
    return result[0];
  }

  /**
   * Retrieve all users from the database
   * @returns Array of all users
   */
  async findAll(): Promise<User[]> {
    return await db.select().from(usersTable);
  }

  /**
   * Retrieve a single user by ID
   * @param id - User ID
   * @returns User if found, undefined otherwise
   */
  async findById(id: number): Promise<User | undefined> {
    const result = await db.select().from(usersTable).where(eq(usersTable.id, id));
    return result[0];
  }

  /**
   * Update a user by ID
   * @param id - User ID
   * @param data - Partial user data to update
   * @returns Updated user if found, undefined otherwise
   */
  async update(id: number, data: Partial<UserInsert>): Promise<User | undefined> {
    const result = await db
      .update(usersTable)
      .set(data)
      .where(eq(usersTable.id, id))
      .returning();
    return result[0];
  }

  /**
   * Delete a user by ID
   * @param id - User ID
   * @returns Number of rows deleted (0 or 1)
   */
  async delete(id: number): Promise<number> {
    const result = await db.delete(usersTable).where(eq(usersTable.id, id));
    return result.rowCount || 0;
  }

  /**
   * Check if a user exists by email
   * @param email - User email
   * @returns User if found, undefined otherwise
   */
  async findByEmail(email: string): Promise<User | undefined> {
    const result = await db.select().from(usersTable).where(eq(usersTable.email, email));
    return result[0];
  }
}
