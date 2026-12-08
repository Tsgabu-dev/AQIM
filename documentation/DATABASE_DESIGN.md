# AQIM - Database Design

## 1. Introduction

AQIM uses PostgreSQL as its relational database management system and Prisma ORM for database access and schema management.

The database is designed to support a multi-tenant construction management platform. It stores information about users, companies, memberships, roles, permissions, invitations, projects, project members, tasks, and authentication tokens.

The database design emphasizes relational integrity, secure account management, and company-level data organization.

## 2. Database Technology

| Component | Technology |
|---|---|
| Database Management System | PostgreSQL |
| Object-Relational Mapper | Prisma ORM |
| Database Provider | PostgreSQL |
| Primary Key Strategy | UUID |
| Schema Definition | Prisma Schema |
| Migration Management | Prisma Migrations |

## 3. Database Architecture

The database follows a relational model.

Entities are connected through primary keys and foreign keys. Unique constraints prevent duplicate records in selected contexts, while indexes support frequently used queries.

The database schema is defined in:

`backend/prisma/schema.prisma`

The generated Prisma client is configured in the backend source directory.

## 4. Database Models

AQIM currently defines 13 Prisma models.

### 4.1 User

The User model stores individual account information.

Important fields:

- `id`: Unique user identifier.
- `email`: Unique email address.
- `name`: User's display name.
- `passwordHash`: Hashed password.
- `preferredLanguage`: Preferred application language.
- `status`: Account status.
- `createdAt`: Account creation timestamp.
- `updatedAt`: Last update timestamp.

A user can have memberships in multiple companies and can create projects and tasks.

### 4.2 Company

The Company model represents a construction company registered in AQIM.

Important fields:

- `id`: Unique company identifier.
- `name`: Company name.
- `slug`: Unique company identifier used as a URL-friendly value.
- `description`: Optional company description.
- `status`: Company status.
- `createdAt`: Creation timestamp.
- `updatedAt`: Last update timestamp.

A company can have multiple memberships, roles, invitations, and projects.

### 4.3 Membership

The Membership model connects users with companies.

Important fields:

- `id`: Unique membership identifier.
- `userId`: Related user.
- `companyId`: Related company.
- `status`: Membership status.
- `joinedAt`: Date the user joined.
- `createdAt`: Creation timestamp.
- `updatedAt`: Last update timestamp.

A unique constraint on `userId` and `companyId` prevents duplicate memberships for the same user and company.

Membership statuses include:

- INVITED
- ACTIVE
- SUSPENDED
- REMOVED

### 4.4 Role

The Role model represents an access-control role within a company.

Important fields:

- `id`: Unique role identifier.
- `companyId`: Related company.
- `name`: Role name.
- `description`: Optional description.
- `isSystem`: Indicates whether the role is a system role.
- `createdAt`: Creation timestamp.
- `updatedAt`: Last update timestamp.

Role names are unique within each company.

### 4.5 Permission

The Permission model defines individual application permissions.

Important fields:

- `id`: Unique permission identifier.
- `key`: Unique permission key.
- `name`: Permission name.
- `description`: Optional description.
- `createdAt`: Creation timestamp.

Permissions are connected to roles through the RolePermission model.

### 4.6 MembershipRole

MembershipRole connects company memberships with roles.

Important fields:

- `id`: Unique identifier.
- `membershipId`: Related membership.
- `roleId`: Related role.
- `assignedAt`: Role assignment timestamp.

The combination of `membershipId` and `roleId` is unique.

This supports assigning multiple roles to a company membership.

### 4.7 RolePermission

RolePermission connects roles with permissions.

Important fields:

- `id`: Unique identifier.
- `roleId`: Related role.
- `permissionId`: Related permission.
- `createdAt`: Creation timestamp.

The combination of `roleId` and `permissionId` is unique.

### 4.8 RefreshToken

The RefreshToken model stores refresh-token information for authentication sessions.

Important fields:

- `id`: Unique identifier.
- `userId`: Related user.
- `familyId`: Token family identifier.
- `tokenHash`: Unique hashed token.
- `expiresAt`: Token expiration timestamp.
- `revokedAt`: Optional revocation timestamp.
- `createdAt`: Creation timestamp.

The token hash is stored instead of the raw refresh token.

### 4.9 Invitation

The Invitation model represents invitations sent to users to join a company.

Important fields:

- `id`: Unique invitation identifier.
- `companyId`: Related company.
- `invitedById`: User who sent the invitation.
- `email`: Email address of the invited user.
- `tokenHash`: Unique invitation token hash.
- `status`: Invitation status.
- `expiresAt`: Expiration timestamp.
- `acceptedAt`: Optional acceptance timestamp.
- `revokedAt`: Optional revocation timestamp.
- `createdAt`: Creation timestamp.
- `updatedAt`: Last update timestamp.

Invitation statuses include:

- PENDING
- ACCEPTED
- EXPIRED
- REVOKED

### 4.10 Project

The Project model represents a construction project belonging to a company.

Important fields:

- `id`: Unique project identifier.
- `companyId`: Related company.
- `createdById`: User who created the project.
- `name`: Project name.
- `description`: Optional project description.
- `location`: Optional project location.
- `budget`: Optional project budget.
- `startDate`: Optional start date.
- `endDate`: Optional end date.
- `status`: Project status.
- `createdAt`: Creation timestamp.
- `updatedAt`: Last update timestamp.

Project statuses include:

- PLANNING
- ACTIVE
- ON_HOLD
- COMPLETED
- CANCELLED

Project names are unique within a company.

### 4.11 ProjectMember

ProjectMember connects a project with a company membership.

Important fields:

- `id`: Unique identifier.
- `projectId`: Related project.
- `membershipId`: Related company membership.
- `createdAt`: Assignment timestamp.

A unique constraint on `projectId` and `membershipId` prevents duplicate assignments to the same project.

### 4.12 PasswordResetToken

The PasswordResetToken model stores password-reset token information.

Important fields:

- `id`: Unique identifier.
- `userId`: Related user.
- `tokenHash`: Unique hashed reset token.
- `expiresAt`: Expiration timestamp.
- `usedAt`: Optional timestamp indicating token usage.
- `createdAt`: Creation timestamp.

The raw password-reset token is not stored in the database.

### 4.13 Task

The Task model represents an activity within a construction project.

Important fields:

- `id`: Unique task identifier.
- `projectId`: Related project.
- `createdById`: User who created the task.
- `assigneeProjectMemberId`: Optional assigned project member.
- `title`: Task title.
- `description`: Optional task description.
- `priority`: Task priority.
- `status`: Task status.
- `progress`: Task completion progress.
- `startDate`: Optional start date.
- `dueDate`: Optional due date.
- `completedAt`: Optional completion timestamp.
- `createdAt`: Creation timestamp.
- `updatedAt`: Last update timestamp.

Task priorities include LOW, MEDIUM, HIGH, and URGENT.

Task statuses include TODO, IN_PROGRESS, IN_REVIEW, COMPLETED, and CANCELLED.

The task assignee relationship is optional. If the related project membership is deleted, the assignee reference is set to null.

## 5. Entity Relationships

The following relationships define the main database structure:

| Relationship | Type | Description |
|---|---|---|
| User - Membership | One-to-Many | A user can belong to multiple companies |
| Company - Membership | One-to-Many | A company can have multiple members |
| Company - Role | One-to-Many | A company can define multiple roles |
| Role - MembershipRole | One-to-Many | A role can be assigned to multiple memberships |
| Membership - MembershipRole | One-to-Many | A membership can have multiple roles |
| Role - RolePermission | One-to-Many | A role can contain multiple permissions |
| Permission - RolePermission | One-to-Many | A permission can be assigned to multiple roles |
| Company - Project | One-to-Many | A company can manage multiple projects |
| Project - ProjectMember | One-to-Many | A project can have multiple members |
| Membership - ProjectMember | One-to-Many | A membership can participate in multiple projects |
| Project - Task | One-to-Many | A project can contain multiple tasks |
| User - RefreshToken | One-to-Many | A user can have multiple refresh tokens |
| User - PasswordResetToken | One-to-Many | A user can have password-reset token records |
| Company - Invitation | One-to-Many | A company can send multiple invitations |

### 5.1 Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ MEMBERSHIP : has
    COMPANY ||--o{ MEMBERSHIP : contains
    COMPANY ||--o{ ROLE : defines
    MEMBERSHIP ||--o{ MEMBERSHIP_ROLE : receives
    ROLE ||--o{ MEMBERSHIP_ROLE : assigned
    ROLE ||--o{ ROLE_PERMISSION : contains
    PERMISSION ||--o{ ROLE_PERMISSION : granted
    COMPANY ||--o{ PROJECT : owns
    PROJECT ||--o{ PROJECT_MEMBER : includes
    MEMBERSHIP ||--o{ PROJECT_MEMBER : participates
    PROJECT ||--o{ TASK : contains
    USER ||--o{ REFRESH_TOKEN : has
    USER ||--o{ PASSWORD_RESET_TOKEN : requests
    COMPANY ||--o{ INVITATION : sends
```

## 6. Database Constraints and Integrity

AQIM uses several database constraints to maintain data consistency.

### 6.1 Primary Keys

All models use UUID identifiers as primary keys.

### 6.2 Unique Constraints

Examples include:

- User email.
- Company slug.
- Company and role name.
- User and company membership combination.
- Membership and role combination.
- Role and permission combination.
- Project and project-member combination.
- Token hashes.

### 6.3 Foreign Keys

Foreign-key relationships connect related records and help preserve referential integrity.

### 6.4 Indexes

Indexes are defined on frequently queried fields and combinations of fields, including:

- Company membership status.
- User membership status.
- Company project status.
- Project task status.
- Project task priority.
- Project task due date.
- Token expiration and ownership.

## 7. Multi-Tenant Data Isolation

AQIM uses company identifiers and membership relationships to organize company-specific data.

The backend must validate company ownership and membership relationships when accessing protected resources.

Company-scoped queries and authorization checks are responsible for enforcing tenant isolation at the application layer.

PostgreSQL Row-Level Security is not currently configured.

## 8. Data Security

The database design incorporates security-related practices:

- Password hashes are stored instead of plaintext passwords.
- Refresh-token hashes are stored instead of raw refresh tokens.
- Invitation token hashes are stored instead of raw invitation tokens.
- Password-reset token hashes are stored instead of raw reset tokens.
- Foreign keys and unique constraints support data integrity.
- User and company relationships support controlled access.

## 9. Deletion and Referential Actions

The Prisma schema defines different deletion behaviors according to the relationship.

Examples include:

- Company-owned memberships, roles, invitations, and projects use cascading deletion.
- Project members are removed when their associated project or membership is deleted.
- User records referenced as project or task creators use restrictive deletion behavior.
- Task assignee references use `SetNull` when the related project membership is deleted.

These rules help maintain consistent relationships during record deletion.

## 10. Future Database Improvements

Potential future improvements include:

- Audit logs for important organizational operations.
- Notification records.
- Document and file metadata.
- Construction resource and material records.
- Advanced financial and budget records.
- Project scheduling and milestone records.
- Database Row-Level Security where appropriate.

These improvements will be evaluated as the platform develops.

## 11. Conclusion

The AQIM database uses a relational design with PostgreSQL and Prisma ORM.

Its 13 models support user accounts, company management, membership-based access control, invitations, construction projects, and task coordination.

The database provides a foundation for secure, maintainable, and extensible multi-tenant construction management.