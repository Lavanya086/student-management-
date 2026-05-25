/**
 * App Module (Root Module)
 * This is the root module of the NestJS application.
 * It imports all other modules and configures global settings.
 */

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    // Load .env file globally so DATABASE_URL and PORT
    // are available everywhere in the app via process.env
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    UsersModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
