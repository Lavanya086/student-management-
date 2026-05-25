# NestJS Student Management API with Drizzle ORM

A production-ready NestJS application with PostgreSQL and Drizzle ORM for beginners. This project demonstrates proper architecture patterns with Controllers, Services, Repositories, and DTOs.

## 📁 Project Folder Structure

```
student-management/
├── src/
│   ├── database/
│   │   ├── schema.ts           # Database table definitions
│   │   ├── db.ts               # Database connection setup
│   │   └── migrations/         # Generated migration files
│   │
│   ├── users/
│   │   ├── dto/
│   │   │   ├── create-user.dto.ts
│   │   │   └── update-user.dto.ts
│   │   ├── users.controller.ts # HTTP request handlers
│   │   ├── users.service.ts    # Business logic
│   │   ├── users.repository.ts # Database operations
│   │   └── users.module.ts     # Module definition
│   │
│   ├── app.module.ts           # Root module
│   └── main.ts                 # Application entry point
│
├── drizzle.config.ts           # Drizzle ORM configuration
├── .env                        # Environment variables
├── .env.example                # Environment template
├── package.json                # Dependencies and scripts
└── tsconfig.json               # TypeScript configuration
```

## 🚀 Quick Start

### 1. Prerequisites
- Node.js 18+ installed
- PostgreSQL 12+ installed and running
- npm or yarn package manager

### 2. Setup Database (PostgreSQL)

```bash
# Create a PostgreSQL database
createdb student_db

# Or using psql:
psql -U postgres
CREATE DATABASE student_db;
```

### 3. Configure Environment Variables

```bash
# Copy the example file
cp .env.example .env

# Edit .env with your PostgreSQL credentials
# DATABASE_URL=postgresql://username:password@localhost:5432/student_db
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Generate and Run Migrations

```bash
# Generate migrations from schema
npm run db:generate

# Run migrations (creates tables in database)
npm run db:migrate
```

### 6. Start the Server

```bash
# Development mode (with hot reload)
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

The server will run on `http://localhost:3000`

## 📚 API Endpoints

### Create User
```bash
POST /users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "created_at": "2024-01-15T10:30:00.000Z"
}
```

---

### Get All Users
```bash
GET /users
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2024-01-15T10:30:00.000Z"
  },
  {
    "id": 2,
    "name": "Jane Smith",
    "email": "jane@example.com",
    "created_at": "2024-01-15T10:31:00.000Z"
  }
]
```

---

### Get Single User
```bash
GET /users/1
```

**Response (200 OK):**
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "created_at": "2024-01-15T10:30:00.000Z"
}
```

**Error Response (404 Not Found):**
```json
{
  "statusCode": 404,
  "message": "User with ID 1 not found"
}
```

---

### Update User
```bash
PUT /users/1
Content-Type: application/json

{
  "name": "John Smith",
  "email": "john.smith@example.com"
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "name": "John Smith",
  "email": "john.smith@example.com",
  "created_at": "2024-01-15T10:30:00.000Z"
}
```

---

### Delete User
```bash
DELETE /users/1
```

**Response (200 OK):**
```json
{
  "message": "User with ID 1 deleted successfully"
}
```

---

## 🛠️ Database Migration Commands

```bash
# Generate migrations from schema changes
npm run db:generate

# Run pending migrations
npm run db:migrate

# Open Drizzle Studio (GUI for database)
npm run db:studio
```

## 📋 Project Architecture

### Request Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│ CLIENT (Frontend / API Client)                                   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                        HTTP Request
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│ CONTROLLER (users.controller.ts)                                 │
│ - Receives HTTP request                                          │
│ - Validates route parameters                                     │
│ - Calls appropriate service method                               │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                     Service Method Call
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│ SERVICE (users.service.ts)                                       │
│ - Contains business logic                                        │
│ - Validates DTOs and data integrity                              │
│ - Handles error scenarios                                        │
│ - Calls repository methods                                       │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                   Repository Method Call
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│ REPOSITORY (users.repository.ts)                                 │
│ - Database query builder                                         │
│ - Executes Drizzle ORM queries                                   │
│ - Returns raw data from database                                 │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                       SQL Queries
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│ DATABASE (PostgreSQL)                                            │
│ - Stores and retrieves data                                      │
│ - Enforces constraints (unique emails, etc.)                     │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                       Response Data
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│ REPOSITORY (users.repository.ts)                                 │
│ - Returns database results                                       │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                        Processed Data
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│ SERVICE (users.service.ts)                                       │
│ - Validates response                                             │
│ - Applies business rules                                         │
│ - Returns formatted result                                       │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                       Service Response
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│ CONTROLLER (users.controller.ts)                                 │
│ - Converts response to HTTP response                             │
│ - Sets HTTP status codes                                         │
│ - Sends JSON response                                            │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                        HTTP Response
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│ CLIENT (Frontend / API Client)                                   │
│ - Receives and processes response                                │
└─────────────────────────────────────────────────────────────────┘
```

## 🎯 Key Concepts Explained

### 1. **DTO (Data Transfer Object)**
DTOs define the shape and validation rules for data coming from clients.

```typescript
// Example: CreateUserDto
export class CreateUserDto {
  name: string;        // Required
  email: string;       // Required
}
```

### 2. **Repository Pattern**
Abstracts database operations, making testing and maintenance easier.

```typescript
// Repository handles all database queries
async findById(id: number): Promise<User> {
  return await db.select().from(usersTable).where(eq(usersTable.id, id));
}
```

### 3. **Service Pattern**
Contains business logic and orchestrates repository calls.

```typescript
// Service validates data and enforces business rules
async create(createUserDto: CreateUserDto): Promise<User> {
  const existingUser = await this.usersRepository.findByEmail(createUserDto.email);
  if (existingUser) {
    throw new BadRequestException('Email already exists');
  }
  return await this.usersRepository.create(createUserDto);
}
```

### 4. **Controller Pattern**
Handles HTTP requests and delegates to services.

```typescript
// Controller maps HTTP routes to service methods
@Post()
async create(@Body() createUserDto: CreateUserDto) {
  return await this.usersService.create(createUserDto);
}
```

### 5. **Dependency Injection**
NestJS automatically provides dependencies.

```typescript
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}
  // Repository is automatically injected
}
```

## ⚙️ Error Handling

The application uses NestJS built-in exception classes:

- **BadRequestException (400)**: Invalid input data
- **NotFoundException (404)**: Resource not found
- **InternalServerErrorException (500)**: Server errors

Example:
```typescript
if (!user) {
  throw new NotFoundException(`User with ID ${id} not found`);
}
```

## 📦 Dependencies

- **NestJS**: Framework for building scalable applications
- **Drizzle ORM**: Type-safe SQL query builder
- **PostgreSQL**: Database
- **TypeScript**: Type safety for JavaScript

## 🧪 Testing the API

### Using cURL

```bash
# Create user
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}'

# Get all users
curl http://localhost:3000/users

# Get single user
curl http://localhost:3000/users/1

# Update user
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe"}'

# Delete user
curl -X DELETE http://localhost:3000/users/1
```

### Using Postman

1. Import the endpoints into Postman
2. Set request method (GET, POST, PUT, DELETE)
3. Enter URL (e.g., http://localhost:3000/users)
4. For POST/PUT, add JSON body with data
5. Send request and view response

## 🔄 Complete Example Flow

### Step 1: Create a User

**Request:**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice Johnson","email":"alice@example.com"}'
```

**Flow:**
1. HTTP POST request arrives at controller
2. Controller validates input with CreateUserDto
3. Controller calls usersService.create()
4. Service checks if email exists
5. Service calls usersRepository.create()
6. Repository executes: `INSERT INTO users (name, email) VALUES (...)`
7. PostgreSQL stores data and returns the new user
8. Repository returns user with auto-generated ID and created_at
9. Service returns formatted user
10. Controller returns 201 Created with user data

**Response:**
```json
{
  "id": 1,
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "created_at": "2024-01-15T10:30:00.000Z"
}
```

### Step 2: Get All Users

**Flow:**
1. HTTP GET request arrives at controller
2. Controller calls usersService.findAll()
3. Service calls usersRepository.findAll()
4. Repository executes: `SELECT * FROM users`
5. PostgreSQL returns all users
6. Data flows back through repository → service → controller
7. Controller returns 200 OK with user array

### Step 3: Update a User

**Request:**
```bash
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice Smith"}'
```

**Flow:**
1. HTTP PUT request with ID arrives at controller
2. Controller validates ID with ParseIntPipe
3. Controller calls usersService.update(1, data)
4. Service checks if user exists
5. Service calls usersRepository.update()
6. Repository executes: `UPDATE users SET name='Alice Smith' WHERE id=1`
7. PostgreSQL updates data and returns new user
8. Data flows back through layers
9. Controller returns 200 OK with updated user

### Step 4: Delete a User

**Flow:**
1. HTTP DELETE request with ID arrives at controller
2. Controller calls usersService.delete(1)
3. Service verifies user exists (prevents deleting non-existent users)
4. Service calls usersRepository.delete()
5. Repository executes: `DELETE FROM users WHERE id=1`
6. PostgreSQL deletes record
7. Controller returns 200 OK with success message

## 🚨 Common Issues & Troubleshooting

### Issue: "Cannot find module 'drizzle-orm'"
**Solution:** Run `npm install`

### Issue: "Database connection failed"
**Solution:** 
1. Check PostgreSQL is running
2. Verify DATABASE_URL in .env
3. Ensure database exists: `createdb student_db`

### Issue: "Email already exists" error
**Solution:** The email is already in database. Use different email or delete existing user.

### Issue: Migrations not running
**Solution:** 
```bash
# Ensure environment variables are loaded
npm run db:generate
npm run db:migrate
```

## 📖 Learning Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [Drizzle ORM Documentation](https://orm.drizzle.team/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🎓 Next Steps for Learning

1. Add request validation using class-validator
2. Implement authentication with JWT
3. Add logging with @nestjs/common logger
4. Create unit tests for service
5. Add API documentation with Swagger
6. Implement database transactions
7. Add pagination for GET /users

## 📝 Notes for Hackathon

This project is designed for beginners to understand:
- ✅ Clean architecture pattern
- ✅ Dependency injection
- ✅ DTOs and validation
- ✅ Error handling
- ✅ Database operations
- ✅ RESTful API design
- ✅ TypeScript best practices

All code is fully commented for learning purposes!

---

**Happy coding! 🚀**
