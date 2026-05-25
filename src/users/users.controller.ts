/**
 * Users Controller
 * This controller handles all HTTP requests related to users.
 * It validates incoming requests and delegates business logic to the service.
 * 
 * HTTP Methods:
 * - POST /users: Create a new user
 * - GET /users: Get all users
 * - GET /users/:id: Get a single user by ID
 * - PUT /users/:id: Update a user
 * - DELETE /users/:id: Delete a user
 */

import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
  ParseIntPipe,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  /**
   * POST /users
   * Create a new user
   * 
   * @param createUserDto - User creation data (name, email)
   * @returns Created user with ID and created_at timestamp
   * 
   * Example Request:
   * {
   *   "name": "John Doe",
   *   "email": "john@example.com"
   * }
   * 
   * Example Response:
   * {
   *   "id": 1,
   *   "name": "John Doe",
   *   "email": "john@example.com",
   *   "created_at": "2024-01-15T10:30:00.000Z"
   * }
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createUserDto: CreateUserDto) {
    return await this.usersService.create(createUserDto);
  }

  /**
   * GET /users
   * Retrieve all users
   * 
   * @returns Array of all users
   * 
   * Example Response:
   * [
   *   {
   *     "id": 1,
   *     "name": "John Doe",
   *     "email": "john@example.com",
   *     "created_at": "2024-01-15T10:30:00.000Z"
   *   },
   *   {
   *     "id": 2,
   *     "name": "Jane Smith",
   *     "email": "jane@example.com",
   *     "created_at": "2024-01-15T10:31:00.000Z"
   *   }
   * ]
   */
  @Get()
  @HttpCode(HttpStatus.OK)
  async findAll() {
    return await this.usersService.findAll();
  }

  /**
   * GET /users/:id
   * Retrieve a single user by ID
   * 
   * @param id - User ID (must be a valid integer)
   * @returns User data if found
   * 
   * Example Response:
   * {
   *   "id": 1,
   *   "name": "John Doe",
   *   "email": "john@example.com",
   *   "created_at": "2024-01-15T10:30:00.000Z"
   * }
   */
  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async findById(@Param('id', ParseIntPipe) id: number) {
    return await this.usersService.findById(id);
  }

  /**
   * PUT /users/:id
   * Update a user
   * 
   * @param id - User ID (must be a valid integer)
   * @param updateUserDto - Partial user data to update (name and/or email)
   * @returns Updated user
   * 
   * Example Request:
   * {
   *   "name": "John Smith",
   *   "email": "john.smith@example.com"
   * }
   * 
   * Example Response:
   * {
   *   "id": 1,
   *   "name": "John Smith",
   *   "email": "john.smith@example.com",
   *   "created_at": "2024-01-15T10:30:00.000Z"
   * }
   */
  @Put(':id')
  @HttpCode(HttpStatus.OK)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return await this.usersService.update(id, updateUserDto);
  }

  /**
   * DELETE /users/:id
   * Delete a user
   * 
   * @param id - User ID (must be a valid integer)
   * @returns Deletion success message
   * 
   * Example Response:
   * {
   *   "message": "User with ID 1 deleted successfully"
   * }
   */
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async delete(@Param('id', ParseIntPipe) id: number) {
    return await this.usersService.delete(id);
  }
}
