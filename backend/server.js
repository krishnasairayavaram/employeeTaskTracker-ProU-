import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize from "./config/db.js";

import employeeRoutes from "./routes/employeeRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => res.send("Employee Task Tracker API"));
app.use("/employees", employeeRoutes);
app.use("/tasks", taskRoutes);
app.use("/dashboard", dashboardRoutes);

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync(); // auto-creates tables if not exists
    console.log("DB connected & synced");
    app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
  } catch (e) {
    console.error("Failed to start:", e);
    process.exit(1);
  }
}

start();
