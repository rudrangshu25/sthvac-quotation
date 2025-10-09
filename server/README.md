# ST HVAC Employee Authentication API

A secure employee authentication system built with Node.js, Express, TypeScript, and MongoDB.

## Features

- ✅ Employee registration
- ✅ Employee login with JWT authentication
- ✅ Password hashing with bcrypt
- ✅ Protected routes with middleware
- ✅ Role-based authorization (admin, manager, technician, employee)
- ✅ Password update functionality
- ✅ MongoDB database integration
- ✅ TypeScript for type safety

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   cd server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Copy `.env.example` to `.env`
   ```bash
   cp .env.example .env
   ```
   - Update the `.env` file with your configuration:
     - `MONGODB_URI`: Your MongoDB connection string
     - `JWT_SECRET`: A strong secret key for JWT tokens
     - `PORT`: Server port (default: 5000)

4. **Start the server**
   
   Development mode:
   ```bash
   npm run dev
   ```
   
   Production mode:
   ```bash
   npm run build
   npm start
   ```

## API Endpoints

### Authentication Routes

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register new employee | Public* |
| POST | `/api/auth/login` | Login employee | Public |
| GET | `/api/auth/me` | Get current employee | Private |
| PUT | `/api/auth/updatepassword` | Update password | Private |
| POST | `/api/auth/logout` | Logout employee | Private |

*Note: You can protect the register route to allow only admins to create new employees.

## Request Examples

### Register Employee
```json
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "password": "securePassword123",
  "employeeId": "EMP001",
  "role": "technician",
  "department": "HVAC Services",
  "phoneNumber": "+1234567890"
}
```

### Login
```json
POST /api/auth/login
Content-Type: application/json

{
  "email": "john.doe@example.com",
  "password": "securePassword123"
}
```

### Get Current Employee
```
GET /api/auth/me
Authorization: Bearer <your_jwt_token>
```

### Update Password
```json
PUT /api/auth/updatepassword
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "currentPassword": "securePassword123",
  "newPassword": "newSecurePassword456"
}
```

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Login successful",
  "token": "jwt_token_here",
  "employee": {
    "id": "employee_id",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "role": "technician",
    "employeeId": "EMP001",
    "department": "HVAC Services",
    "phoneNumber": "+1234567890",
    "isActive": true
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message here"
}
```

## Employee Roles

- `admin` - Full system access
- `manager` - Management level access
- `technician` - Technical staff access
- `employee` - Basic employee access

## Security Features

- Password hashing using bcrypt
- JWT token-based authentication
- Protected routes with authentication middleware
- Role-based authorization
- Input validation
- Secure password requirements (minimum 6 characters)

## Project Structure

```
server/
├── controllers/
│   └── authController.ts      # Authentication logic
├── middlewares/
│   └── auth.ts                # Authentication & authorization middleware
├── models/
│   └── Employee.ts            # Employee schema
├── routes/
│   └── authRoutes.ts          # API routes
├── server.ts                  # Main server file
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore file
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript configuration
└── README.md                  # This file
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/st-hvac |
| `JWT_SECRET` | Secret key for JWT | - |
| `JWT_EXPIRE` | JWT expiration time | 30d |
| `NODE_ENV` | Environment mode | development |

## Development

- The server uses `nodemon` and `ts-node` for hot reloading during development
- TypeScript is configured for strict type checking
- All routes return consistent JSON responses

## Testing with Postman/Thunder Client

1. Register a new employee
2. Copy the JWT token from the response
3. Use the token in the Authorization header as `Bearer <token>` for protected routes

## License

ISC
