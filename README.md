# Task Management System

A full-stack Task Management application built using Java Spring Boot and React. Users can register, log in securely, and manage their daily tasks.

## Features

- User registration and login
- JWT-based authentication
- Create, view, update, and delete tasks
- Task status management
- User profile management
- Change password
- MySQL database integration
- Responsive React frontend

## Technologies Used

### Backend
- Java
- Spring Boot
- Spring Security
- JWT Authentication
- Spring Data JPA
- Maven

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Axios
- Vite

### Database
- MySQL

## Project Structure

```text
task-management-fullstack/
│
├── fullstack/
│   └── fullstack/
│       └── src/
│
├── taskmanagement-frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/kaviyaaraj/task-management-fullstack.git
```

### 2. Backend Setup

Open the backend folder:

```bash
cd fullstack/fullstack
```

Configure your MySQL database and set these environment variables:

- `DB_PASSWORD` – Your MySQL password
- `JWT_SECRET` – A secure JWT signing secret

The application uses the MySQL database named `taskmanagement`.

Run the Spring Boot application:

```bash
.\mvnw.cmd spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 3. Frontend Setup

Open another terminal:

```bash
cd taskmanagement-frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks/{id}` | Get task by ID |
| PUT | `/api/tasks/{id}` | Update task |
| DELETE | `/api/tasks/{id}` | Delete task |

Protected task endpoints require a valid JWT token.

## Learning Outcomes

- Developed REST APIs using Spring Boot
- Implemented JWT-based authentication
- Connected Spring Boot with MySQL
- Built a frontend using React
- Integrated frontend and backend using Axios
- Implemented CRUD operations

## Author

**Kaviyaa R**

B.Tech - Information Technology
