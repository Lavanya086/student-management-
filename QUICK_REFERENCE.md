# Quick Reference & Commands

A quick reference guide for all commands and common tasks.

## 🚀 Getting Started (First Time Setup)

```bash
# 1. Create database (if not already created)
createdb student_db

# 2. Configure environment
cp .env.example .env
# Edit .env with your DATABASE_URL

# 3. Install dependencies
npm install

# 4. Generate migrations
npm run db:generate

# 5. Run migrations (create tables)
npm run db:migrate

# 6. Start server
npm run start:dev
```

---

## 📝 Development Commands

```bash
# Start development server (with hot reload)
npm run start:dev

# Start production server
npm run start:prod

# Build project
npm run build

# Run linter
npm run lint

# Format code
npm run format

# Run tests
npm run test

# Run tests in watch mode
npm run test:watch

# Debug server
npm run start:debug
```

---

## 🗄️ Database Commands

```bash
# Generate migrations from schema changes
npm run db:generate

# Run pending migrations
npm run db:migrate

# Open Drizzle Studio (GUI database manager)
npm run db:studio

# Connect to PostgreSQL CLI
psql -U postgres -d student_db

# List all tables
psql -U postgres -d student_db -c "\dt"

# View users table
psql -U postgres -d student_db -c "SELECT * FROM users;"

# Check database size
psql -U postgres -d student_db -c "SELECT pg_size_pretty(pg_database_size('student_db'));"
```

---

## 🌐 API Endpoints Cheat Sheet

### Users API

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | /users | Create new user |
| GET | /users | Get all users |
| GET | /users/:id | Get user by ID |
| PUT | /users/:id | Update user |
| DELETE | /users/:id | Delete user |

---

## 📤 API Test Commands (cURL)

### Create User
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}'
```

### Get All Users
```bash
curl http://localhost:3000/users
```

### Get Single User
```bash
curl http://localhost:3000/users/1
```

### Update User
```bash
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com"}'
```

### Delete User
```bash
curl -X DELETE http://localhost:3000/users/1
```

---

## 🔧 PostgreSQL Commands

### Database Operations

```bash
# List all databases
psql -U postgres -l

# Connect to database
psql -U postgres -d student_db

# Create database
createdb student_db

# Delete database
dropdb student_db

# Backup database
pg_dump -U postgres student_db > backup.sql

# Restore database
psql -U postgres student_db < backup.sql
```

### Inside psql Shell

```sql
-- List all tables
\dt

-- Describe table
\d users

-- Run SQL query
SELECT * FROM users;

-- See table structure
\d+ users

-- Quit psql
\q
```

---

## 🐛 Troubleshooting Commands

### Check Server

```bash
# Check if server is running on port 3000
netstat -ano | findstr 5432  # Check PostgreSQL (Windows)
lsof -i :3000                 # Check Node.js (Mac/Linux)

# Kill process on port 3000
taskkill /PID <PID> /F        # Windows
kill -9 <PID>                 # Mac/Linux
```

### Check Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Check current database
SELECT current_database();

# Check PostgreSQL version
SELECT version();

# List all connections
SELECT * FROM pg_stat_activity;

# Check table structure
SELECT column_name, data_type FROM information_schema.columns 
WHERE table_name='users';
```

### Check Environment

```bash
# View .env file
cat .env

# Check Node version
node --version

# Check npm version
npm --version

# Check TypeScript version
npx tsc --version
```

---

## 📦 Common npm Commands

```bash
# Install all dependencies
npm install

# Install specific package
npm install package-name

# Install dev dependency
npm install --save-dev package-name

# Update all packages
npm update

# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix

# See installed packages
npm list

# Remove package
npm uninstall package-name

# Clear npm cache
npm cache clean --force
```

---

## 🔄 File Organization

```
student-management/
├── src/
│   ├── database/
│   │   ├── schema.ts          ← Define tables here
│   │   └── db.ts              ← Don't edit
│   ├── users/
│   │   ├── dto/
│   │   │   ├── create-user.dto.ts
│   │   │   └── update-user.dto.ts
│   │   ├── users.controller.ts
│   │   ├── users.service.ts
│   │   ├── users.repository.ts
│   │   └── users.module.ts
│   ├── app.module.ts
│   └── main.ts
├── dist/                      ← Compiled code (don't edit)
├── drizzle.config.ts
├── .env                       ← Add your secrets here
└── package.json

Key: ✏️ Edit | 🔒 Don't Edit | 🤖 Auto-generated
```

---

## 🚨 Common Errors & Solutions

### Error: "Cannot find module 'drizzle-orm'"
```bash
npm install
```

### Error: "connect ECONNREFUSED"
```bash
# Start PostgreSQL
# Windows
net start postgresql-x64-15

# Mac
brew services start postgresql@15

# Linux
sudo systemctl start postgresql
```

### Error: "database 'student_db' does not exist"
```bash
createdb student_db
```

### Error: "relation 'users' does not exist"
```bash
npm run db:migrate
```

### Error: "Port 3000 already in use"
```bash
# Find and kill process
# Windows
netstat -ano | findstr 3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### Error: "password authentication failed"
1. Check .env file
2. Verify PostgreSQL user and password
3. Reset password if needed

---

## 📊 Performance Checks

```bash
# Build size
npm run build
ls -lh dist/

# Test coverage
npm run test:cov

# Check bundle size
npm ls

# Find large dependencies
npm ls | grep -E "^\S+ [^@]|@.*[^ ]"
```

---

## 🔐 Security Checklist

```bash
# Audit dependencies
npm audit

# Fix vulnerabilities
npm audit fix

# Check .env is in .gitignore
cat .gitignore

# Check no secrets in git
git log --all --full-history -p -- '.env'

# Verify environment variables are loaded
echo $DATABASE_URL
```

---

## 🎯 Deployment Checklist

```bash
# 1. Build project
npm run build

# 2. Run tests
npm run test

# 3. Check for console errors
npm run lint

# 4. Verify production build works
npm run start:prod

# 5. Check dependencies
npm audit

# 6. Create .env for production
cp .env .env.production
# Update DATABASE_URL for production database

# 7. Deploy dist/ folder
# Push to server and run: npm run start:prod
```

---

## 📚 File Descriptions

| File | Purpose | When to Edit |
|------|---------|--------------|
| src/database/schema.ts | Define database tables | When adding new tables |
| src/users/users.controller.ts | Handle HTTP requests | When adding new endpoints |
| src/users/users.service.ts | Business logic | When adding business rules |
| src/users/users.repository.ts | Database queries | When changing queries |
| src/users/dto/*.dto.ts | Request validation | When changing input |
| drizzle.config.ts | ORM config | Rarely |
| .env | Environment variables | Always (keep secret) |
| package.json | Dependencies & scripts | When adding packages |
| src/main.ts | Server bootstrap | Rarely |

---

## 🎓 Common Development Flow

```bash
# 1. Start development
npm run start:dev

# 2. Make code changes
# Edit files in src/

# 3. Server auto-reloads (watch mode)
# Test changes in browser/Postman

# 4. If adding database column:
npm run db:generate
npm run db:migrate

# 5. Run tests
npm run test

# 6. Format code
npm run format

# 7. Commit changes
git add .
git commit -m "Add feature"

# 8. Build before production
npm run build
```

---

## 🔗 Useful URLs

| URL | Purpose |
|-----|---------|
| http://localhost:3000/users | Get all users |
| http://localhost:3000 | Root endpoint |
| http://127.0.0.1:3000 | Drizzle Studio (after `npm run db:studio`) |
| http://localhost:5432 | PostgreSQL (not web accessible) |

---

## 📞 Quick Help

```bash
# See all scripts
npm run

# See npm help
npm help

# See TypeScript version
npx tsc --version

# See Node version
node --version

# See all global npm packages
npm list -g

# Update npm
npm install -g npm
```

---

## ⌨️ Keyboard Shortcuts (Development)

### VS Code
- `Ctrl + Shift + P` - Command palette
- `Ctrl + B` - Toggle sidebar
- `Ctrl + `` - Toggle terminal
- `Ctrl + K Ctrl + T` - Change theme
- `Ctrl + F` - Find
- `Ctrl + H` - Find & replace

### Terminal
- `Ctrl + C` - Stop running process
- `Ctrl + L` - Clear terminal
- `↑` - Previous command
- `↓` - Next command
- `Ctrl + A` - Start of line
- `Ctrl + E` - End of line

---

**Happy Coding! 🚀**
