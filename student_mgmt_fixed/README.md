# Student Management API - Complete NestJS + Drizzle ORM Project

A production-ready, fully documented NestJS application with PostgreSQL and Drizzle ORM. Perfect for learning and hackathon projects!

## ✨ Features

✅ **Complete CRUD Operations** - Create, Read, Update, Delete users  
✅ **Type-Safe Database** - Drizzle ORM with full TypeScript support  
✅ **Proper Architecture** - Controllers → Services → Repositories pattern  
✅ **Error Handling** - Comprehensive error handling with proper HTTP status codes  
✅ **DTOs & Validation** - Data Transfer Objects for request validation  
✅ **Database Migrations** - Version-controlled schema management  
✅ **Environment Configuration** - .env support for secrets  
✅ **Fully Commented Code** - Every file explained for learning  
✅ **Complete Documentation** - Multiple guides included  

## 📁 Project Structure

```
student-management/
├── src/
│   ├── database/
│   │   ├── schema.ts           # Table definitions
│   │   ├── db.ts               # Database connection
│   │   └── migrations/         # Generated migrations
│   ├── users/                  # User module
│   │   ├── dto/                # Data Transfer Objects
│   │   ├── users.controller.ts # HTTP handlers
│   │   ├── users.service.ts    # Business logic
│   │   ├── users.repository.ts # Database layer
│   │   └── users.module.ts     # Module definition
│   ├── app.module.ts           # Root module
│   └── main.ts                 # Entry point
├── dist/                       # Compiled JavaScript
├── drizzle.config.ts           # ORM configuration
├── .env                        # Environment variables
├── package.json                # Dependencies
└── README.md                   # This file
```

## 🚀 Quick Start

### 1. Prerequisites
- Node.js 18+ ([Download](https://nodejs.org/))
- PostgreSQL 12+ ([Download](https://www.postgresql.org/download/))

### 2. Clone & Setup
```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your PostgreSQL credentials
```

### 3. Database Setup
```bash
# Create database
createdb student_db

# Generate migrations
npm run db:generate

# Run migrations (creates tables)
npm run db:migrate
```

### 4. Start Server
```bash
# Development (with hot reload)
npm run start:dev

# Production
npm run build
npm run start:prod
```

Server runs on `http://localhost:3000`

## 🌐 API Endpoints

### Users API

```bash
# Create user
POST /users
{
  "name": "John Doe",
  "email": "john@example.com"
}

# Get all users
GET /users

# Get single user
GET /users/1

# Update user
PUT /users/1
{
  "name": "Jane Doe",
  "email": "jane@example.com"
}

# Delete user
DELETE /users/1
```

## 📖 Documentation Files

| File | Purpose |
|------|---------|
| [SETUP_GUIDE.md](./SETUP_GUIDE.md) | Complete setup instructions |
| [DATABASE_SETUP.md](./DATABASE_SETUP.md) | Database configuration & migrations |
| [API_TESTING.md](./API_TESTING.md) | How to test all endpoints |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Complete code flow explanation |
| [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) | Commands & troubleshooting |

## 🎯 Core Files Explained

### database/schema.ts
Defines database table structure using Drizzle ORM:
- Users table with id, name, email, created_at
- Type-safe TypeScript types exported

### users/users.controller.ts
Handles HTTP requests:
- POST /users - Create
- GET /users - Get all
- GET /users/:id - Get single
- PUT /users/:id - Update
- DELETE /users/:id - Delete

### users/users.service.ts
Business logic layer:
- Email uniqueness validation
- User existence checks
- Error handling

### users/users.repository.ts
Database operations:
- Query building with Drizzle ORM
- CRUD operations
- Data persistence

### users/dto/
Data Transfer Objects for validation:
- CreateUserDto - For POST requests
- UpdateUserDto - For PUT requests

## 🔄 Request Flow

```
Client Request
    ↓
Controller (Receive & Validate)
    ↓
Service (Business Logic)
    ↓
Repository (Database Queries)
    ↓
Drizzle ORM (SQL Generation)
    ↓
PostgreSQL (Execute & Store)
    ↓
Response Flows Back Up
    ↓
Client Response
```

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed explanation.

## 📦 Technology Stack

- **Framework**: NestJS 11 - Progressive Node.js framework
- **ORM**: Drizzle ORM - Type-safe SQL query builder
- **Database**: PostgreSQL - Reliable relational database
- **Language**: TypeScript - Type-safe JavaScript
- **Runtime**: Node.js 18+ - JavaScript runtime

## 🛠️ Available Commands

```bash
# Development
npm run start:dev      # Start with hot reload
npm run start:debug    # Debug mode
npm run build          # Compile TypeScript

# Database
npm run db:generate    # Generate migrations
npm run db:migrate     # Run migrations
npm run db:studio      # Open Drizzle Studio

# Code Quality
npm run lint          # Run ESLint
npm run format        # Format code with Prettier
npm run test          # Run tests
npm run test:cov      # Coverage report

# Production
npm run start:prod    # Start compiled server
```

## ✅ Complete Feature Checklist

- [x] NestJS setup with proper folder structure
- [x] PostgreSQL database connection
- [x] Drizzle ORM schema definition
- [x] Database migrations setup
- [x] Migration commands (generate & run)
- [x] Users module with CRUD operations
- [x] Users table (id, name, email, created_at)
- [x] POST /users - Create user
- [x] GET /users - Get all users
- [x] GET /users/:id - Get single user
- [x] PUT /users/:id - Update user
- [x] DELETE /users/:id - Delete user
- [x] DTO validation
- [x] Controllers
- [x] Services
- [x] Repositories
- [x] Environment variables (.env)
- [x] Package installation commands
- [x] drizzle.config.ts
- [x] schema.ts
- [x] Migration setup
- [x] main.ts configuration
- [x] Complete error handling
- [x] Proper HTTP status codes
- [x] TypeScript everywhere
- [x] Comprehensive documentation
- [x] Build verification (no errors)
- [x] API examples
- [x] Database setup guide
- [x] Request-response flow explanation

## 🎓 Learning Resources

### Built-in Documentation
- Read all `.md` files in project root
- Code comments explain every function
- Examples in each file

### External Resources
- [NestJS Docs](https://docs.nestjs.com/)
- [Drizzle ORM](https://orm.drizzle.team/)
- [PostgreSQL Manual](https://www.postgresql.org/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🚨 Common Issues

### "Cannot connect to PostgreSQL"
```bash
# Start PostgreSQL
# Windows: net start postgresql-x64-15
# Mac: brew services start postgresql@15
# Linux: sudo systemctl start postgresql
```

### "Database does not exist"
```bash
createdb student_db
```

### "Migrations not found"
```bash
npm run db:generate
npm run db:migrate
```

### "Port 3000 already in use"
```bash
# Kill process on port 3000
# Windows: netstat -ano | findstr 3000 && taskkill /PID <PID> /F
# Mac/Linux: lsof -i :3000 && kill -9 <PID>
```

## 📝 Sample API Usage

### Create a User
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Johnson",
    "email": "alice@example.com"
  }'
```

**Response:**
```json
{
  "id": 1,
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "created_at": "2024-01-15T10:30:00.000Z"
}
```

### Get All Users
```bash
curl http://localhost:3000/users
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "created_at": "2024-01-15T10:30:00.000Z"
  }
]
```

See [API_TESTING.md](./API_TESTING.md) for complete testing guide.

## 🔐 Security Notes

- ✅ Use environment variables for secrets (DATABASE_URL)
- ✅ Add .env to .gitignore (never commit secrets)
- ✅ Validate all inputs with DTOs
- ✅ Use parameterized queries (Drizzle does this)
- ✅ Hash passwords for production (add bcrypt)
- ✅ Use HTTPS in production
- ✅ Add rate limiting for production
- ✅ Implement authentication for real apps

## 🎯 Next Steps for Learning

1. **Add Validation** - Use class-validator for strict validation
2. **Add Authentication** - Implement JWT authentication
3. **Add Logging** - Use @nestjs/common logger
4. **Add Tests** - Write unit and integration tests
5. **Add Swagger** - Document with OpenAPI
6. **Add Transactions** - Handle complex operations
7. **Add Pagination** - Handle large datasets
8. **Add Caching** - Improve performance

## 📊 Database Schema

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

## 🎓 Hackathon Tips

✨ This project is perfect for hackathons because:
- **Well-structured** - Easy to understand and modify
- **Well-documented** - Extensive comments and guides
- **Production-ready** - Actually deployable code
- **Beginner-friendly** - Perfect for learning
- **Extensible** - Easy to add features
- **Type-safe** - Catch errors early with TypeScript

## 📞 Support & Help

- Read the documentation files (SETUP_GUIDE.md, etc.)
- Check QUICK_REFERENCE.md for common commands
- Review ARCHITECTURE.md for code flow
- See API_TESTING.md for endpoint testing
- Check code comments for implementation details

## 📜 License

MIT - Free to use for learning and projects

---

**Built with ❤️ for learning NestJS and Drizzle ORM**

Happy Coding! 🚀
