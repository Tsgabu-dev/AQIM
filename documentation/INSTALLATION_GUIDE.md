# AQIM - Installation and Setup Guide

## 1. Introduction

This guide explains how to configure and run AQIM in a local development environment.

AQIM consists of a React frontend, NestJS backend, and PostgreSQL database.

## 2. Prerequisites

Install the following software:

| Software | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| npm | Package management |
| PostgreSQL | Relational database |
| Git | Version control |
| Visual Studio Code | Development environment |
| Docker | Containerization, when required |

The development environment currently uses:

- Node.js 26.13.1
- npm 11.20.0
- PostgreSQL 18.7
- NestJS 12
- Prisma 7

Other compatible versions may work depending on project dependencies.

## 3. Clone the Repository

Clone the AQIM repository:

```bash
git clone https://github.com/Tsgabu-dev/AQIM.git
cd AQIM
```

The repository contains separate `backend` and `frontend` applications.

## 4. Backend Installation

### 4.1 Navigate to the Backend

```bash
cd backend
```

### 4.2 Install Dependencies

```bash
npm install
```

### 4.3 Configure Environment Variables

AQIM requires a local `.env` file in the backend directory.

There is currently no `.env.example` file in the repository. Create a new file named `.env` inside `backend` and configure the following variables:

```env
NODE_ENV=development
PORT=3001
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/aqim?schema=public"
JWT_ACCESS_SECRET=YOUR_ACCESS_SECRET
JWT_REFRESH_SECRET=YOUR_REFRESH_SECRET
JWT_ACCESS_EXPIRES_IN=YOUR_ACCESS_TOKEN_EXPIRATION
JWT_REFRESH_EXPIRES_IN=YOUR_REFRESH_TOKEN_EXPIRATION
FRONTEND_URL=http://localhost:5173
```

Replace the placeholder values with your actual PostgreSQL credentials, strong JWT secrets, and token expiration settings supported by the application.

**Security:** Never commit `.env` or expose database credentials, JWT secrets, or authentication tokens.

### 4.4 Configure PostgreSQL

Make sure PostgreSQL is installed and running.

Create a database named:

```sql
CREATE DATABASE aqim;
```

Configure `DATABASE_URL` with the credentials and connection details of your local PostgreSQL installation.

### 4.5 Generate Prisma Client

Run:

```bash
npm run db:generate
```

This generates the Prisma Client used by the backend.

### 4.6 Apply Database Migrations

Apply the existing migrations:

```bash
npx prisma migrate deploy
```

This applies the migration files stored in `prisma/migrations` to the configured database.

### 4.7 Seed Permissions

Run the permissions seed command:

```bash
npm run db:seed:permissions
```

This initializes the application's permission data and updates existing system Owner roles as defined by the seed script.

### 4.8 Start the Backend

Run:

```bash
npm run start:dev
```

The backend development server uses port `3001`.

### 4.9 Access Swagger API Documentation

Once the backend is running, open:

http://localhost:3001/api/docs

## 5. Frontend Installation

### 5.1 Open a New Terminal

From the AQIM root directory:

```bash
cd frontend
```

### 5.2 Install Dependencies

```bash
npm install
```

### 5.3 Start the Frontend

Run:

```bash
npm run dev
```

The Vite development server is available at:

http://localhost:5173/

The frontend development configuration proxies `/v1` API requests to:

```text
http://localhost:3001
```

## 6. Running the Complete Application

To run AQIM locally, ensure PostgreSQL is running and start the backend and frontend separately.

### Terminal 1 - Backend

```bash
cd backend
npm run start:dev
```

### Terminal 2 - Frontend

```bash
cd frontend
npm run dev
```

Open the application:

http://localhost:5173/

## 7. Useful Development Commands

### Backend

| Command | Purpose |
|---|---|
| `npm install` | Install dependencies |
| `npm run build` | Build the backend |
| `npm run start:dev` | Start the development server |
| `npm run db:generate` | Generate Prisma Client |
| `npx prisma migrate deploy` | Apply existing migrations |
| `npm run db:seed:permissions` | Seed permissions |
| `npm run test` | Run backend tests |

### Frontend

| Command | Purpose |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start Vite development server |
| `npm run build` | Build the frontend |
| `npm run lint` | Run frontend linting |
| `npm run preview` | Preview the production build |

## 8. Troubleshooting

### 8.1 Database Connection Problems

Check that:

- PostgreSQL is running.
- The AQIM database exists.
- `DATABASE_URL` is correctly configured.
- The database credentials are valid.

### 8.2 Backend Does Not Start

Check that:

- Backend dependencies are installed.
- The backend `.env` file exists.
- Required environment variables are configured.
- The database is accessible.
- Prisma Client has been generated.
- Port `3001` is available.

### 8.3 Frontend Cannot Communicate with Backend

Check that:

- The backend is running.
- The frontend is running.
- The Vite proxy points to `http://localhost:3001`.
- API requests use the correct `/v1` prefix.

### 8.4 Prisma Errors

Regenerate Prisma Client:

```bash
npm run db:generate
```

If migration errors occur, inspect the migration history and database configuration before making changes.

## 9. Security Recommendations

- Never commit `.env` files.
- Use strong PostgreSQL passwords.
- Keep JWT secrets private.
- Do not expose raw authentication tokens.
- Use separate environment configurations for development and production.
- Back up important database data.
- Review application logs for errors during development.

## 10. Conclusion

This guide provides the steps required to configure and run AQIM locally.

Developers should configure PostgreSQL, create the backend environment file, install dependencies, generate Prisma Client, apply database migrations, seed permissions, and start both applications.

For additional technical information, refer to the other documents in the `documentation/` directory.