/**
 * App Module (Root Module)
 * This is the root module of the NestJS application.
 * It imports all other modules and configures global settings.
 */

import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';

@Module({
  imports: [UsersModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
