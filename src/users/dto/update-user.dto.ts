/**
 * Update User DTO (Data Transfer Object)
 * This DTO defines the structure for updating user information.
 * All fields are optional because users might only update some fields.
 */

import { IsString, IsEmail, MinLength, MaxLength, IsOptional } from 'class-validator';

export class UpdateUserDto {
  /**
   * User's full name (optional)
   * @example "Jane Doe"
   */
  @IsOptional()
  @IsString({ message: 'Name must be a string' })
  @MinLength(2, { message: 'Name must be at least 2 characters long' })
  @MaxLength(255, { message: 'Name cannot exceed 255 characters' })
  name?: string;

  /**
   * User's email address (optional)
   * @example "jane@example.com"
   */
  @IsOptional()
  @IsEmail({}, { message: 'Please provide a valid email address' })
  email?: string;
}
