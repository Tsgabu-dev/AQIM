# AQIM - Project Overview

## 1. Introduction

AQIM is a web-based, multi-tenant construction management system designed to support construction companies in managing their organizational activities and project operations through a centralized digital platform.

Construction projects involve multiple stakeholders, including company administrators, project managers, engineers, supervisors, and other team members. Coordinating these participants while managing project information, tasks, responsibilities, and progress can become difficult when information is distributed across disconnected tools or handled manually.

AQIM aims to address these challenges by providing an integrated environment for managing construction companies, memberships, roles, permissions, projects, and tasks.

The platform is designed to support multiple construction companies independently within a shared application infrastructure.

## 2. Background and Motivation

Construction management requires coordination of people, resources, project activities, and organizational information.

In many construction environments, information may be managed using spreadsheets, paper-based records, messaging applications, and separate software tools. These approaches can make it difficult to maintain consistent information, monitor responsibilities, coordinate teams, and obtain a clear overview of project activities.

The motivation behind AQIM is to develop a centralized platform that improves how construction businesses organize and manage their operations.

The project also explores how multi-tenant software architecture, role-based access control, and modular system design can be applied to construction management.

## 3. Problem Statement

Managing construction business operations across disconnected systems can introduce several challenges:

- Project information may be scattered across different tools.
- Assigning and monitoring responsibilities can be difficult.
- Company administrators may lack centralized membership and access management.
- Team collaboration and information sharing may be inefficient.
- Monitoring project tasks and their completion status may require manual coordination.
- Maintaining secure separation between different companies' information is challenging when systems are not designed for multi-tenancy.

There is a need for an integrated system that provides centralized construction business management while supporting secure access control and independent company workspaces.

AQIM is proposed as a software solution to address these challenges.

## 4. General Objective

To design and develop a secure, multi-tenant construction management platform that enables construction companies to organize their teams, manage projects, coordinate tasks, and centralize essential business operations.

## 5. Specific Objectives

The specific objectives are to:

1. Develop a secure user authentication and account management system.
2. Implement multi-tenant company management.
3. Provide company membership and invitation management.
4. Implement role-based access control using roles and permissions.
5. Develop project creation and management functionality.
6. Provide task assignment and task status management.
7. Enforce company-scoped access to organizational and project information.
8. Design a modular and maintainable software architecture.
9. Provide a responsive user interface for desktop and mobile devices.
10. Establish a foundation for future reporting, analytics, and construction progress visualization.

## 6. Proposed Solution

AQIM provides a centralized web application with separate company workspaces.

Users can create accounts and participate in one or more companies through company memberships. Each company can manage its members, invitations, roles, permissions, and construction projects.

Projects can contain multiple tasks, allowing teams to organize work and monitor task status and progress.

The backend applies authentication and authorization checks to protect application resources and enforce company-level access restrictions.

The system is built using a modern web technology stack with a modular backend and a component-based frontend.

## 7. Project Scope

### 7.1 Included Scope

The current development scope includes:

- User registration and authentication.
- User profile management.
- Password recovery and password changes.
- Company creation and management.
- Company membership management.
- Invitation creation, listing, resending, revocation, and acceptance workflows.
- Role and permission management.
- Construction project management.
- Project membership management.
- Task creation and management.
- Company-scoped authorization and data isolation.
- Responsive frontend interfaces.
- REST API documentation through Swagger.

### 7.2 Future Scope

The following capabilities are planned enhancements and are not necessarily implemented in the current version:

- Advanced construction planning and scheduling.
- Construction document management.
- Resource and material management.
- Financial and budget tracking enhancements.
- Advanced project reporting and analytics.
- Construction progress visualization, including 3D representations.
- Real-time collaboration and notifications.
- English and Amharic localization.
- AI-assisted reporting and construction insights.

## 8. Target Users

AQIM is designed to support different participants in construction business operations.

| User Type | Expected Responsibilities |
|---|---|
| Company Owner | Manage company information, members, and organizational access |
| Company Administrator | Perform authorized company administration |
| Project Manager | Coordinate projects and project activities |
| Engineer / Supervisor | Participate in project execution and task coordination |
| Team Member | View and perform assigned project tasks |

The exact capabilities available to each user depend on their assigned roles and permissions.

## 9. Expected Benefits

AQIM is intended to provide the following benefits:

- **Centralized Management:** Organize important construction business information in one platform.
- **Improved Coordination:** Support collaboration between company members and project teams.
- **Access Control:** Restrict application operations according to user permissions.
- **Multi-Company Support:** Allow multiple companies to use the same platform independently.
- **Project Visibility:** Provide structured project and task information.
- **Maintainability:** Use modular architecture to support future development.
- **Extensibility:** Establish a foundation for additional construction management capabilities.

These are intended benefits; their actual impact will need to be evaluated through testing and project evaluation.

## 10. Technology Overview

AQIM uses the following technologies:

| Component | Technology |
|---|---|
| Frontend Framework | React |
| Programming Language | TypeScript |
| Frontend Styling | Tailwind CSS |
| Backend Framework | NestJS |
| Database | PostgreSQL |
| Database ORM | Prisma |
| Authentication | JSON Web Tokens (JWT) |
| State Management | Zustand |
| API Communication | Axios |
| API Documentation | Swagger / OpenAPI |
| Version Control | Git and GitHub |

## 11. Project Development Approach

AQIM follows an incremental development approach.

The system is developed module by module, with backend functionality and frontend interfaces integrated progressively.

The development process includes:

1. Requirement analysis and system planning.
2. Database and architecture design.
3. Backend module development.
4. Frontend interface development.
5. Backend and frontend integration.
6. Testing and validation.
7. Documentation and deployment preparation.

## 12. Conclusion

AQIM aims to provide a structured and extensible construction management platform that brings essential company and project operations into one centralized environment.

Through multi-tenant architecture, secure authorization, project management, and task coordination, the project establishes a foundation for a more integrated approach