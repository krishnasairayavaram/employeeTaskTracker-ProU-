# 🧩 Employee Task Tracker (Fullstack Web Application)

A fullstack web application to manage employees and their assigned tasks.  
This project is part of the **ProU Internship Fullstack Coding Assignment**.

---

## 🚀 Tech Stack

### 🖥️ Frontend
- **React.js (Vite)** – Modern React app setup with fast dev server
- **Axios** – For API requests to backend
- **CSS (Inline/Responsive)** – Clean, simple UI design

### ⚙️ Backend
- **Node.js + Express.js** – REST API server
- **Sequelize ORM** – Database management & schema modeling
- **PostgreSQL** – Persistent relational database
- **dotenv** – For environment configuration

### 🧱 Architecture Overview
Frontend (React + Axios)
↓ REST API Calls
Backend (Express + Sequelize)
↓ ORM Communication
Database (PostgreSQL)

---

## 🧩 Features
- View all employees and their tasks  
- Add new tasks or employees  
- Update task status  
- Filter tasks by employee or status  
- Dashboard summary showing total tasks & completion rate  
- Sample data seeding available  

---

## ⚙️ Setup & Run Instructions

### 🗄️ 1. Backend Setup

```bash
cd backend
cp .env.example .env
# 📝 Edit .env to add your PostgreSQL password
npm install
npm run create:db   # creates 'employee_tracker' DB (if not exists)
npm run seed        # creates tables + inserts sample data
npm run dev         # runs server at http://localhost:5000

💻 2. Frontend Setup

Open a new terminal:
cd frontend
cp .env.example .env
npm install
npm run dev         # runs app at http://localhost:5173

Now visit 👉 http://localhost:5173  to use the app.

🧠 API Endpoint Documentation
Method	Endpoint	Description	Request Body	Example
GET	/employees	Fetch all employees	—	—
POST	/employees	Add new employee	{ "name": "Alice", "email": "alice@example.com" }	✅
GET	/tasks	Fetch all tasks (optional query params: status, employeeId)	—	/tasks?status=Completed&employeeId=1
POST	/tasks	Add new task	{ "title": "Design DB", "employeeId": 2 }	✅
PUT	/tasks/:id	Update a task (e.g., change status)	{ "status": "Completed" }	✅
GET	/dashboard	View summary (total & completed tasks)	—	—
📊 Sample Dashboard Response
{
  "totalTasks": 5,
  "completedTasks": 2,
  "completionRate": 40
}

🧱 Database Schema
Employee Table
Field	Type	Description
id	INTEGER (PK)	Unique employee ID
name	VARCHAR	Employee name
email	VARCHAR	Unique email address
Task Table
Field	Type	Description
id	INTEGER (PK)	Unique task ID
title	VARCHAR	Task title
description	TEXT	Task details
status	ENUM('Pending', 'In Progress', 'Completed')	Task status
employeeId	INTEGER (FK)	Linked employee ID
🧩 Assumptions & Limitations
✅ Assumptions

The system is used internally within a company.

Each task is assigned to one employee only.

Basic role-based access (admin vs user) is optional and not implemented.

⚠️ Limitations

No user authentication implemented (can be added later).

No file upload or image support.

Simple UI — focuses on core functionality and integration.

Dashboard Page – Total tasks and completion rate.

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/62706a51-69ed-47cf-b7f4-5d53225aec1f" />

Task List Page – Filter, add, and update tasks.

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/138b4d05-738e-4267-a137-f73227197c56" />

Employee List Page – Shows all employees.

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/b6c3be3e-8cc7-40dd-a3c3-0d3b449933de" />


🧾 License

This project is developed for ProU Internship Fullstack Coding Assignment.
Feel free to fork and modify for learning purposes.
