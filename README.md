<p align="center">
  <img src="https://img.shields.io/badge/MediBridge-API-667eea?style=for-the-badge&logo=express&logoColor=white" alt="MediBridge API" />
</p>

<h1 align="center">🏥 MediBridge — Backend API Server</h1>

<p align="center">
  A production-grade RESTful API server for an online healthcare appointment and telemedicine platform.<br/>
  Built with <strong>Express 5</strong>, <strong>TypeScript</strong>, <strong>Prisma 7</strong>, <strong>Stripe</strong>, and <strong>Better Auth</strong>.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Express-5.x-000000?style=flat-square&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/Prisma-7.x-2D3748?style=flat-square&logo=prisma&logoColor=white" />
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white" />
  <img src="https://img.shields.io/badge/Stripe-008CDD?style=flat-square&logo=stripe&logoColor=white" />
  <img src="https://img.shields.io/badge/Cloudinary-3448C5?style=flat-square&logo=cloudinary&logoColor=white" />
  <img src="https://img.shields.io/badge/Better_Auth-764ba2?style=flat-square&logoColor=white" />
  <img src="https://img.shields.io/badge/Zod-3E67B1?style=flat-square&logo=zod&logoColor=white" />
</p>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Database Design (ERD)](#-database-design-erd)
- [API Endpoints](#-api-endpoints)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [Project Structure](#-project-structure)
- [Error Handling](#-error-handling)
- [Postman Collection](#-postman-collection)

---

## 🩺 Overview

**MediBridge** is a full-featured online e-medical service platform where patients can find doctors by specialty, book appointments, make secure payments, receive prescriptions, and leave reviews — all through a clean, role-based API.

The backend is designed with a **modular architecture**, featuring separate modules for each domain (Auth, Doctor, Patient, Appointment, Payment, Prescription, Review, etc.), a custom **QueryBuilder** for advanced filtering, searching, sorting, pagination, and field selection, and robust webhook-driven payment processing with automated invoice generation.

---

## ✨ Key Features

### 🔐 Authentication & Authorization
- **Email/Password** registration & login with **email OTP verification** (6-digit, 2-min expiry)
- **Google OAuth 2.0** social login with automatic patient profile creation
- **Better Auth** session management with cookie-based session tokens
- **JWT** access & refresh token rotation
- **Role-based access control (RBAC)** — `SUPER_ADMIN`, `ADMIN`, `DOCTOR`, `PATIENT`
- Password change, forgot password with OTP, and secure logout
- Auto session refresh headers when session is about to expire

### 👨‍⚕️ Doctor Management
- Admin-created doctor profiles with specialties, qualifications, experience, and fees
- Advanced **search** across name, email, qualification, designation, specialty title
- Advanced **filtering** by gender, appointment fee range, experience, specialty, and more
- Dynamic **include/exclude** of related data (appointments, schedules, reviews, prescriptions)
- Soft delete with cascading session cleanup
- Doctor average rating auto-calculated from reviews

### 🗓️ Schedule & Appointment System
- Admins create **time slot schedules** (30-min intervals) across date ranges
- Doctors **pick their available schedules** to form their availability
- Patients **book appointments** by selecting a doctor and an available schedule
- Two booking modes: **Pay Now** (Stripe Checkout redirect) and **Pay Later** (initiate payment separately)
- Appointment status lifecycle: `SCHEDULED` → `INPROGRESS` → `COMPLETED` / `CANCELED`
- **Auto-cancel unpaid appointments** via cron job (every 25 minutes) with schedule release

### 💳 Payment & Invoice System
- **Stripe Checkout** integration for secure card payments (BDT currency)
- **Stripe Webhook** (`/webhook`) with idempotent event processing (`stripeEventId` dedup)
- On successful payment:
  - **Invoice PDF** auto-generated via PDFKit
  - PDF uploaded to **Cloudinary**
  - **Invoice email** sent to patient with PDF attachment via Nodemailer
  - Beautiful HTML email template with payment summary, download link, and next steps

### 📝 Prescription Management
- Doctors **create prescriptions** for their appointments (instructions + follow-up date)
- **Prescription PDF** auto-generated and uploaded to Cloudinary
- **Email notification** sent to patient with PDF attachment
- Doctors can **update** prescriptions (re-generates PDF, deletes old one from Cloudinary)
- Doctors can **delete** prescriptions with Cloudinary cleanup

### ⭐ Review & Rating System
- Patients can **review** only their own paid appointments (1 review per appointment)
- Doctor **average rating** auto-recalculated on create, update, or delete
- Patients can update or delete their own reviews

### 👤 Patient Profile
- Profile update with **photo upload** and **medical report upload** (up to 5 files via Multer + Cloudinary)
- **Patient health data** management (blood group, allergies, diabetes, surgical history, etc.)
- Medical report management with Cloudinary file lifecycle (create/delete)

### 📊 Role-Based Dashboard Stats
- **Super Admin / Admin**: Total users, doctors, patients, appointments, payments, revenue, appointment status pie chart, monthly bar chart
- **Doctor**: Patient count, appointment count, revenue, review count, appointment status distribution
- **Patient**: Appointment count, review count, appointment status distribution

### 🏗️ Advanced Query Engine
- Custom **QueryBuilder** class supporting:
  - Full-text search across direct and nested relation fields
  - Filtering with range operators (`lt`, `gt`, `lte`, `gte`, `equals`, `in`, `notIn`, `contains`, etc.)
  - Nested relation filtering (e.g., `specialties.specialty.title=Cardiology`)
  - Pagination with metadata (`page`, `limit`, `total`, `totalPages`)
  - Sorting by direct and nested fields (e.g., `sortBy=user.name&sortOrder=asc`)
  - Field selection (`fields=id,name,email`)
  - Dynamic include of relations via query params

### 🛡️ Error Handling & Reliability
- Global error handler with Prisma-specific error parsing
- Auto-cleanup of uploaded files on request error (Cloudinary rollback)
- Zod schema validation on all mutation endpoints
- Idempotent webhook processing to prevent duplicate payment handling
- Graceful error logging without breaking payment flows

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Runtime** | Node.js (v24+) |
| **Language** | TypeScript 7 |
| **Framework** | Express 5 |
| **ORM** | Prisma 7 with `@prisma/adapter-pg` (PostgreSQL driver adapter) |
| **Database** | PostgreSQL |
| **Authentication** | Better Auth (session + bearer plugins, email OTP, Google OAuth) |
| **Tokens** | JWT (access + refresh token rotation) |
| **Payments** | Stripe (Checkout Sessions + Webhooks) |
| **File Storage** | Cloudinary (images + PDFs via upload stream) |
| **File Upload** | Multer with `multer-storage-cloudinary` |
| **PDF Generation** | PDFKit |
| **Email** | Nodemailer + EJS templates (Gmail SMTP) |
| **Validation** | Zod |
| **Cron Jobs** | node-cron |
| **Dev Tools** | tsx (watch mode), Prisma Studio |

---

## 🏛️ Architecture

```
Client Request
     │
     ▼
┌──────────────────────────────────────────────────┐
│  Express App (app.ts)                            │
│  ├── POST /webhook  (raw body → Stripe webhook)  │
│  ├── /api/auth/*    (Better Auth handler)         │
│  └── /api/v1/*      (AppRouter)                   │
│       ├── Middleware: CORS, JSON, Cookie Parser   │
│       ├── checkAuth (Session + JWT + RBAC)        │
│       ├── validateRequest (Zod schemas)           │
│       ├── Route → Controller → Service → Prisma  │
│       └── globalErrorHandler                      │
└──────────────────────────────────────────────────┘
     │                              │
     ▼                              ▼
┌──────────┐    ┌──────────────────────────────────┐
│PostgreSQL│    │  External Services                │
│ (Prisma) │    │  ├── Stripe (payments + webhooks) │
└──────────┘    │  ├── Cloudinary (file storage)    │
                │  ├── Gmail SMTP (email delivery)  │
                │  └── Google OAuth (social login)   │
                └──────────────────────────────────┘
```

---

## 🗄️ Database Design (ERD)

The database consists of **17 models** with carefully designed relationships:

```mermaid
erDiagram
    User ||--o| Patient : "has"
    User ||--o| Doctor : "has"
    User ||--o| Admin : "has"
    User ||--o{ Session : "has"
    User ||--o{ Account : "has"

    Doctor ||--o{ DoctorSpecialty : "has"
    Specialty ||--o{ DoctorSpecialty : "belongs to"
    Doctor ||--o{ DoctorSchedules : "picks"
    Schedule ||--o{ DoctorSchedules : "assigned to"

    Patient ||--o{ Appointment : "books"
    Doctor ||--o{ Appointment : "attends"
    Schedule ||--o{ Appointment : "scheduled at"

    Appointment ||--o| Payment : "has"
    Appointment ||--o| Prescription : "receives"
    Appointment ||--o| Review : "reviewed by"

    Patient ||--o{ Prescription : "receives"
    Doctor ||--o{ Prescription : "writes"

    Patient ||--o{ Review : "gives"
    Doctor ||--o{ Review : "receives"

    Patient ||--o{ MedicalReport : "uploads"
    Patient ||--o| PatientHealthData : "has"
```

> 📄 The full database ERD file (draw.io) is available at [`docs/MediBridge-DB-ERD.drawio`](docs/MediBridge-DB-ERD.drawio). Open it at [app.diagrams.net](https://app.diagrams.net) to view the complete schema with field types and constraints.

---

## 🔌 API Endpoints

Base URL: `http://localhost:5000/api/v1`

### Auth (`/auth`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/register` | Public | Register a new patient |
| `POST` | `/login` | Public | Login with email/password |
| `GET` | `/get-me` | All Roles | Get current user profile |
| `POST` | `/refresh-token` | Public | Refresh access token |
| `POST` | `/change-password` | All Roles | Change password |
| `POST` | `/logout` | All Roles | Logout and clear session |
| `POST` | `/verify-email` | Public | Verify email with OTP |
| `POST` | `/forget-password` | Public | Request password reset OTP |
| `POST` | `/reset-password` | Public | Reset password with OTP |
| `GET` | `/login/google` | Public | Initiate Google OAuth flow |
| `GET` | `/google/success` | Public | Google OAuth callback |

### Users (`/users`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/create-doctor` | Public | Create a new doctor profile |

### Doctors (`/doctors`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/` | Public | Get all doctors (search, filter, paginate) |
| `GET` | `/:id` | Admin | Get doctor by ID |
| `PATCH` | `/:id` | Admin | Update doctor profile & specialties |
| `DELETE` | `/:id` | Admin | Soft delete doctor |

### Patients (`/patients`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `PATCH` | `/update-my-profile` | Patient | Update profile, health data, medical reports |

### Admins (`/admins`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/` | Admin | Get all admins |
| `GET` | `/:id` | Admin | Get admin by ID |
| `PATCH` | `/:id` | Super Admin | Update admin |
| `DELETE` | `/:id` | Super Admin | Delete admin |
| `PATCH` | `/change-user-status` | Admin | Block/unblock user |
| `PATCH` | `/change-user-role` | Super Admin | Change user role |

### Specialties (`/specialties`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/` | Public | Create specialty (with icon upload) |
| `GET` | `/` | Admin | Get all specialties |
| `GET` | `/:id` | Public | Get specialty by ID |
| `PUT` | `/:id` | Public | Update specialty |
| `DELETE` | `/:id` | Public | Delete specialty |

### Schedules (`/schedules`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/` | Admin | Create schedule time slots |
| `GET` | `/` | Admin, Doctor | Get all schedules |
| `GET` | `/:id` | Admin, Doctor | Get schedule by ID |
| `PATCH` | `/:id` | Admin | Update schedule |
| `DELETE` | `/:id` | Admin | Delete schedule |

### Doctor Schedules (`/doctor-schedules`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/create-my-doctor-schedule` | Doctor | Select available schedules |
| `GET` | `/my-doctor-schedules` | Doctor | Get my schedules |
| `GET` | `/` | Admin | Get all doctor schedules |
| `GET` | `/:doctorId/schedule/:scheduleId` | Admin | Get specific doctor schedule |
| `PATCH` | `/update-my-doctor-schedule` | Doctor | Update my schedule |
| `DELETE` | `/delete-my-doctor-schedule/:id` | Doctor | Remove my schedule |

### Appointments (`/appointments`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/book-appointment` | Patient | Book appointment (Pay Now via Stripe) |
| `POST` | `/book-appointment-with-pay-later` | Patient | Book appointment (Pay Later) |
| `POST` | `/initiate-payment/:id` | Patient | Initiate payment for existing appointment |
| `GET` | `/my-appointments` | Patient, Doctor | Get my appointments |
| `GET` | `/my-single-appointment/:id` | Patient, Doctor | Get single appointment details |
| `GET` | `/all-appointments` | Admin | Get all appointments |
| `PATCH` | `/change-appointment-status/:id` | All Roles | Update appointment status |

### Prescriptions (`/prescriptions`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/` | Doctor | Create prescription (auto-generates PDF + email) |
| `GET` | `/` | Admin | Get all prescriptions |
| `GET` | `/my-prescriptions` | Patient, Doctor | Get my prescriptions |
| `PATCH` | `/:id` | Doctor | Update prescription |
| `DELETE` | `/:id` | Doctor | Delete prescription |

### Reviews (`/reviews`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/` | Patient | Give review for appointment |
| `GET` | `/` | Public | Get all reviews |
| `GET` | `/my-reviews` | Patient, Doctor | Get my reviews |
| `PATCH` | `/:id` | Patient | Update my review |
| `DELETE` | `/:id` | Patient | Delete my review |

### Payments (`/payments`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| — | — | — | Payments are processed via Stripe webhooks |

### Dashboard Stats (`/stats`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/` | All Roles | Get role-specific dashboard statistics |

### Stripe Webhook
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/webhook` | Stripe webhook handler (outside `/api/v1`, receives raw body) |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v24+ (recommended: use [nvm](https://github.com/coreybutler/nvm-windows) on Windows)
- **PostgreSQL** database (local or cloud — e.g., [Neon](https://neon.tech), [Supabase](https://supabase.com))
- **Stripe CLI** — [Install](https://docs.stripe.com/stripe-cli) (required for local webhook testing)
- **Cloudinary** account — [Sign up](https://cloudinary.com)
- **Gmail App Password** — [Generate](https://myaccount.google.com/apppasswords) (for SMTP email)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/MediBridge.git
cd MediBridge/server

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env with your credentials (see Environment Variables section below)

# 4. Generate Prisma client
npm run generate

# 5. Run database migrations
npm run migrate

# 6. Start the development server
npm run dev
```

The server will start at `http://localhost:5000`.

### Setting Up Stripe Webhooks (Local Development)

To receive payment events locally, you need to run the Stripe CLI listener in a **separate terminal**:

```bash
# Terminal 2 — Forward Stripe events to your local server
npm run stripe:webhook
```

> ⚠️ **Important:** The `stripe listen` command outputs a webhook signing secret (`whsec_...`). Make sure your `.env` file's `STRIPE_WEBHOOK_SECRET` matches this value.

### Verify Setup

```bash
# Server should respond with:
curl http://localhost:5000
# → "Hello, TypeScript + Express!"
```

---

## 🔑 Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# ─── Server ───────────────────────────────────────
NODE_ENV=development
PORT=5000

# ─── Database ─────────────────────────────────────
DATABASE_URL=postgresql://username:password@host:5432/medibridge

# ─── Better Auth ──────────────────────────────────
BETTER_AUTH_SECRET=your-better-auth-secret
BETTER_AUTH_URL=http://localhost:5000

# ─── JWT Tokens ───────────────────────────────────
ACCESS_TOKEN_SECRET=your-access-token-secret
REFRESH_TOKEN_SECRET=your-refresh-token-secret
ACCESS_TOKEN_EXPIRES_IN=1d
REFRESH_TOKEN_EXPIRES_IN=30d

# ─── Email (Gmail SMTP) ──────────────────────────
EMAIL_SENDER_SMTP_USER=your-email@gmail.com
EMAIL_SENDER_SMTP_PASSWORD=your-gmail-app-password
EMAIL_SENDER_SMTP_HOST=smtp.gmail.com
EMAIL_SENDER_SMTP_PORT=465
EMAIL_SENDER_SMTP_FROM=your-email@gmail.com

# ─── Google OAuth ─────────────────────────────────
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/callback/google

# ─── Frontend ─────────────────────────────────────
FRONTEND_URL=http://localhost:3000

# ─── Cloudinary ───────────────────────────────────
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# ─── Stripe ───────────────────────────────────────
STRIPE_SECRET_KEY=sk_test_your-stripe-secret-key
STRIPE_WEBHOOK_SECRET=whsec_your-webhook-signing-secret

# ─── Super Admin Seed ─────────────────────────────
SUPER_ADMIN_EMAIL=admin@medibridge.com
SUPER_ADMIN_PASSWORD=your-super-admin-password
```

---

## 📜 Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `npm run dev` | Start dev server with hot reload (tsx watch) |
| `build` | `npm run build` | Compile TypeScript to JavaScript |
| `start` | `npm start` | Run the production build |
| `migrate` | `npm run migrate` | Run Prisma database migrations |
| `generate` | `npm run generate` | Generate Prisma client |
| `studio` | `npm run studio` | Open Prisma Studio (database GUI) |
| `stripe:webhook` | `npm run stripe:webhook` | Start Stripe CLI webhook listener |

---

## 📂 Project Structure

```
server/
├── prisma/
│   ├── schema/                    # Multi-file Prisma schema
│   │   ├── schema.prisma          # Generator & datasource config
│   │   ├── enums.prisma           # Role, UserStatus, Gender, BloodGroup, etc.
│   │   ├── auth.prisma            # User, Session, Account, Verification
│   │   ├── doctor.prisma          # Doctor model
│   │   ├── patient.prisma         # Patient model
│   │   ├── admin.prisma           # Admin model
│   │   ├── specialty.prisma       # Specialty, DoctorSpecialty
│   │   ├── schedule.prisma        # Schedule, DoctorSchedules
│   │   ├── appoinment.prisma      # Appointment model
│   │   ├── payment.prisma         # Payment model
│   │   ├── prescription.prisma    # Prescription model
│   │   ├── review.prisma          # Review model
│   │   ├── medicalReport.prisma   # MedicalReport model
│   │   └── patientHealthData.prisma # PatientHealthData model
│   └── migrations/                # Database migration history
├── docs/
│   └── MediBridge-DB-ERD.drawio   # Database ERD diagram (draw.io)
├── src/
│   ├── app.ts                     # Express app setup, middleware, routes
│   ├── server.ts                  # Server bootstrap & Super Admin seed
│   ├── app/
│   │   ├── config/
│   │   │   ├── envConfig.ts       # Environment variable validation & typing
│   │   │   ├── cloudinary.config.ts # Cloudinary upload/delete helpers
│   │   │   ├── multer.config.ts   # Multer + Cloudinary storage config
│   │   │   └── stripe.config.ts   # Stripe client initialization
│   │   ├── errorHelpers/
│   │   │   ├── AppError.ts        # Custom error class
│   │   │   └── handlePrismaErrors.ts # Prisma error parser
│   │   ├── interface/             # Shared TypeScript interfaces
│   │   ├── lib/
│   │   │   ├── auth.ts            # Better Auth configuration
│   │   │   └── prisma.ts          # Prisma client with pg adapter
│   │   ├── middleware/
│   │   │   ├── checkAuth.ts       # Session + JWT + RBAC middleware
│   │   │   ├── globalErrorHandler.ts # Global error handler
│   │   │   ├── notFound.ts        # 404 handler
│   │   │   └── validateRequest.ts # Zod validation middleware
│   │   ├── modules/
│   │   │   ├── admin/             # Admin CRUD
│   │   │   ├── appointment/       # Booking, Pay Now, Pay Later, Cancel
│   │   │   ├── auth/              # Register, Login, OAuth, OTP, Tokens
│   │   │   ├── doctor/            # Doctor CRUD with QueryBuilder
│   │   │   ├── doctorSchedule/    # Doctor availability management
│   │   │   ├── patient/           # Profile, health data, medical reports
│   │   │   ├── payment/           # Stripe webhook handler, invoice PDF
│   │   │   ├── prescription/      # Prescription CRUD with PDF generation
│   │   │   ├── review/            # Review CRUD with auto-rating calc
│   │   │   ├── schedule/          # Time slot generation (30-min intervals)
│   │   │   ├── specialty/         # Specialty CRUD with icon upload
│   │   │   ├── stats/             # Role-based dashboard analytics
│   │   │   └── user/              # Doctor account creation
│   │   ├── router/
│   │   │   └── index.ts           # Central route registry
│   │   ├── shared/
│   │   │   ├── catchAsync.ts      # Async error wrapper
│   │   │   └── sendRes.ts         # Standardized response helper
│   │   ├── templates/
│   │   │   ├── invoice.ejs        # Payment invoice email template
│   │   │   ├── prescription.ejs   # Prescription notification template
│   │   │   ├── otp.ejs            # Email verification OTP template
│   │   │   ├── forgotOtp.ejs      # Password reset OTP template
│   │   │   └── googleRedirect.ejs # Google OAuth redirect template
│   │   └── utils/
│   │       ├── email.ts           # Nodemailer + EJS email sender
│   │       ├── jwt.ts             # JWT sign/verify utilities
│   │       ├── cookie.ts          # Cookie read/write helpers
│   │       ├── token.ts           # Token cookie setters
│   │       ├── queryBuilder.ts    # Advanced Prisma QueryBuilder class
│   │       ├── seed.ts            # Super Admin seeder
│   │       └── deleteUploadedFilesFromGlobalErrorHandler.ts
│   └── generated/prisma/          # Auto-generated Prisma client (gitignored)
├── prisma.config.ts               # Prisma CLI configuration
├── tsconfig.json                  # TypeScript configuration
├── package.json                   # Dependencies & scripts
├── .env.example                   # Environment variable template
└── .gitignore
```

> Each module follows the pattern: `*.route.ts` → `*.controller.ts` → `*.service.ts` → `*.interface.ts` + `*.validation.ts` + `*.utils.ts` + `*.constant.ts`

---

## ⚠️ Error Handling

The API uses a centralized global error handler with structured error responses:

```json
{
  "success": false,
  "message": "Descriptive error message",
  "errorDetails": {
    "issues": []
  },
  "stack": "..." 
}
```

**Handled error types:**
- `AppError` — Custom application errors with HTTP status codes
- `PrismaClientKnownRequestError` — Database constraint violations, not found, etc.
- `PrismaClientValidationError` — Invalid Prisma query parameters
- `ZodError` — Request validation failures
- **File cleanup on error** — Uploaded files are automatically deleted from Cloudinary when a request fails

---

## 📮 Postman Collection

A comprehensive Postman collection is included for testing all API endpoints:

📄 [`Backend-MediBridge-API.postman_collection-test.json`](Backend-MediBridge-API.postman_collection-test.json)

Import this file into [Postman](https://www.postman.com/) to get pre-configured requests for every endpoint, organized by module.

---

<p align="center">
  Built with ❤️ by <strong>Asadullah Al Galib</strong>
</p>
