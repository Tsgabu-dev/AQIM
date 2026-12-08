# AQIM – Construction Management System

**AQIM** is a multi-tenant construction management platform designed to help construction companies manage their projects, teams, tasks, and organizational operations through a centralized system.

The platform aims to improve collaboration, project visibility, operational efficiency, and accountability throughout construction project lifecycles.

---

## 1. Project Overview

Construction companies often manage projects, employees, tasks, and organizational information across disconnected tools and manual processes.

AQIM addresses these challenges by providing a centralized platform where multiple construction companies can manage their operations independently within one system.

Each company has its own workspace, members, roles, permissions, projects, and tasks.

## 2. Main Objectives

- Centralize construction business management.
- Support multiple construction companies within one platform.
- Provide secure authentication and authorization.
- Manage company members, invitations, and roles.
- Organize construction projects and their tasks.
- Improve collaboration and project visibility.
- Establish a foundation for future construction analytics and visualization features.

## 3. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript |
| Styling | Tailwind CSS |
| Backend | NestJS, TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | JWT |
| State Management | Zustand |
| API Communication | Axios |
| API Documentation | Swagger |
| Development Tools | Git, GitHub, Docker |

## 4. Core Modules

The platform is being developed around the following modules:

- **Authentication:** User registration, login, password recovery, and password management.
- **Company Management:** Company creation and management.
- **Membership Management:** Company membership and member administration.
- **Invitation Management:** Invite users to join companies.
- **Role and Permission Management:** Role-based access control.
- **Project Management:** Create and manage construction projects.
- **Task Management:** Organize and track project tasks.
- **User Management:** Manage user profiles and preferences.

Additional modules, including planning, reporting, document management, and construction progress visualization, are planned for future development.

## 5. System Architecture

AQIM follows a modular monolithic architecture.

- The React frontend provides the user interface.
- The NestJS backend exposes REST APIs.
- PostgreSQL stores application data.
- Prisma manages database access and schema migrations.
- JWT-based authentication protects secured endpoints.
- Company-scoped authorization supports multi-tenant data isolation.

For more details, see [System Architecture](documentation/SYSTEM_ARCHITECTURE.md).

## 6. Project Structure

```text
AQIM/
├── backend/
├── frontend/
├── docker/
├── documentation/
│   ├── PROJECT_OVERVIEW.md
│   ├── SYSTEM_ARCHITECTURE.md
│   ├── DATABASE_DESIGN.md
│   ├── AUTHENTICATION_AND_AUTHORIZATION.md
│   ├── API_DOCUMENTATION.md
│   └── INSTALLATION_GUIDE.md
├── README.md
└── .gitignore
```

## 7. Getting Started

To set up AQIM locally, follow the [Installation Guide](documentation/INSTALLATION_GUIDE.md).

The backend API documentation is available through Swagger when the backend is running:

`http://localhost:3001/api/docs`

## 8. Documentation

| Document | Description |
|---|---|
| [Project Overview](documentation/PROJECT_OVERVIEW.md) | Project background, objectives, and scope |
| [System Architecture](documentation/SYSTEM_ARCHITECTURE.md) | System components and architecture |
| [Database Design](documentation/DATABASE_DESIGN.md) | Database models and relationships |
| [Authentication and Authorization](documentation/AUTHENTICATION_AND_AUTHORIZATION.md) | Authentication, roles, and permissions |
| [API Documentation](documentation/API_DOCUMENTATION.md) | Backend REST API reference |
| [Installation Guide](documentation/INSTALLATION_GUIDE.md) | Local setup and configuration |

## 9. Development Status

AQIM is an active graduation project under development.

The authentication, company management, membership, invitation, role and permission, project, and task modules have been developed to varying degrees. Further implementation, integration, testing, and documentation are ongoing.

Features described as planned are not necessarily implemented.

## 10. Future Enhancements

- Construction planning and scheduling.
- Document and resource management.
- Advanced project reporting and analytics.
- Construction progress visualization.
- English and Amharic language support.
- Real-time collaboration and notifications.
- AI-assisted construction insights.

## 11. License

This project is currently developed as an academic graduation project. A formal open-source license has not yet been specified.