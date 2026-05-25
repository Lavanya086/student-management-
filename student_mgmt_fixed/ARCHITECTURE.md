# Architecture & Code Flow Explanation

This document explains the complete architecture and request flow of the NestJS application for educational purposes.

## 📐 Architectural Layers

The application follows a **layered architecture** pattern:

```
┌──────────────────────────────────────────────────────┐
│                    HTTP Layer                        │
│                (Express.js)                          │
└──────────────────────────────────────────────────────┘
                         ↓
┌──────────────────────────────────────────────────────┐
│              Controllers Layer                       │
│    (Handle HTTP requests/responses)                  │
│    (Validate route parameters)                       │
│    (Map HTTP methods to service calls)               │
└──────────────────────────────────────────────────────┘
                         ↓
┌──────────────────────────────────────────────────────┐
│              Services Layer                          │
│    (Business logic)                                  │
│    (Data validation)                                 │
│    (Error handling)                                  │
│    (Orchestrate operations)                          │
└──────────────────────────────────────────────────────┘
                         ↓
┌──────────────────────────────────────────────────────┐
│            Repositories Layer                        │
│    (Database operations)                             │
│    (Query building)                                  │
│    (Data persistence)                                │
└──────────────────────────────────────────────────────┘
                         ↓
┌──────────────────────────────────────────────────────┐
│                 ORM Layer                            │
│    (Drizzle ORM)                                     │
│    (SQL generation)                                  │
│    (Type safety)                                     │
└──────────────────────────────────────────────────────┘
                         ↓
┌──────────────────────────────────────────────────────┐
│              Database Layer                          │
│    (PostgreSQL)                                      │
│    (Data storage)                                    │
│    (Constraints enforcement)                         │
└──────────────────────────────────────────────────────┘
```

---

## 🔄 Request-Response Flow

### Complete Flow Diagram

```
CLIENT REQUEST
    │
    ↓
HTTP: POST /users
{
  "name": "John Doe",
  "email": "john@example.com"
}
    │
    ↓
CONTROLLER (users.controller.ts)
├── Route mapping: @Post()
├── Receive request
├── Validate route parameters
└── Call service method
    │
    ↓
SERVICE (users.service.ts)
├── Validate business rules
├── Check for duplicates
├── Call repository method
├── Handle exceptions
└── Return formatted data
    │
    ↓
REPOSITORY (users.repository.ts)
├── Build database query
├── Execute Drizzle ORM query
├── Receive database response
└── Return raw data
    │
    ↓
DATABASE (PostgreSQL)
├── Receive SQL query
├── Validate constraints
├── Execute INSERT statement
├── Return new record
    │
    ↓
REPOSITORY (returns to service)
    │
    ↓
SERVICE (returns to controller)
    │
    ↓
CONTROLLER
├── Set HTTP status (201 Created)
├── Format response headers
├── Convert data to JSON
└── Send HTTP response
    │
    ↓
CLIENT RESPONSE
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "created_at": "2024-01-15T10:30:00.000Z"
}
```

---

## 📝 Detailed Code Walkthrough

### Step 1: HTTP Request Received

```typescript
// Client sends HTTP request
POST /users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}
```

### Step 2: Controller Processing

File: `src/users/users.controller.ts`

```typescript
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {
    // Dependency Injection: NestJS provides UsersService instance
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)  // Set HTTP status to 201
  async create(@Body() createUserDto: CreateUserDto) {
    // @Body() extracts JSON body and creates CreateUserDto instance
    // CreateUserDto: { name: "John Doe", email: "john@example.com" }

    // Call service method
    return await this.usersService.create(createUserDto);
    // Returns: User object with id and created_at
  }
}
```

**What happens here:**
- NestJS route matches `POST /users`
- Express.js parses JSON body
- NestJS injects service into controller
- Controller extracts body into DTO
- Controller delegates to service

### Step 3: Service Business Logic

File: `src/users/users.service.ts`

```typescript
@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {
    // Dependency Injection: Repository is injected
  }

  async create(createUserDto: CreateUserDto): Promise<User> {
    // VALIDATION: Check if email already exists
    const existingUser = await this.usersRepository.findByEmail(
      createUserDto.email
    );
    
    if (existingUser) {
      // Throw exception if duplicate
      throw new BadRequestException('Email already exists');
      // NestJS catches this and converts to 400 response
    }

    // BUSINESS LOGIC: Create new user
    return await this.usersRepository.create(createUserDto);
    // Repository returns: User { id: 1, name: "John Doe", ... }
  }
}
```

**What happens here:**
- Service receives DTO
- Service calls repository to check for duplicates
- Service validates business rules
- Service throws exceptions on errors
- Service calls repository to create user
- Service returns formatted response

### Step 4: Repository Database Operations

File: `src/users/users.repository.ts`

```typescript
@Injectable()
export class UsersRepository {
  async create(data: UserInsert): Promise<User> {
    // Drizzle ORM builds and executes SQL query
    const result = await db
      .insert(usersTable)           // SELECT users table
      .values(data)                 // VALUES (name, email)
      .returning();                 // RETURNING * (get inserted row)

    // result: [{ id: 1, name: "John Doe", email: "john@example.com", created_at: "..." }]
    return result[0];               // Return first (and only) row
  }

  async findByEmail(email: string): Promise<User | undefined> {
    // SELECT query with WHERE clause
    const result = await db
      .select()                     // SELECT *
      .from(usersTable)             // FROM users
      .where(eq(usersTable.email, email));  // WHERE email = ?

    return result[0];               // Return first row or undefined
  }
}
```

**What happens here:**
- Repository uses Drizzle ORM to build queries
- Drizzle converts to SQL: `INSERT INTO users (name, email) VALUES ('John Doe', 'john@example.com')`
- PostgreSQL driver executes SQL
- Results flow back to repository
- Repository returns typed User object

### Step 5: Database Execution

```sql
-- SQL executed by PostgreSQL
INSERT INTO users (name, email)
VALUES ('John Doe', 'john@example.com')
RETURNING id, name, email, created_at;

-- Database executes:
-- 1. Validates constraints (email unique, required fields)
-- 2. Generates auto-increment id
-- 3. Sets created_at to current timestamp
-- 4. Inserts row into users table
-- 5. Returns: (1, 'John Doe', 'john@example.com', '2024-01-15T10:30:00.000Z')
```

### Step 6: Response Flow Back

```typescript
// Repository returns to Service
User {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  created_at: '2024-01-15T10:30:00.000Z'
}

// Service returns to Controller
User {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  created_at: '2024-01-15T10:30:00.000Z'
}

// Controller returns to Client
HTTP 201 Created
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "created_at": "2024-01-15T10:30:00.000Z"
}
```

---

## 🎯 Data Types & Transformations

### CreateUserDto

```typescript
// What client sends
{
  "name": "John Doe",
  "email": "john@example.com"
}

// Transformed to
CreateUserDto {
  name: string;
  email: string;
}
```

### User (Database Type)

```typescript
// What database returns
User {
  id: number;              // From auto-increment
  name: string;
  email: string;
  created_at: Date;        // From DEFAULT NOW()
}
```

### Type Inference in Drizzle

```typescript
// Define table
export const usersTable = pgTable('users', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Drizzle automatically infers types:
export type User = typeof usersTable.$inferSelect;
// User = {
//   id: number;
//   name: string;
//   email: string;
//   created_at: Date;
// }

export type UserInsert = typeof usersTable.$inferInsert;
// UserInsert = {
//   name: string;
//   email: string;
//   id?: number;           // Optional (auto-generated)
//   created_at?: Date;     // Optional (defaultNow)
// }
```

---

## 🔗 Dependency Injection Flow

### Module Definition

```typescript
// src/users/users.module.ts
@Module({
  controllers: [UsersController],
  providers: [UsersService, UsersRepository],
})
export class UsersModule {}
```

### Dependency Resolution

```
NestJS Container
├── Register UsersRepository
├── Register UsersService
│   └── Inject UsersRepository into UsersService
└── Register UsersController
    └── Inject UsersService into UsersController

When request comes:
Request → Controller (with UsersService)
        → Service (with UsersRepository)
        → Repository (executes database logic)
```

### Example: Constructor Injection

```typescript
// Controller
export class UsersController {
  constructor(private readonly usersService: UsersService) {
    // NestJS automatically injects UsersService instance
  }
}

// Service
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {
    // NestJS automatically injects UsersRepository instance
  }
}

// Repository
export class UsersRepository {
  // No dependencies (uses global db connection)
}
```

---

## 🛡️ Error Handling Flow

### Example: Duplicate Email Error

```typescript
// Client sends:
POST /users
{
  "name": "Jane Doe",
  "email": "john@example.com"  // Already exists!
}

// Controller receives request
UsersController.create(CreateUserDto)

// Service checks email
const existingUser = await this.usersRepository.findByEmail('john@example.com');

// Email exists, so throw exception
if (existingUser) {
  throw new BadRequestException('Email already exists');
  // ↓
  // This exception is caught by NestJS
  // ↓
  // NestJS converts to HTTP response:
}

// HTTP Response sent to client:
HTTP 400 Bad Request
{
  "statusCode": 400,
  "message": "Email already exists"
}
```

### Exception Hierarchy

```typescript
// All NestJS exceptions convert to HTTP responses automatically:

BadRequestException      → HTTP 400
NotFoundException        → HTTP 404
ForbiddenException       → HTTP 403
UnauthorizedException   → HTTP 401
InternalServerError     → HTTP 500
```

---

## 🔍 Complete Request Examples

### Example 1: Create User

```typescript
// Step 1: HTTP Request
POST /users
Content-Type: application/json

{ "name": "Alice", "email": "alice@example.com" }

// Step 2: Controller
@Post()
async create(@Body() createUserDto: CreateUserDto) {
  // createUserDto = { name: "Alice", email: "alice@example.com" }
  return await this.usersService.create(createUserDto);
}

// Step 3: Service
async create(createUserDto: CreateUserDto) {
  // Check for existing email
  const existing = await this.usersRepository.findByEmail('alice@example.com');
  // existing = undefined (doesn't exist)
  
  // Create user
  return await this.usersRepository.create({
    name: 'Alice',
    email: 'alice@example.com'
  });
}

// Step 4: Repository
async create(data: UserInsert) {
  const result = await db.insert(usersTable).values(data).returning();
  // result = [{ id: 1, name: "Alice", email: "alice@example.com", created_at: "..." }]
  return result[0];
}

// Step 5: Database
INSERT INTO users (name, email) VALUES ('Alice', 'alice@example.com')
RETURNING id, name, email, created_at;
// Returns: (1, "Alice", "alice@example.com", "2024-01-15T10:30:00Z")

// Step 6: HTTP Response
201 Created
{ "id": 1, "name": "Alice", "email": "alice@example.com", "created_at": "2024-01-15T10:30:00Z" }
```

### Example 2: Get User by ID

```typescript
// Step 1: HTTP Request
GET /users/1

// Step 2: Controller
@Get(':id')
async findById(@Param('id', ParseIntPipe) id: number) {
  // id = 1 (parsed from URL, validated as integer)
  return await this.usersService.findById(id);
}

// Step 3: Service
async findById(id: number) {
  const user = await this.usersRepository.findById(id);
  if (!user) {
    throw new NotFoundException(`User with ID ${id} not found`);
  }
  return user;
}

// Step 4: Repository
async findById(id: number) {
  const result = await db.select().from(usersTable).where(eq(usersTable.id, id));
  return result[0]; // undefined if not found
}

// Step 5: Database
SELECT * FROM users WHERE id = 1;
// Returns: (1, "Alice", "alice@example.com", "2024-01-15T10:30:00Z")

// Step 6: HTTP Response
200 OK
{ "id": 1, "name": "Alice", "email": "alice@example.com", "created_at": "2024-01-15T10:30:00Z" }
```

---

## 📚 Key Patterns Used

### 1. MVC Pattern (Modified)
- **M**odel: TypeScript types and DTOs
- **V**iew: JSON responses
- **C**ontroller: HTTP handler

### 2. Repository Pattern
```
Service ← → Repository ← → Database
```
Isolates database logic from business logic.

### 3. Dependency Injection
```
NestJS IoC Container
      ↓
Injects dependencies into classes
      ↓
Loose coupling between layers
      ↓
Easy testing and maintenance
```

### 4. DTO (Data Transfer Object)
```
Client Data → DTO Validation → Typed Data
```
Ensures type safety and validation.

### 5. Async/Await
```typescript
async findById(id: number): Promise<User> {
  // Async functions return Promises
  // Await pauses until Promise resolves
  const user = await this.usersRepository.findById(id);
  return user;
}
```

---

## 🎓 Learning Insights

### Why This Architecture?

1. **Separation of Concerns**
   - Controller handles HTTP only
   - Service handles business logic
   - Repository handles database only

2. **Testability**
   - Can mock each layer independently
   - Easy to write unit tests

3. **Maintainability**
   - Easy to find bugs
   - Easy to make changes
   - Easy to add features

4. **Scalability**
   - Easy to add new endpoints
   - Easy to add new modules
   - Easy to add caching/logging

### Code Flow Summary

```
Request Comes In
    ↓
Route Matched by Controller
    ↓
Controller Validates Input
    ↓
Controller Calls Service
    ↓
Service Validates Business Rules
    ↓
Service Calls Repository
    ↓
Repository Builds SQL Query
    ↓
Drizzle ORM Executes Query
    ↓
PostgreSQL Stores/Retrieves Data
    ↓
Data Flows Back Up
    ↓
Response Sent to Client
```

---

## 🔗 File Relationships

```
users.module.ts (Contains)
├── users.controller.ts (Handles HTTP)
├── users.service.ts (Business logic)
└── users.repository.ts (Database)

database/db.ts (Exports)
└── Global db connection

database/schema.ts (Defines)
└── usersTable (PostgreSQL structure)

main.ts (Imports)
└── AppModule (Root module)

app.module.ts (Imports)
└── UsersModule (User functionality)
```

---

**You now understand the complete architecture! 🎯**
