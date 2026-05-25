# Database Setup & Migration Guide

This guide explains how to set up PostgreSQL and run migrations for the NestJS application.

## 📦 Installation

### Windows

1. **Download PostgreSQL installer**
   - Visit: https://www.postgresql.org/download/windows/
   - Download PostgreSQL 14 or later

2. **Run installer**
   - Follow installation wizard
   - Remember the password for `postgres` user
   - Default port is 5432

3. **Add PostgreSQL to PATH** (if not done automatically)
   - Add `C:\Program Files\PostgreSQL\<version>\bin` to system PATH

### macOS

```bash
# Using Homebrew
brew install postgresql@15
brew services start postgresql@15
```

### Linux (Ubuntu/Debian)

```bash
sudo apt-get update
sudo apt-get install postgresql postgresql-contrib
sudo systemctl start postgresql
```

---

## 🗄️ Database Setup

### 1. Create Database

**Using psql (Command Line):**

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE student_db;

# Verify database created
\l

# Exit psql
\q
```

**Using pgAdmin (GUI):**

1. Open pgAdmin
2. Right-click "Databases" → Create → Database
3. Enter name: `student_db`
4. Click "Save"

### 2. Configure Environment Variables

Create or update `.env` file in project root:

```env
# Database Configuration
# Format: postgresql://username:password@localhost:5432/database_name
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/student_db

# Server Configuration
PORT=3000
NODE_ENV=development
```

**Important:** Replace `your_password` with the password you set during PostgreSQL installation.

---

## 🔄 Migration Workflow

### Understanding Migrations

Migrations are version-controlled SQL scripts that:
- Create/modify/delete tables
- Ensure consistent database schema across environments
- Allow easy rollback

### Migration Flow

```
Schema Definition (schema.ts)
        ↓
Generate Migration (npm run db:generate)
        ↓
Review Migration File
        ↓
Run Migration (npm run db:migrate)
        ↓
Database Updated
```

### Step 1: Define Schema

Schema is already defined in `src/database/schema.ts`:

```typescript
export const usersTable = pgTable('users', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  created_at: timestamp('created_at').defaultNow().notNull(),
});
```

### Step 2: Generate Migration

```bash
# Generate migration files from schema changes
npm run db:generate
```

This creates migration file in `src/database/migrations/`:

```
src/database/migrations/
└── 0000_initial_migration.sql
```

**Migration File Example:**

```sql
-- Create "users" table
CREATE TABLE IF NOT EXISTS "users" (
  "id" serial PRIMARY KEY NOT NULL,
  "name" varchar(255) NOT NULL,
  "email" varchar(255) NOT NULL UNIQUE,
  "created_at" TIMESTAMP NOT NULL DEFAULT now()
);
```

### Step 3: Run Migration

```bash
# Run all pending migrations
npm run db:migrate
```

This:
1. Connects to database using DATABASE_URL
2. Executes all migration files in order
3. Creates tables in database

**Output:**
```
✓ migrations/0000_initial_migration.sql
```

### Step 4: Verify Migration

Check if tables were created:

```bash
# Using psql
psql -U postgres -d student_db -c "\dt"

# Or using Drizzle Studio
npm run db:studio
```

**Expected Output:**
```
             List of relations
 Schema |  Name   | Type  | Owner
--------+---------+-------+-------
 public | users   | table | postgres
```

---

## 🛠️ Migration Commands Reference

### Generate Migrations

```bash
# Generate from schema changes
npm run db:generate

# With custom message (optional)
npm run db:generate -- --name add_new_columns
```

### Run Migrations

```bash
# Run all pending migrations
npm run db:migrate

# Or with specific connection
DATABASE_URL=postgresql://user:pass@localhost/db npm run db:migrate
```

### View Database GUI

```bash
# Open Drizzle Studio (web interface)
npm run db:studio

# Access at: http://127.0.0.1:3000
```

---

## 📋 Example: Add New Column

### Scenario: Add `age` column to users table

**Step 1: Update Schema**

Edit `src/database/schema.ts`:

```typescript
import { pgTable, serial, varchar, timestamp, integer } from 'drizzle-orm/pg-core';

export const usersTable = pgTable('users', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  age: integer('age'),  // NEW COLUMN
  created_at: timestamp('created_at').defaultNow().notNull(),
});
```

**Step 2: Generate Migration**

```bash
npm run db:generate
```

This creates new migration file:

```sql
-- Migration: Add "age" column to users table
ALTER TABLE "users" ADD COLUMN "age" integer;
```

**Step 3: Run Migration**

```bash
npm run db:migrate
```

**Step 4: Update Application Code**

Update DTOs and services to use new `age` field.

---

## 🚨 Common Issues & Solutions

### Issue 1: "connect ECONNREFUSED"

**Problem:** PostgreSQL is not running

**Solution:**

```bash
# Windows
# Start PostgreSQL service
net start postgresql-x64-15

# Mac
brew services start postgresql@15

# Linux
sudo systemctl start postgresql
```

### Issue 2: "role 'postgres' does not exist"

**Problem:** PostgreSQL user not found

**Solution:**

```bash
# Reinstall PostgreSQL or create user
createuser postgres
```

### Issue 3: "database 'student_db' does not exist"

**Problem:** Database not created

**Solution:**

```bash
# Create database
createdb student_db

# Verify
psql -l
```

### Issue 4: "password authentication failed"

**Problem:** Wrong password in DATABASE_URL

**Solution:**

1. Check password in `.env`
2. Reset PostgreSQL password:

```bash
psql -U postgres
ALTER USER postgres WITH PASSWORD 'new_password';
```

### Issue 5: "port 5432 is already in use"

**Problem:** Another PostgreSQL instance running

**Solution:**

```bash
# Find process using port 5432
netstat -ano | findstr 5432

# Kill process (Windows)
taskkill /PID <PID> /F
```

---

## 🔍 Database Inspection

### Using psql

```bash
# Connect to database
psql -U postgres -d student_db

# List tables
\dt

# Describe table
\d users

# Run SQL query
SELECT * FROM users;

# Exit
\q
```

### Using Drizzle Studio

```bash
npm run db:studio
```

Then visit: `http://127.0.0.1:3000`

Features:
- View all tables
- Browse data
- Run queries
- Edit records (GUI)

---

## 🔐 Backup & Restore

### Backup Database

```bash
# Create backup
pg_dump -U postgres student_db > backup.sql

# Backup with format options
pg_dump -U postgres -Fc student_db > backup.dump
```

### Restore Database

```bash
# Restore from SQL backup
psql -U postgres student_db < backup.sql

# Restore from dump
pg_restore -U postgres -d student_db backup.dump
```

---

## 📊 Database Schema Visualization

```
┌─────────────────────────────────────┐
│          users Table                │
├─────────────────────────────────────┤
│ Column      │ Type        │ Null    │
├─────────────────────────────────────┤
│ id          │ SERIAL      │ NO      │ (Primary Key)
│ name        │ VARCHAR(255)│ NO      │
│ email       │ VARCHAR(255)│ NO      │ (Unique)
│ created_at  │ TIMESTAMP   │ NO      │
└─────────────────────────────────────┘
```

---

## 📈 Performance Tips

### Add Indexes

For frequently queried columns:

```typescript
// In schema.ts
export const usersTable = pgTable('users', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  created_at: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  emailIndex: index('email_idx').on(table.email), // Add index
}));
```

Then run:
```bash
npm run db:generate
npm run db:migrate
```

---

## 🎯 Complete Setup Checklist

- [ ] PostgreSQL installed and running
- [ ] Database `student_db` created
- [ ] `.env` file configured with DATABASE_URL
- [ ] `npm install` completed
- [ ] `npm run db:generate` executed
- [ ] `npm run db:migrate` executed
- [ ] Schema verified (check with `psql` or Drizzle Studio)
- [ ] Application started (`npm run start:dev`)
- [ ] API endpoints tested

---

## 📞 Help & Resources

- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Drizzle ORM Docs](https://orm.drizzle.team/)
- [pgAdmin Official](https://www.pgadmin.org/)

---

**You're all set! 🚀**
