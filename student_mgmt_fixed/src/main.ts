/**
 * Main Application Entry Point
 * This file bootstraps the NestJS application and starts the server.
 */

import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  try {
    // Create NestJS application instance
    const app = await NestFactory.create(AppModule);

    // Enable CORS if frontend is on different domain
    app.enableCors();

    // Enable global validation pipe so class-validator decorators
    // on DTOs actually reject invalid input
    // whitelist: strips unknown fields
    // transform: auto-converts types (e.g. string "1" → number 1)
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
      }),
    );

    // Get port from environment variable or use default (3000)
    const port = process.env.PORT || 3000;

    // Start the server
    await app.listen(port);
    console.log(`\n🚀 Server is running on: http://localhost:${port}`);
    console.log(`📋 Endpoints:`);
    console.log(`   GET    http://localhost:${port}/users`);
    console.log(`   POST   http://localhost:${port}/users`);
    console.log(`   GET    http://localhost:${port}/users/:id`);
    console.log(`   PUT    http://localhost:${port}/users/:id`);
    console.log(`   DELETE http://localhost:${port}/users/:id\n`);
  } catch (error) {
    console.error('❌ Failed to start the application:', error);
    process.exit(1);
  }
}

// Start the application
bootstrap();
