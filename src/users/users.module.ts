/**
 * Users Module
 * This module encapsulates all user-related functionality.
 * It exports the controller and provides the service and repository.
 */

import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { UsersRepository } from './users.repository';

@Module({
  controllers: [UsersController],
  providers: [UsersService, UsersRepository],
  exports: [UsersService], // Export service for use in other modules if needed
})
export class UsersModule {}
