# AQIM - Authentication and Authorization

## 1. Introduction

AQIM implements authentication and authorization mechanisms to protect user accounts, company information, and project operations.

Authentication verifies the identity of a user, while authorization determines which operations that user is allowed to perform.

The system uses JSON Web Tokens (JWT), password hashing, company memberships, roles, and permissions to manage access.

## 2. Authentication Architecture

Authentication is implemented in the NestJS backend.

The main authentication capabilities include:

- User registration.
- User login.
- Access-token-based authentication.
- Refresh-token management.
- User profile retrieval.
- Password recovery.
- Password reset.
- Password changes.

## 3. Password Security

AQIM uses Argon2 for password hashing.

Passwords are not stored as plaintext in the database.

Instead, the backend hashes passwords before storing them and verifies submitted passwords against their stored hashes during authentication.

Password-reset tokens are also stored as hashes.

## 4. JSON Web Token Authentication

AQIM uses JWT to authenticate users when accessing protected backend endpoints.

After successful authentication, the backend issues authentication tokens according to its configured token lifecycle.

A protected request includes the access token in the HTTP Authorization header.

Example:

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

The JWT authentication guard verifies the token before allowing access to protected endpoints.

## 5. Refresh Token Management

AQIM includes a RefreshToken database model.

The model supports:

- Token ownership through user relationships.
- Token expiration.
- Token revocation.
- Token-family identification.
- Secure token-hash storage.

These mechanisms provide a foundation for managing authentication sessions and refresh-token lifecycles.

## 6. Password Recovery

AQIM includes password recovery functionality.

The PasswordResetToken model stores:

- The associated user.
- A hashed reset token.
- An expiration timestamp.
- A timestamp indicating whether the token has been used.

The system uses these fields to support secure password-reset workflows.

## 7. Authorization Architecture

AQIM uses a hybrid authorization design based on company memberships, roles, and permissions.

Access decisions are made in the context of the user's company membership.

### 7.1 Membership-Based Access

A user can belong to multiple companies.

The Membership model connects a user with a company and stores the membership status.

Membership statuses include:

- INVITED
- ACTIVE
- SUSPENDED
- REMOVED

Only valid membership states should grant the access permitted by the backend authorization rules.

### 7.2 Role-Based Access Control

Roles represent groups of permissions.

Each company can have its own roles, and roles can be assigned to company memberships.

The Role model includes an `isSystem` field to distinguish system roles from other roles.

### 7.3 Permission-Based Access Control

Permissions define individual operations that users may perform.

The Permission model stores unique permission keys.

The RolePermission model connects roles with permissions, while MembershipRole connects memberships with roles.

This creates the following access-control relationship:

```text
User
 |
 | belongs to
 v
Membership
 |
 | receives
 v
Role
 |
 | contains
 v
Permission
```

## 8. Authorization Workflow

A typical protected operation follows this sequence:

1. The user sends a request containing an access token.
2. The JWT authentication guard verifies the user's identity.
3. The backend identifies the relevant company membership.
4. The authorization layer checks the required permission.
5. The service validates company and resource relationships.
6. The operation proceeds only when the required checks succeed.

The exact authorization requirements depend on the endpoint.

## 9. Company-Level Data Isolation

AQIM is designed to support multiple companies within one application.

Company-specific resources must be accessed within the correct company context.

The backend uses company-scoped queries and membership and permission checks to prevent unauthorized access to another company's information.

The application currently enforces tenant isolation at the application layer rather than through PostgreSQL Row-Level Security.

## 10. Invitation Security

AQIM supports company invitation workflows.

Invitation records include:

- Company identifier.
- Inviting user.
- Invited email address.
- Hashed invitation token.
- Invitation status.
- Expiration timestamp.
- Acceptance and revocation timestamps.

Invitation tokens are generated securely and stored as hashes.

Invitation acceptance includes validation of the token, its status, expiration, and the invited user's email address.

## 11. Security Considerations

The following security practices are part of the AQIM design:

- Hash passwords using Argon2.
- Store authentication and invitation token hashes rather than raw tokens.
- Protect secured endpoints with JWT authentication.
- Apply permission checks to protected operations.
- Validate company and project relationships.
- Validate incoming request data.
- Use environment variables for sensitive configuration.
- Avoid exposing password hashes in user profile responses.

## 12. Future Security Improvements

Potential improvements include:

- Comprehensive security audit logging.
- Login attempt monitoring and rate limiting.
- Multi-factor authentication.
- More advanced session management.
- Security event monitoring.
- Additional automated authorization tests.
- PostgreSQL Row-Level Security evaluation.

These improvements will be considered as AQIM evolves.

## 13. Conclusion

AQIM combines JWT authentication, Argon2 password hashing, membership-based authorization, and role-permission relationships.

This architecture provides a foundation for protecting user accounts, company workspaces, and construction project information.