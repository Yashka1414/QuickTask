# ClientOps – Business & Task Management System

A full-stack business management application designed to organize and manage clients, projects, employees, and tasks through a centralized dashboard.
**Live Demo:** 
https://quick-task-bay.vercel.app/

## Overview

ClientOps simplifies business operations by providing a single platform to manage business data, track projects, organize tasks, and handle employee information. It includes authentication, REST API integration, and CRUD functionality.

## Features

- **Authentication:** User registration and login with password hashing using bcryptjs and JWT-based authentication.
- **Dashboard:** Centralized dashboard for business management.
- **Client Management:** Create, view, update, and delete client records.
- **Project Management:** Manage project information and records.
- **Employee Management:** Maintain employee details.
- **Task Management:** Create, view, update, and delete tasks.
- **REST API Integration:** Connect frontend components with backend API endpoints.
- **CRUD Operations:** Perform Create, Read, Update, and Delete operations.
- **Error Handling:** Handle API errors and application-level issues.
- **CI/CD:** GitHub Actions workflow for automated project checks.

## Tech Stack

**Frontend**
- React.js
- JavaScript
- Vite
- HTML5
- CSS3

**Backend**
- Node.js
- Express.js
- REST APIs
- JWT
- bcryptjs

**Data Storage**
- JSON-based file storage

**Tools & Deployment**
- Git & GitHub
- GitHub Actions
- Postman
- Vercel (Frontend)
- Render (Backend)

## Project Structure

```text
ClientOps/
│
├── frontend/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── data/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
└── .github/
    └── workflows/
        └── ci.yml
```

## Installation & Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd QuickTask
```

### 2. Setup Backend

```bash
cd backend
npm install
npm start
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on the Vite development server, and the backend runs on port 5000.

## API Endpoints

| Module | Endpoint |
|---|---|
| Authentication | `/api/auth` |
| Tasks | `/api/tasks` |
| Clients | `/api/clients` |
| Projects | `/api/projects` |
| Employees | `/api/employees` |

## Deployment

- **Frontend:** Vercel
- **Backend:** Render

**Live Demo:** ADD_YOUR_VERCEL_URL

## Learning Outcomes

- Full-stack application development
- REST API development and integration
- Authentication and authorization concepts
- CRUD operations
- Frontend-backend communication
- API testing and debugging
- Git version control and CI/CD workflow

## Future Improvements

- MongoDB database integration
- Role-based access control
- Advanced dashboard analytics
- Improved application security and validation

## Author

Developed as a full-stack development project to demonstrate practical frontend and backend development skills.
