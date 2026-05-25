/**
 * Users Service
 * This service contains all business logic for user management.
 * It acts as an intermediary between the controller and repository.
 * 
 * Service Responsibilities:
 * - Business logic implementation
 * - Data validation and transformation
 * - Error handling
 * - Orchestrating multiple repository calls if needed
 */

import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from '../database/schema';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  /**
   * Create a new user
   * @param createUserDto - User creation data
   * @returns Created user
   * @throws BadRequestException if email already exists
   */
  async create(createUserDto: CreateUserDto): Promise<User> {
    // Check if user with this email already exists
    const existingUser = await this.usersRepository.findByEmail(createUserDto.email);
    if (existingUser) {
      throw new BadRequestException('Email already exists');
    }

    // Create and return the new user
    return await this.usersRepository.create(createUserDto);
  }

  /**
   * Retrieve all users
   * @returns Array of all users
   */
  async findAll(): Promise<User[]> {
    return await this.usersRepository.findAll();
  }

  /**
   * Retrieve a single user by ID
   * @param id - User ID
   * @returns User data
   * @throws NotFoundException if user doesn't exist
   */
  async findById(id: number): Promise<User> {
    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  /**
   * Update a user
   * @param id - User ID
   * @param updateUserDto - Partial user data to update
   * @returns Updated user
   * @throws NotFoundException if user doesn't exist
   * @throws BadRequestException if trying to use an email that already exists
   */
  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    // Verify user exists
    const user = await this.findById(id);

    // Check if new email is already in use by another user
    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const existingUser = await this.usersRepository.findByEmail(updateUserDto.email);
      if (existingUser) {
        throw new BadRequestException('Email already exists');
      }
    }

    // Update the user
    const updatedUser = await this.usersRepository.update(id, updateUserDto);
    if (!updatedUser) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return updatedUser;
  }

  /**
   * Delete a user
   * @param id - User ID
   * @returns Deletion success message
   * @throws NotFoundException if user doesn't exist
   */
  async delete(id: number): Promise<{ message: string }> {
    // Verify user exists before deleting
    await this.findById(id);

    // Delete the user
    await this.usersRepository.delete(id);

    return { message: `User with ID ${id} deleted successfully` };
  }
}
