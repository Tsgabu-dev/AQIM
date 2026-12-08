# AQIM - System Architecture

## 1. Introduction

AQIM uses a modular monolithic architecture to organize its construction management functionality into independent, maintainable modules within a single backend application.

The system follows a client-server architecture. The frontend communicates with the backend through REST APIs, while the backend handles business logic, authentication, authorization, and database operations.

PostgreSQL is used for persistent data storage, and Prisma ORM provides the database access layer.

The architecture is designed to support multiple construction companies within one application while maintaining company-level data isolation.

## 2. Architectural Overview

AQIM consists of four primary architectural layers:

1. Presentation Layer (Frontend)
2. Application Layer (Backend)
3. Data Access Layer (Prisma ORM)
4. Database Layer (PostgreSQL)

### 2.1 High-Level Architecture Diagram

```mermaid
flowchart TD
    U[Users]
    F[React Frontend]
    API[REST API - NestJS]
    AUTH[Authentication and Authorization]
    MOD[Business Modules]
    ORM[Prisma ORM]
    DB[(PostgreSQL Database)]

    U --> F
    F --> API
    API --> AUTH
    AUTH --> MOD
    MOD --> ORM
    ORM --> DB
```

## 3. Frontend Architecture

### 3.1 Technology

The AQIM frontend is developed using:

- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Zustand
- Axios
- React Hook Form
- Zod
- TanStack Query
- Lucide React

### 3.2 Responsibilities

The frontend is responsible for:

- Displaying the application user interface.
- Providing authentication and account management interfaces.
- Managing navigation between application pages.
- Displaying company and membership information.
- Providing project and task management interfaces.
- Collecting and validating user input.
- Communicating with backend REST APIs.
- Managing client-side authentication state.
- Supporting responsive layouts for different screen sizes.

### 3.3 Frontend Organization

The frontend source code is organized into the following main directories:

| Directory | Responsibility |
|---|---|
| `assets/` | Static assets |
| `components/` | Reusable interface components |
| `features/` | Feature-specific frontend functionality |
| `hooks/` | Reusable React hooks |
| `layouts/` | Shared application layouts |
| `pages/` | Application pages |
| `routes/` | Application routing |
| `services/` | API communication services |
| `stores/` | Zustand state management |
| `types/` | TypeScript type definitions |
| `utils/` | Shared utility functions |

This organization separates interface components, application features, navigation, and API communication.

## 4. Backend Architecture

### 4.1 Technology

The AQIM backend is developed using:

- NestJS 12
- TypeScript
- Node.js
- PostgreSQL
- Prisma ORM 7
- JWT authentication
- Passport
- Argon2
- Class Validator
- Class Transformer
- Swagger / OpenAPI

### 4.2 Modular Monolithic Architecture

The backend follows a modular monolithic architecture.

All backend modules run within one NestJS application, but each module has a specific responsibility.

This approach provides separation of concerns while keeping deployment and development manageable.

### 4.3 Backend Modules

| Module | Responsibility |
|---|---|
| Authentication | Registration, login, password recovery, and password changes |
| Users | User profiles and account information |
| Companies | Company creation and management |
| Memberships | Company membership operations |
| Invitations | Company invitation workflows |
| Roles and Permissions | Role management and permission-based access control |
| Projects | Construction project management |
| Project Members | Assigning company members to projects |
| Tasks | Project task management |

The modules communicate through NestJS dependency injection and service relationships.

### 4.4 Backend Request Lifecycle

A typical protected API request follows this process:

1. A user performs an action in the frontend.
2. The frontend sends an HTTP request to the backend.
3. The authentication guard verifies the JWT.
4. Authorization components check the required permissions.
5. The controller receives the validated request.
6. The service executes the relevant business logic.
7. Prisma performs the required database operations.
8. The backend returns an HTTP response to the frontend.

The exact guards and authorization checks depend on the endpoint.

## 5. API Communication Architecture

The frontend and backend communicate through REST APIs using HTTP.

### 5.1 API Configuration

| Configuration | Value |
|---|---|
| Backend development port | `3001` |
| API version prefix | `/v1` |
| Swagger documentation | `/api/docs` |
| Frontend development port | `5173` |
| Frontend API proxy | `/v1` |

The Vite development server proxies frontend API requests to the NestJS backend.

For example, an authentication request is sent through the versioned API path:

```text
POST /v1/auth/login
```

The frontend uses Axios for HTTP communication.

### 5.2 API Documentation

AQIM uses Swagger and OpenAPI to describe its backend endpoints.

During backend development, API documentation can be accessed at:

`http://localhost:3001/api/docs`

Swagger provides an interactive interface for exploring and testing available API endpoints.

## 6. Database Architecture

AQIM uses PostgreSQL as its relational database.

Prisma ORM is responsible for:

- Defining database models through the Prisma schema.
- Managing database relationships.
- Executing database queries.
- Applying schema migrations.
- Providing generated TypeScript database client types.

### 6.1 Main Database Entities

The database contains the following 13 models:

1. User
2. Company
3. Membership
4. Role
5. Permission
6. MembershipRole
7. RolePermission
8. RefreshToken
9. Invitation
10. Project
11. ProjectMember
12. PasswordResetToken
13. Task

These models represent users, companies, access control, invitations, projects, and task management.

For a detailed explanation of the database structure, see [Database Design](DATABASE_DESIGN.md).

## 7. Multi-Tenant Architecture

Multi-tenancy allows multiple construction companies to use the same AQIM application while maintaining logically separate organizational data.

### 7.1 Company Isolation

Each company has its own company identifier.

Company-related records are associated with the relevant company directly or through their relationships.

The backend uses company-scoped queries and authorization checks to restrict access to company information.

### 7.2 Membership-Based Access

Users can participate in companies through membership records.

A membership connects a user to a company and contains a membership status.

Roles are assigned to memberships, allowing access permissions to be managed in the context of a company.

### 7.3 Project-Level Access

Projects belong to companies.

Project members are connected to company memberships, allowing the system to associate project participation with organizational membership.

The backend must validate company and project relationships when performing operations to prevent cross-company access.

### 7.4 Isolation Strategy

AQIM currently relies on application-level authorization and company-scoped database queries for tenant isolation.

PostgreSQL Row-Level Security is not currently configured.

## 8. Authentication and Authorization Architecture

AQIM uses JWT-based authentication to identify authenticated users.

Password hashes are stored instead of plaintext passwords.

The authorization system combines company memberships, roles, and permissions.

The main access-control relationships are:

- A user can have memberships in multiple companies.
- A company can have multiple memberships.
- A membership can have multiple roles.
- A role can contain multiple permissions.
- Permissions define which protected operations a user can perform.

This design provides a foundation for flexible, company-specific access control.

For further details, see [Authentication and Authorization](AUTHENTICATION_AND_AUTHORIZATION.md).

## 9. Security Architecture

AQIM incorporates several security mechanisms:

- Password hashing using Argon2.
- JWT-based authentication.
- Protected backend endpoints.
- Permission-based authorization.
- Company-scoped access checks.
- Request validation using class-validator.
- Secure token hashing for refresh tokens and invitation tokens.
- Database constraints and