# Backend (Node + Express + Sequelize + PostgreSQL)

## Setup
1) Copy `.env.example` to `.env` and set `DB_PASSWORD`.
2) Create the database (one-time):
   - Option A (psql):
     ```sql
     CREATE DATABASE employee_tracker;
     ```
   - Option B (script):
     ```bash
     npm run create:db
     ```
3) Install deps & run:
```bash
npm install
npm run dev
```

## API
- GET /employees
- POST /employees
- GET /tasks?status=Completed&employeeId=1
- POST /tasks
- PUT /tasks/:id
- GET /dashboard
