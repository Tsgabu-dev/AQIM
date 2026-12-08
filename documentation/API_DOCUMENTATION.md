# AQIM - API Documentation

## 1. Introduction

AQIM provides a RESTful backend API developed with NestJS and TypeScript.

The API enables the frontend application to communicate with backend services for user authentication, company management, memberships, invitations, roles, permissions, projects, and tasks.

The API uses JSON for request and response data.

## 2. API Configuration

| Configuration | Value |
|---|---|
| Backend Framework | NestJS |
| API Style | REST |
| API Version | Version 1 |
| API Prefix | `/v1` |
| Backend Development Port | `3001` |
| API Documentation | Swagger / OpenAPI |
| Swagger URL | `http://localhost:3001/api/docs` |
| Request Format | JSON |

## 3. Base URL

During local development, the backend runs at:

```text
http://localhost:3001
```

Versioned API endpoints use the `/v1` prefix.

Example:

```text
http://localhost:3001/v1/auth/login
```

The frontend development server uses a Vite proxy to forward `/v1` requests to the backend.

## 4. Authentication

Protected endpoints require JWT authentication.

The access token is included in the HTTP Authorization header:

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

Public authentication endpoints, such as registration and login, do not require an existing access token.

The exact authentication requirements are defined by each backend endpoint.

## 5. API Modules

The AQIM backend organizes API functionality into modules.

### 5.1 Authentication API

Responsible for:

- User registration.
- User login.
- Password recovery.
- Password reset.
- Password changes.
- Authentication session management.

### 5.2 Users API

Responsible for:

- Retrieving the authenticated user's profile.
- Updating user profile information.

### 5.3 Companies API

Responsible for:

- Creating companies.
- Retrieving company information.
- Updating company information.
- Managing company status.

### 5.4 Memberships API

Responsible for:

- Listing company members.
- Adding eligible existing users to company memberships.
- Removing company memberships.
- Managing membership information.

### 5.5 Invitations API

Responsible for:

- Creating company invitations.
- Listing invitations.
- Resending invitations.
- Revoking invitations.
- Accepting invitations.

### 5.6 Roles and Permissions API

Responsible for:

- Retrieving roles.
- Creating and updating roles.
- Managing role assignments.
- Managing role permissions.
- Retrieving permission information.

### 5.7 Projects API

Responsible for:

- Creating construction projects.
- Retrieving project information.
- Updating projects.
- Managing project status.

### 5.8 Project Members API

Responsible for managing the association between company memberships and construction projects.

### 5.9 Tasks API

Responsible for:

- Creating tasks.
- Retrieving tasks.
- Updating task information.
- Managing task status and priority.
- Managing task assignments and progress.

## 6. Verified Endpoint Examples

The following endpoints have been identified in the current backend implementation.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/v1/users/me` | Retrieve authenticated user profile |
| PATCH | `/v1/users/me` | Update authenticated user profile |
| PATCH | `/v1/auth/change-password` | Change account password |
| GET | `/v1/companies/:companyId/memberships` | List company memberships |
| POST | `/v1/companies/:companyId/memberships` | Add an eligible existing user to a company |
| DELETE | `/v1/companies/:companyId/memberships/:membershipId` | Remove a company membership |
| POST | `/v1/companies/:companyId/invitations` | Create a company invitation |
| GET | `/v1/companies/:companyId/invitations` | List company invitations |
| POST | `/v1/companies/:companyId/invitations/:invitationId/resend` | Resend an invitation |
| DELETE | `/v1/companies/:companyId/invitations/:invitationId` | Revoke an invitation |

This table is not an exhaustive endpoint inventory. Refer to the running Swagger documentation for the complete and current API specification.

## 7. HTTP Methods

AQIM uses standard HTTP methods:

| Method | Purpose |
|---|---|
| GET | Retrieve resources |
| POST | Create resources or perform actions |
| PATCH | Partially update resources |
| PUT | Replace resources where applicable |
| DELETE | Delete or revoke resources |

The actual methods available depend on the implemented controller routes.

## 8. HTTP Status Codes

The API uses standard HTTP status codes.

| Status Code | Meaning |
|---|---|
| 200 | Request completed successfully |
| 201 | Resource created successfully |
| 204 | Request completed without a response body |
| 400 | Invalid request |
| 401 | Authentication required or invalid |
| 403 | Insufficient permissions |
| 404 | Resource not found |
| 409 | Resource conflict |
| 500 | Internal server error |

Actual response codes depend on the endpoint and operation.

## 9. Request Validation

The backend uses class-validator and class-transformer for request validation and transformation.

The global validation configuration includes:

- Whitelisting allowed properties.
- Rejecting non-whitelisted properties.
- Transforming incoming values where appropriate.

Individual DTOs define the validation rules for their respective requests.

## 10. Swagger Documentation

AQIM uses Swagger to generate interactive API documentation.

When the backend is running, open:

`http://localhost:3001/api/docs`

Swagger provides:

- Available API endpoints.
- HTTP methods.
- Request parameters.
- Request body schemas.
- Response definitions.
- Authentication configuration.
- Interactive endpoint testing.

For the most accurate endpoint details, use Swagger rather than relying only on this overview.

## 11. API Security

API security is implemented through:

- JWT authentication.
- Permission-based authorization.
- Company-scoped access checks.
- Request validation.
- Secure password and token handling.

Protected endpoints should only be accessible to users who satisfy the relevant authentication, membership, and authorization requirements.

## 12. Future API Enhancements

Potential future API capabilities include:

- Construction planning and scheduling.
- Document management.
- Resource management.
- Advanced reporting and analytics.
- Construction progress visualization.
- Real-time notifications.

These capabilities will be documented as they are implemented.

## 13. Conclusion

The AQIM REST API provides the communication layer between the React frontend and NestJS backend.

Its modular organization supports the platform's authentication, company management, access control, project management, and task management functionality.

Swagger provides the authoritative interactive reference for the implemented API endpoints.