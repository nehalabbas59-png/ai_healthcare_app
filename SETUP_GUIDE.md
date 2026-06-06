# MediAI - Full Stack Authentication Setup Guide

## Project Overview

Complete full-stack healthcare application with:
- **Frontend**: React 19 with React Router, Vite, modern authentication UI
- **Backend**: Node.js + Express + MongoDB with JWT-based authentication
- **Auth Flow**: Sign up → OTP verification → Sign in

## Quick Start (5 minutes)

### Backend Setup

1. **Navigate to backend**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Start MongoDB** (if running locally)
   ```bash
   mongod
   ```

5. **Run server**
   ```bash
   npm run dev
   ```
   Server runs at: `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend** (in another terminal)
   ```bash
   cd frontend
   ```

2. **Install dependencies** (if not done)
   ```bash
   npm install
   ```

3. **Start dev server**
   ```bash
   npm run dev
   ```
   Frontend runs at: `http://localhost:5173`

## API Endpoints

### Sign Up
```
POST /api/auth/signup
Body: { name, email, password }
Response: { message, email, otpCode (dev only) }
```

### Verify OTP
```
POST /api/auth/verify-otp
Body: { email, code }
Response: { message, token, user }
```

### Sign In
```
POST /api/auth/signin
Body: { email, password }
Response: { message, token, user }
```

### Resend OTP
```
POST /api/auth/resend-otp
Body: { email }
Response: { message, otpCode (dev only) }
```

## Testing the Flow

1. **Open browser** → `http://localhost:5173/signup`

2. **Register new user**
   - Name: "John Doe"
   - Email: "john@example.com"
   - Password: "TestPass123!"
   - Check backend console for OTP code

3. **Enter OTP** on verification page
   - Code appears in backend console (development mode)

4. **Auto-redirects to home** after verification

5. **Sign in page** → `http://localhost:5173/signin`
   - Use registered email & password
   - Shows user name in sidebar

## Frontend Components

### Pages
- `SignUpPage.jsx` - Registration form
- `SignInPage.jsx` - Login form
- `OtpVerificationPage.jsx` - OTP entry
- `Dashboard.jsx` - Home page (shows username)

### Context
- `AuthContext.jsx` - Global auth state (user, token, methods)
  - `signUp()` - Register user
  - `signIn()` - Login user
  - `verifyOTP()` - Verify email
  - `signOut()` - Logout

### Utilities
- `api.js` - API client for backend calls
- `maskEmail.js` - Email masking utility
- `auth.js` (hooks) - OTP timer hook

### Components
- `AuthLayout` - Page wrapper
- `AuthInput` - Text input field
- `PasswordInput` - Password with show/hide toggle
- `OtpInput` - 6 OTP input boxes
- `GradientButton` - Primary button
- `SocialLoginButton` - Google login placeholder

## Backend Structure

### Models
- `User.js` - User schema with password hashing
- `OTP.js` - OTP schema with auto-expiry

### Controllers
- `authController.js` - Auth business logic
  - `signUp()` - Create user, generate OTP
  - `signIn()` - Validate credentials, return JWT
  - `verifyOTP()` - Verify code, mark user verified
  - `resendOTP()` - Generate new OTP
  - `getMe()` - Get current user (protected)

### Routes
- `authRoutes.js` - API route definitions

### Middleware
- `auth.js` - JWT verification, protected routes

### Utils
- `auth.js` - JWT, OTP generation, validation helpers

### Config
- `database.js` - MongoDB connection

## Authentication Flow

```
┌─────────────────────────────────────────────────────────────┐
│                     SIGN UP FLOW                             │
├─────────────────────────────────────────────────────────────┤
│ 1. User enters: name, email, password                        │
│ 2. Frontend validates locally                                │
│ 3. SignUpPage sends POST /api/auth/signup                    │
│ 4. Backend:                                                   │
│    - Validates password strength                             │
│    - Creates User (isVerified: false)                        │
│    - Generates 6-digit OTP                                   │
│    - Sends OTP to email (logged in dev)                      │
│ 5. Frontend navigates to /verify with email                  │
│ 6. User enters OTP from email/console                        │
│ 7. Resend button available after 45 seconds                  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    OTP VERIFY FLOW                           │
├─────────────────────────────────────────────────────────────┤
│ 1. User enters 6-digit code                                  │
│ 2. OtpVerificationPage sends POST /api/auth/verify-otp       │
│ 3. Backend:                                                   │
│    - Finds OTP record                                        │
│    - Validates code (checks expiry, attempts)               │
│    - Marks user as verified (isVerified: true)              │
│    - Generates JWT token                                     │
│ 4. Frontend stores token in localStorage                     │
│ 5. Frontend stores user data in localStorage                 │
│ 6. Frontend redirects to / (home)                            │
│ 7. User stays logged in on page refresh                      │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    SIGN IN FLOW                              │
├─────────────────────────────────────────────────────────────┤
│ 1. User enters: email, password                              │
│ 2. SignInPage sends POST /api/auth/signin                    │
│ 3. Backend:                                                   │
│    - Finds user by email                                     │
│    - Checks user is verified                                 │
│    - Compares password hash                                  │
│    - Generates JWT token on match                            │
│ 4. Frontend stores token & user in localStorage              │
│ 5. Frontend redirects to home                                │
│ 6. Sidebar shows user name & email                           │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    GUEST vs AUTHENTICATED                    │
├─────────────────────────────────────────────────────────────┤
│ GUEST (no token):                                            │
│ - Dashboard: "Good morning, User"                            │
│ - Sidebar: "Guest User" card with Sign In / Create Account   │
│                                                              │
│ AUTHENTICATED (has token):                                   │
│ - Dashboard: "Good morning, [User Name]"                     │
│ - Sidebar: User profile with name, email, logout button     │
│ - Click profile to sign out                                  │
└─────────────────────────────────────────────────────────────┘
```

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mediAI
JWT_SECRET=super-secret-key
JWT_EXPIRE=7d
BCRYPT_ROUNDS=10
OTP_EXPIRE_MINUTES=10
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## Data Models

### User
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  isVerified: Boolean,
  verifiedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### OTP
```javascript
{
  _id: ObjectId,
  email: String,
  code: String (6 digits),
  expiresAt: Date (10 mins),
  attempts: Number (max 5),
  verified: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Error Handling

All responses include:
```json
{
  "message": "Human readable message",
  "error": "Technical details (dev mode only)"
}
```

Status codes:
- `200/201` - Success
- `400` - Bad request (validation error)
- `401` - Unauthorized (invalid credentials)
- `403` - Forbidden (not verified)
- `404` - Not found
- `409` - Conflict (email exists)
- `500` - Server error

## Production Deployment

### Before going live:

1. **Backend**
   - Set `NODE_ENV=production`
   - Change `JWT_SECRET` to random string (128+ chars)
   - Use MongoDB Atlas or managed service
   - Set up email service (SendGrid, AWS SES, etc.)
   - Enable HTTPS
   - Add rate limiting
   - Add request validation
   - Add error tracking (Sentry)

2. **Frontend**
   - Build for production: `npm run build`
   - Set `REACT_APP_API_URL` to production backend URL
   - Deploy to Vercel, Netlify, or AWS
   - Set up analytics
   - Add error tracking

3. **Database**
   - Enable authentication
   - Create indexes for email
   - Set up backups
   - Monitor performance

## Troubleshooting

### Backend won't connect to MongoDB
- Ensure MongoDB is running: `mongod`
- Check `MONGODB_URI` in .env
- For MongoDB Atlas, add IP to whitelist

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check CORS is enabled (it is in server.js)
- Open browser DevTools Network tab to see errors
- Check backend console for request logs

### OTP not working
- Check backend console for OTP code (dev mode)
- Ensure OTP hasn't expired (10 mins)
- Max 5 wrong attempts per code
- Resend generates new code

### User stays logged out after refresh
- Check browser localStorage (DevTools > Application)
- Ensure token is being saved
- Verify JWT_SECRET is consistent

### Password validation failing
- Must have 8+ chars, uppercase, lowercase, number, special char
- Example: `TestPass123!`

## API Testing

### Using cURL

```bash
# Sign up
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "TestPass123!"
  }'

# Verify OTP
curl -X POST http://localhost:5000/api/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "code": "123456"
  }'

# Sign in
curl -X POST http://localhost:5000/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "TestPass123!"
  }'

# Get user (protected)
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer {token_from_signin}"
```

### Using Postman
1. Create collection "MediAI Auth"
2. Add requests for each endpoint
3. Use environment variables for token
4. Save responses for reference

## Next Steps

1. ✓ Authentication system complete
2. ✓ Frontend forms with validation
3. ✓ Backend API with JWT
4. ✓ OTP email verification flow
5. ✓ localStorage persistence

Suggested additions:
- [ ] Email sending service integration
- [ ] Password reset flow
- [ ] User profile edit
- [ ] Password change
- [ ] Two-factor authentication
- [ ] Social OAuth login
- [ ] Session management
- [ ] Activity logging

## Support

Check logs:
- **Backend**: Terminal running `npm run dev`
- **Frontend**: Browser DevTools Console & Network
- **Database**: MongoDB Compass or Atlas dashboard

For issues:
1. Check error messages in frontend/backend
2. Verify environment variables
3. Ensure services are running
4. Check database connection
5. Review API response codes
