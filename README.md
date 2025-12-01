# Employee Task Tracker (Fullstack)

## Tech
- Backend: Node.js + Express + Sequelize + PostgreSQL
- Frontend: React + Vite + Axios

## Quickstart

### 1) Backend
```bash
cd backend
cp .env.example .env
# edit .env to put your PostgreSQL password
npm install
npm run create:db   # creates employee_tracker DB if not present
npm run seed        # creates tables + sample data
npm run dev         # starts API at http://localhost:5000
```

### 2) Frontend
In a separate terminal:
```bash
cd frontend
cp .env.example .env
npm install
npm run dev         # starts app at http://localhost:5173
```

Open http://localhost:5173
