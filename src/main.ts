/**
 * Main Application Entry Point
 * This file bootstraps the NestJS application and starts the server.
 */

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  try {
    // Create NestJS application instance
    const app = await NestFactory.create(AppModule);

    // Optional: Enable CORS if frontend is on different domain
    app.enableCors();

    // Get port from environment variable or use default (3000)
    const port = process.env.PORT || 3000;

    // Start the server
    await app.listen(port);
    console.log(`🚀 Server is running on: http://localhost:${port}`);
    console.log(`📝 API Documentation: http://localhost:${port}/api`);
  } catch (error) {
    console.error('❌ Failed to start the application:', error);
    process.exit(1);
  }
}

// Start the application
bootstrap();
