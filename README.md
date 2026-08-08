# RentalHub - Rental Home Management System

RentalHub is a full-stack rental home management platform connecting **clients**, **owners**, and **admins**.

## Features

### Authentication & Security
- Register/login with role selection (client/owner)
- 6-digit OTP email verification with expiration and max attempts
- Resend OTP
- JWT-based authentication and protected routes
- bcrypt password hashing
- Forgot/reset password flow
- Role-based authorization middleware
- Rate limiting on auth routes, CORS, Helmet, validation, secure API responses

### Client
- Browse approved rental properties
- Filter and sort properties (search, location, rent range, sort)
- Property details page with specs and images
- Save/remove favorites
- Send enquiries to owners
- View enquiry history
- Manage profile

### Owner
- Owner dashboard stats
- Add properties with multiple image uploads
- Edit/delete properties
- View approval status (pending/approved/rejected)
- View/manage enquiries
- Manage profile

### Admin
- Admin dashboard statistics
- Manage users, clients, owners
- Manage all properties
- Review pending properties and approve/reject
- Delete inappropriate properties
- Activate/deactivate users
- View enquiries

### Data Model
Mongoose models:
- `User`
- `Property`
- `Enquiry`
- `Favorite`
- `OTPVerification`

Indexes are included for frequently queried fields (`location`, `rent`, `propertyType`, `bedrooms`, role/status fields, and text search).

## Tech Stack
- **Frontend:** React + Vite + Tailwind CSS + React Router + Axios + React Hot Toast
- **Backend:** Node.js + Express + MongoDB + Mongoose
- **Auth:** JWT + bcrypt
- **Email:** Nodemailer (with dev console fallback)
- **Images:** Cloudinary (with development placeholder fallback)

## Folder Structure

```text
client/
  src/
    components/
    pages/
    layouts/
    context/
    services/
    utils/
server/
  src/
    config/
    controllers/
    middleware/
    models/
    routes/
    services/
    scripts/
    tests/
```

## API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/verify-otp`
- `POST /api/auth/resend-otp`
- `POST /api/auth/login`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`
- `POST /api/auth/logout`

### Properties
- `GET /api/properties`
- `GET /api/properties/:id`
- `POST /api/properties`
- `PUT /api/properties/:id`
- `DELETE /api/properties/:id`

### Owner
- `GET /api/owner/properties`
- `GET /api/owner/enquiries`

### Enquiries
- `POST /api/enquiries`
- `GET /api/enquiries`
- `PUT /api/enquiries/:id`

### Favorites
- `POST /api/favorites/:propertyId`
- `DELETE /api/favorites/:propertyId`
- `GET /api/favorites`

### Admin
- `GET /api/admin/dashboard`
- `GET /api/admin/users`
- `GET /api/admin/clients`
- `GET /api/admin/owners`
- `GET /api/admin/properties`
- `GET /api/admin/properties/pending`
- `PUT /api/admin/properties/:id/approve`
- `PUT /api/admin/properties/:id/reject`
- `DELETE /api/admin/properties/:id`
- `PUT /api/admin/users/:id/status`
- `GET /api/admin/enquiries`

## Environment Variables

### Backend (`server/.env`)
Copy `server/.env.example` to `server/.env` and set values:
- MongoDB (`MONGO_URI`)
- JWT (`JWT_SECRET`)
- Optional SMTP for OTP emails
- Optional Cloudinary credentials

### Frontend (`client/.env`)
Copy `client/.env.example` to `client/.env` and set:
- `VITE_API_URL=http://localhost:5000/api`

## Installation & Development

```bash
# install dependencies
cd client && npm install
cd ../server && npm install

# run backend
cd server
npm run dev

# run frontend (new terminal)
cd client
npm run dev
```

## Database Seed

```bash
cd server
npm run seed
```

This creates:
- 1 admin
- sample clients
- sample owners
- 10 sample properties
- sample enquiries

Default dev admin credentials (change before production):
- Email: `admin@rentalhub.dev`
- Password: `Admin@123`

## Testing

```bash
cd server
npm test
```

Includes integration test for register → OTP verify → login flow.

## Deployment Notes
- Never commit real secrets (`.env` is ignored)
- Use production CORS origins
- Set strong JWT/SMTP/Cloudinary credentials
- Replace dev placeholder images with cloud storage assets
- Change seeded default credentials in production

## Security Notes
- JWT auth, password hashing, role checks
- Input validation and centralized error handling
- Auth route rate limiting
- No secret keys exposed to frontend

