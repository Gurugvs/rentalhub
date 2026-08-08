# 🏡 RentalHub - Tamil Nadu Rental Home Management System (MERN Stack)

A complete, modern, responsive, and production-ready **Rental Home Management System** specialized for **Tamil Nadu, India** (Chennai, Coimbatore, Madurai, Tiruchirappalli, Salem, Tirunelveli, Vellore, Hosur, Ooty, and more) built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js), **Tailwind CSS**, **Chart.js**, **JWT RBAC** (Admin, Owner, Client), **Email OTP Verification** (Nodemailer), and **Cloudinary** media storage with an **Airbnb-inspired interface**.

---

## 🌟 Key Highlights & Features

### 🔐 1. Authentication & Security Module
- **Role-Based Access Control (RBAC)** for 3 distinct roles:
  1. **Admin**: Executive management, moderation, user suspension, and Chart.js analytics.
  2. **Owner**: Listing creation, media uploads, pricing, and tenant inquiry approval.
  3. **Client (Tenant)**: Property exploration, filters, wishlist, and instant visit booking.
- **6-Digit Email OTP Verification** powered by Nodemailer (expires in 10 minutes, rate-limited with attempt lockouts).
- **Forgot Password & Reset Flow** with email OTP verification.
- **Bcrypt Password Hashing** (10 salt rounds) and JWT authentication with protected routes.
- **Auto-Fill Demo Logins** on the login page for rapid 1-click evaluation of all three roles.

### 🏠 2. Property Management & Discovery (Tamil Nadu Focus)
- **Multi-Photo Mosaic Gallery** with full-screen lightbox modal.
- **Interactive Multi-Filter Engine**:
  - Keyword & locality search (OMR IT Expressway, Anna Nagar, Besant Nagar, RS Puram, KK Nagar, etc.)
  - City dropdown (Chennai, Coimbatore, Madurai, Tiruchirappalli, Salem, Tirunelveli, Vellore, Hosur, Ooty, etc.)
  - BHK chips (1 RK, 1 BHK, 2 BHK, 3 BHK, 4 BHK, 5+ BHK)
  - Property Type (Apartment, Villa, Studio, Penthouse, Duplex, Independent House)
  - Furnished status (Fully, Semi, Unfurnished)
  - Price range slider (₹10,000 - ₹1,50,000+)
  - Amenities checklist (Wi-Fi, AC, Lift, CCTV, Gym, Pool, Kaveri/Borewell Water, Power Backup, Pet Friendly)
  - Sorting (Recently Added, Rent: Low to High, Rent: High to Low, Most Popular)
- **Detailed Specifications**: Bedrooms, ensuite bathrooms, super area (sq.ft), parking types, and maintenance fees.
- **Virtual Tours & Video Walkthroughs**: Support for MP4/WebM video players and 360° Matterport links.
- **Interactive Location Preview**: Google Maps directions link, coordinate tags, and transit/dining highlights.
- **Wishlist / Favorites System**: Instant toggle with heart animations.

### 📅 3. House Visit & Inquiry System
- Tenants schedule preferred house visit dates with direct notes to the property owner.
- Owners view pending visit requests and can **Accept**, **Decline**, or add private confirmation notes.
- Tenants receive live status updates (`pending` ➔ `accepted` / `rejected`) along with verified owner phone numbers.

### 📊 4. Admin Executive Portal & Analytics
- **Chart.js Visualizations**:
  - **Line Chart**: 6-month monthly tenant inquiry and listing growth trajectory.
  - **Doughnut Chart**: Available vs. Rented inventory status distribution.
- **User Moderation**: View all owners and clients, inspect property counts, toggle account suspension, or cascade-delete records.
- **Property Moderation**: Review pending property submissions, approve or reject with custom feedback.

### 🌓 5. Light & Dark Mode
- Full system-wide theme switcher with persistence in `localStorage`.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, Tailwind CSS, React Router v6, Axios, Lucide React, Chart.js, react-chartjs-2 |
| **Backend** | Node.js, Express.js, Mongoose ODM, JSON Web Tokens (JWT), Bcrypt.js, Helmet, Morgan, Express Rate Limit |
| **Database** | MongoDB Atlas / Local MongoDB |
| **Media & Storage** | Cloudinary, Multer, Multer-Storage-Cloudinary (with local disk storage fallback) |
| **Email Service** | Nodemailer (Gmail SMTP or dev console logger fallback) |

---

## 📂 Project Structure

```
rental-home-management-system/
├── package.json                 # Monorepo scripts (run server & client)
├── README.md
├── server/                      # Express.js Backend
│   ├── .env                     # Environment variables
│   ├── package.json
│   ├── uploads/                 # Static media uploads directory
│   └── src/
│       ├── server.js            # Main Express entrypoint
│       ├── seed.js              # Database seeder with realistic homes & users
│       ├── config/
│       │   ├── db.js            # MongoDB connection
│       │   └── cloudinary.js    # Cloudinary & Multer configuration
│       ├── controllers/
│       │   ├── authController.js
│       │   ├── propertyController.js
│       │   ├── inquiryController.js
│       │   ├── favoriteController.js
│       │   └── adminController.js
│       ├── middleware/
│       │   ├── auth.js          # JWT verification & RBAC
│       │   └── errorHandler.js  # Global error handling
│       ├── models/
│       │   ├── User.js
│       │   ├── Property.js
│       │   ├── Inquiry.js
│       │   └── Favorite.js
│       ├── routes/
│       │   ├── authRoutes.js
│       │   ├── propertyRoutes.js
│       │   ├── inquiryRoutes.js
│       │   ├── favoriteRoutes.js
│       │   └── adminRoutes.js
│       └── utils/
│           ├── otpGenerator.js  # 6-digit numeric OTP generator
│           └── sendEmail.js     # Nodemailer HTML template with console fallback
│
└── client/                      # React.js + Vite Frontend
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── src/
        ├── App.jsx              # Routes & Protected Routes
        ├── main.jsx
        ├── index.css
        ├── context/
        │   ├── AuthContext.jsx   # RBAC and OTP state
        │   ├── ThemeContext.jsx  # Dark/Light mode
        │   └── ToastContext.jsx  # Toast notifications
        ├── services/
        │   └── api.js           # Axios instance with interceptors
        ├── components/
        │   ├── common/
        │   │   ├── Navbar.jsx
        │   │   ├── Footer.jsx
        │   │   ├── Modal.jsx
        │   │   └── ProtectedRoute.jsx
        │   └── property/
        │       ├── PropertyCard.jsx
        │       ├── PropertyGallery.jsx
        │       ├── InquiryModal.jsx
        │       └── MapLocation.jsx
        └── pages/
            ├── public/
            │   ├── HomePage.jsx
            │   ├── ExplorePage.jsx
            │   └── PropertyDetailsPage.jsx
            ├── auth/
            │   ├── LoginPage.jsx
            │   ├── RegisterPage.jsx
            │   ├── VerifyOtpPage.jsx
            │   ├── ForgotPasswordPage.jsx
            │   └── ResetPasswordPage.jsx
            ├── client/
            │   ├── ClientDashboard.jsx
            │   ├── ClientFavoritesPage.jsx
            │   └── ClientInquiriesPage.jsx
            ├── owner/
            │   ├── OwnerDashboard.jsx
            │   ├── MyPropertiesPage.jsx
            │   ├── AddEditPropertyPage.jsx
            │   └── OwnerInquiriesPage.jsx
            └── admin/
                ├── AdminDashboard.jsx
                ├── ManageOwnersPage.jsx
                ├── ManageClientsPage.jsx
                └── ManagePropertiesPage.jsx
```

---

## ⚡ Quick Start Guide

### 1. Prerequisites
- **Node.js**: v18+ or v24+
- **MongoDB**: Local MongoDB or MongoDB Atlas connection string.

### 2. Install Dependencies
```bash
# In the root folder:
cd server && npm install
cd ../client && npm install
```

### 3. Database Seeding (Populate Admin, Owners, Clients, and Sample Homes)
```bash
cd server
npm run seed
```
> **Seed Credentials Created:**
> - 👑 **Admin**: `admin@rentalhub.com` / `password123`
> - 🏡 **Owner**: `owner@rentalhub.com` / `password123`
> - 🏡 **Owner 2**: `owner2@rentalhub.com` / `password123`
> - 👤 **Client (Tenant)**: `client@rentalhub.com` / `password123`

### 4. Start the Application
```bash
# Terminal 1: Backend Server (Port 5000)
cd server
npm run dev

# Terminal 2: Frontend Client (Port 5173)
cd client
npm run dev
```

Visit **`http://localhost:5173`** in your browser!

---

## 🌐 REST API Reference

### Authentication (`/api/auth`)
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register new owner/client & send 6-digit OTP | Public |
| `POST` | `/api/auth/verify-otp` | Verify email OTP & activate account | Public |
| `POST` | `/api/auth/send-otp` | Resend 6-digit OTP with rate limiting | Public |
| `POST` | `/api/auth/login` | Authenticate user & return JWT token | Public |
| `POST` | `/api/auth/forgot-password` | Send password reset OTP to email | Public |
| `POST` | `/api/auth/reset-password` | Verify OTP & update hashed password | Public |
| `GET` | `/api/auth/me` | Get currently authenticated profile | Private |
| `PUT` | `/api/auth/profile` | Update profile information | Private |

### Properties (`/api/properties`)
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/properties` | Search & filter properties with pagination | Public |
| `GET` | `/api/properties/featured` | Get curated featured homes | Public |
| `GET` | `/api/properties/latest` | Get newest approved properties | Public |
| `GET` | `/api/properties/:id` | Get single property with owner details | Public |
| `POST` | `/api/properties` | Create new listing with media uploads | Owner / Admin |
| `PUT` | `/api/properties/:id` | Edit property details & specs | Owner / Admin |
| `DELETE` | `/api/properties/:id` | Delete property & clean up favorites | Owner / Admin |
| `PATCH` | `/api/properties/:id/status`| Update status (`available`/`reserved`/`rented`) | Owner / Admin |
| `GET` | `/api/properties/owner/my-properties` | Get logged-in owner's portfolio | Owner |

### Inquiries & Visits (`/api/inquiries`)
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/inquiries` | Client books house visit / sends inquiry | Client / Admin |
| `GET` | `/api/inquiries/owner` | Owner retrieves inquiries for their homes | Owner / Admin |
| `GET` | `/api/inquiries/client` | Tenant lists all their submitted visits | Client |
| `PATCH` | `/api/inquiries/:id/status`| Owner accepts/rejects visit request | Owner / Admin |

### Wishlists / Favorites (`/api/favorites`)
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/favorites/:propertyId` | Toggle property save status | Client |
| `GET` | `/api/favorites` | List all saved wishlist properties | Client |

### Admin Moderation (`/api/admin`)
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/admin/dashboard` | KPI analytics & monthly growth trajectories | Admin |
| `GET` | `/api/admin/users` | List and search owners and clients | Admin |
| `PATCH` | `/api/admin/users/:id/suspend` | Suspend or reactivate user account | Admin |
| `DELETE` | `/api/admin/users/:id` | Cascade-delete user and their properties | Admin |
| `GET` | `/api/admin/properties` | Moderation view of all property submissions | Admin |
| `PATCH` | `/api/admin/properties/:id/approval` | Approve or reject property listing | Admin |

---

## 🚀 Deployment Instructions

### 1. Backend on Render
1. Connect repository on **Render.com** and create a **Web Service**.
2. Root Directory: `server`.
3. Build Command: `npm install`.
4. Start Command: `npm run start`.
5. Environment Variables:
   - `NODE_ENV=production`
   - `PORT=10000`
   - `MONGO_URI=<Your MongoDB Atlas Connection String>`
   - `JWT_SECRET=<Your Secret Key>`
   - `CLOUDINARY_CLOUD_NAME=<Cloudinary Name>`
   - `CLOUDINARY_API_KEY=<Cloudinary API Key>`
   - `CLOUDINARY_API_SECRET=<Cloudinary Secret>`
   - `EMAIL_USER=<Your Gmail ID>`
   - `EMAIL_PASS=<Your Gmail App Password>`
   - `CLIENT_URL=<Your Vercel URL>`

### 2. Frontend on Vercel
1. Import repository on **Vercel.com**.
2. Root Directory: `client`.
3. Framework Preset: **Vite**.
4. Build Command: `npm run build`.
5. Output Directory: `dist`.
6. Environment Variables:
   - `VITE_API_URL=https://<your-render-backend>.onrender.com/api`

---

## 📄 License
MIT License © 2026 RentalHub Technologies.
