# ST HVAC Authentication API - Testing Guide

## Setup

1. Make sure MongoDB is running on your system
2. Start the server: `npm run dev`
3. The server will run on `http://localhost:5000`

## API Endpoints Testing

### 1. Register Employee

**Endpoint:** `POST http://localhost:5000/api/auth/register`

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john.doe@sthvac.com",
  "password": "password123",
  "employeeId": "EMP001",
  "role": "technician",
  "department": "HVAC Installation",
  "phoneNumber": "+1234567890"
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "message": "Employee registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "employee": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john.doe@sthvac.com",
    "role": "technician",
    "employeeId": "EMP001",
    "department": "HVAC Installation",
    "phoneNumber": "+1234567890",
    "isActive": true
  }
}
```

---

### 2. Login Employee

**Endpoint:** `POST http://localhost:5000/api/auth/login`

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "email": "john.doe@sthvac.com",
  "password": "password123"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "employee": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john.doe@sthvac.com",
    "role": "technician",
    "employeeId": "EMP001",
    "department": "HVAC Installation",
    "phoneNumber": "+1234567890",
    "isActive": true
  }
}
```

---

### 3. Get Current Employee

**Endpoint:** `GET http://localhost:5000/api/auth/me`

**Headers:**
```
Authorization: Bearer <your_jwt_token>
```

**Expected Response (200):**
```json
{
  "success": true,
  "employee": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john.doe@sthvac.com",
    "role": "technician",
    "employeeId": "EMP001",
    "department": "HVAC Installation",
    "phoneNumber": "+1234567890",
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### 4. Update Password

**Endpoint:** `PUT http://localhost:5000/api/auth/updatepassword`

**Headers:**
```
Authorization: Bearer <your_jwt_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "currentPassword": "password123",
  "newPassword": "newPassword456"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Password updated successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### 5. Logout Employee

**Endpoint:** `POST http://localhost:5000/api/auth/logout`

**Headers:**
```
Authorization: Bearer <your_jwt_token>
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

## Error Responses

### Validation Error (400)
```json
{
  "success": false,
  "message": "Please provide all required fields"
}
```

### Unauthorized (401)
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

### Forbidden (403)
```json
{
  "success": false,
  "message": "User role 'employee' is not authorized to access this route"
}
```

### Not Found (404)
```json
{
  "success": false,
  "message": "Employee not found"
}
```

### Server Error (500)
```json
{
  "success": false,
  "message": "Server error during registration",
  "error": "Error details here"
}
```

---

## Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john.doe@sthvac.com",
    "password": "password123",
    "employeeId": "EMP001",
    "role": "technician",
    "department": "HVAC Installation",
    "phoneNumber": "+1234567890"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@sthvac.com",
    "password": "password123"
  }'
```

### Get Current Employee (replace TOKEN with actual token)
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer TOKEN"
```

### Update Password
```bash
curl -X PUT http://localhost:5000/api/auth/updatepassword \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "currentPassword": "password123",
    "newPassword": "newPassword456"
  }'
```

---

## Employee Roles

- **admin**: Full system access, can manage all employees
- **manager**: Can view and manage assigned team members
- **technician**: HVAC technician with field access
- **employee**: Basic employee with limited access

---

## Testing Workflow

1. **Register a new employee** with the `/register` endpoint
2. **Copy the JWT token** from the response
3. **Use the token** in Authorization header for protected routes
4. **Test protected routes** like `/me`, `/updatepassword`, `/logout`
5. **Test invalid credentials** to verify error handling
6. **Test token expiration** by using an old or invalid token

---

## Notes

- All timestamps are in ISO 8601 format
- JWT tokens expire after 30 days by default (configurable in `.env`)
- Passwords are hashed using bcrypt with 10 salt rounds
- The `isActive` flag can be used to deactivate employees without deletion
