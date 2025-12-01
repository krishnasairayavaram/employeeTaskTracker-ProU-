import dotenv from "dotenv";
dotenv.config();

import sequelize from "./config/db.js";
import Employee from "./models/Employee.js";
import Task from "./models/Task.js";

async function seed() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: true });

    const [alice, bob, charlie] = await Employee.bulkCreate(
      [
        { name: "Alice Johnson", email: "alice@example.com" },
        { name: "Bob Smith", email: "bob@example.com" },
        { name: "Charlie Kumar", email: "charlie@example.com" },
      ],
      { returning: true }
    );

    await Task.bulkCreate([
      { title: "Setup project repo", description: "Initialize repo and readme", status: "Completed", employeeId: alice.id },
      { title: "Design DB schema", description: "ER diagram and relations", status: "In Progress", employeeId: bob.id },
      { title: "Build REST API", description: "CRUD for employees & tasks", status: "Pending", employeeId: bob.id },
      { title: "Frontend Task List", description: "React components", status: "Pending", employeeId: charlie.id },
      { title: "Dashboard summary", description: "KPIs & completion rate", status: "In Progress", employeeId: alice.id },
    ]);

    console.log("Seed complete ✔");
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}

seed();
