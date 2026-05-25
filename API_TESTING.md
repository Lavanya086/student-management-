# API Testing Guide

This guide provides step-by-step instructions for testing all CRUD endpoints of the Users API.

## Prerequisites

1. PostgreSQL database is running
2. Database migrations have been run (`npm run db:migrate`)
3. Server is running (`npm run start:dev`)
4. Server is accessible at `http://localhost:3000`

## Test Scenarios

### 1. Create a User (POST /users)

**Test Case 1: Valid User Creation**

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com"
  }'
```

**Expected Response (201 Created):**
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "created_at": "2024-01-15T10:30:00.000Z"
}
```

**Test Case 2: Duplicate Email (Should Fail)**

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "john@example.com"
  }'
```

**Expected Response (400 Bad Request):**
```json
{
  "statusCode": 400,
  "message": "Email already exists"
}
```

---

### 2. Get All Users (GET /users)

**Request:**
```bash
curl http://localhost:3000/users
```

**Expected Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2024-01-15T10:30:00.000Z"
  }
]
```

---

### 3. Get Single User by ID (GET /users/:id)

**Test Case 1: Valid User ID**

```bash
curl http://localhost:3000/users/1
```

**Expected Response (200 OK):**
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "created_at": "2024-01-15T10:30:00.000Z"
}
```

**Test Case 2: Non-existent User ID**

```bash
curl http://localhost:3000/users/999
```

**Expected Response (404 Not Found):**
```json
{
  "statusCode": 404,
  "message": "User with ID 999 not found"
}
```

**Test Case 3: Invalid User ID (Non-integer)**

```bash
curl http://localhost:3000/users/abc
```

**Expected Response (400 Bad Request):**
```json
{
  "statusCode": 400,
  "message": "Validation failed (numeric string is expected)"
}
```

---

### 4. Update User (PUT /users/:id)

**Test Case 1: Update Name Only**

```bash
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Smith"
  }'
```

**Expected Response (200 OK):**
```json
{
  "id": 1,
  "name": "John Smith",
  "email": "john@example.com",
  "created_at": "2024-01-15T10:30:00.000Z"
}
```

**Test Case 2: Update Email Only**

```bash
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.smith@example.com"
  }'
```

**Expected Response (200 OK):**
```json
{
  "id": 1,
  "name": "John Smith",
  "email": "john.smith@example.com",
  "created_at": "2024-01-15T10:30:00.000Z"
}
```

**Test Case 3: Update Both Fields**

```bash
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane.smith@example.com"
  }'
```

**Expected Response (200 OK):**
```json
{
  "id": 1,
  "name": "Jane Smith",
  "email": "jane.smith@example.com",
  "created_at": "2024-01-15T10:30:00.000Z"
}
```

**Test Case 4: Duplicate Email During Update (Should Fail)**

First, create a second user:
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Bob Wilson",
    "email": "bob@example.com"
  }'
```

Then try to update first user with second user's email:
```bash
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "email": "bob@example.com"
  }'
```

**Expected Response (400 Bad Request):**
```json
{
  "statusCode": 400,
  "message": "Email already exists"
}
```

**Test Case 5: Update Non-existent User**

```bash
curl -X PUT http://localhost:3000/users/999 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Ghost User"
  }'
```

**Expected Response (404 Not Found):**
```json
{
  "statusCode": 404,
  "message": "User with ID 999 not found"
}
```

---

### 5. Delete User (DELETE /users/:id)

**Test Case 1: Delete Existing User**

```bash
curl -X DELETE http://localhost:3000/users/1
```

**Expected Response (200 OK):**
```json
{
  "message": "User with ID 1 deleted successfully"
}
```

**Test Case 2: Verify User is Deleted**

```bash
curl http://localhost:3000/users/1
```

**Expected Response (404 Not Found):**
```json
{
  "statusCode": 404,
  "message": "User with ID 1 not found"
}
```

**Test Case 3: Delete Non-existent User**

```bash
curl -X DELETE http://localhost:3000/users/999
```

**Expected Response (404 Not Found):**
```json
{
  "statusCode": 404,
  "message": "User with ID 999 not found"
}
```

---

## Using Postman

### Setup Postman Collection

1. **Create New Collection**: "Users API"

2. **Create Requests** (Right-click Collection → Add Request):

   - **Create User**
     - Method: POST
     - URL: `http://localhost:3000/users`
     - Headers: `Content-Type: application/json`
     - Body: 
       ```json
       {
         "name": "John Doe",
         "email": "john@example.com"
       }
       ```

   - **Get All Users**
     - Method: GET
     - URL: `http://localhost:3000/users`

   - **Get Single User**
     - Method: GET
     - URL: `http://localhost:3000/users/{{userId}}`
     - Set variable: Click "Params" tab, add `userId: 1`

   - **Update User**
     - Method: PUT
     - URL: `http://localhost:3000/users/{{userId}}`
     - Headers: `Content-Type: application/json`
     - Body:
       ```json
       {
         "name": "Updated Name",
         "email": "updated@example.com"
       }
       ```

   - **Delete User**
     - Method: DELETE
     - URL: `http://localhost:3000/users/{{userId}}`

### Run Tests in Postman

1. Select request
2. Click "Send"
3. View response in "Response" tab
4. Verify status code and response body

---

## HTTP Status Codes Reference

| Status Code | Meaning | Example |
|-------------|---------|---------|
| 200 OK | Request successful | GET, PUT, DELETE success |
| 201 Created | Resource created | POST success |
| 400 Bad Request | Invalid input | Duplicate email, invalid data |
| 404 Not Found | Resource not found | User doesn't exist |
| 500 Internal Server Error | Server error | Database connection error |

---

## Complete Test Flow

### Flow 1: Happy Path (Everything Works)

```bash
# 1. Create user
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Test User", "email": "test@example.com"}'
# Response: {"id": 1, "name": "Test User", "email": "test@example.com", ...}

# 2. Get all users (should contain new user)
curl http://localhost:3000/users
# Response: [{"id": 1, ...}]

# 3. Get single user
curl http://localhost:3000/users/1
# Response: {"id": 1, ...}

# 4. Update user
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "Updated User"}'
# Response: {"id": 1, "name": "Updated User", ...}

# 5. Delete user
curl -X DELETE http://localhost:3000/users/1
# Response: {"message": "User with ID 1 deleted successfully"}

# 6. Verify deletion (should get 404)
curl http://localhost:3000/users/1
# Response: {"statusCode": 404, "message": "User with ID 1 not found"}
```

### Flow 2: Error Scenarios

```bash
# 1. Try to get non-existent user
curl http://localhost:3000/users/999
# Response: 404 Not Found

# 2. Try to update non-existent user
curl -X PUT http://localhost:3000/users/999 \
  -H "Content-Type: application/json" \
  -d '{"name": "Ghost"}'
# Response: 404 Not Found

# 3. Try to delete non-existent user
curl -X DELETE http://localhost:3000/users/999
# Response: 404 Not Found

# 4. Create first user
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "User A", "email": "usera@example.com"}'

# 5. Try duplicate email
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "User B", "email": "usera@example.com"}'
# Response: 400 Bad Request - Email already exists
```

---

## Debugging Tips

### Check Server Logs

```bash
# If using npm run start:dev, you'll see logs in terminal:
🚀 Server is running on: http://localhost:3000
```

### Verify Database Connection

```bash
# Check if PostgreSQL is running
psql -U postgres -d student_db -c "SELECT * FROM users;"
```

### Check Environment Variables

```bash
# Verify .env file exists and has DATABASE_URL
cat .env
```

---

## Notes

- Timestamps (`created_at`) are in ISO 8601 format (UTC)
- All emails must be unique
- User IDs are auto-incremented integers
- Responses are always JSON format
- Invalid IDs must be integers (e.g., `users/1`, not `users/abc`)

---

Happy Testing! 🚀
