/**
 * Create User DTO (Data Transfer Object)
 * This DTO defines the structure and validation rules for creating a new user.
 * DTOs ensure that only valid data is accepted from API requests.
 */

import { IsString, IsEmail, MinLength, MaxLength } from 'class-validator';

export class CreateUserDto {
  /**
   * User's full name
   * @example "John Doe"
   */
  @IsString({ message: 'Name must be a string' })
  @MinLength(2, { message: 'Name must be at least 2 characters long' })
  @MaxLength(255, { message: 'Name cannot exceed 255 characters' })
  name: string;

  /**
   * User's email address
   * @example "john@example.com"
   */
  @IsEmail({}, { message: 'Please provide a valid email address' })
  email: string;
}

