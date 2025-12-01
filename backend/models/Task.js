import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Employee from "./Employee.js";

const Task = sequelize.define("Task", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  status: {
    type: DataTypes.ENUM("Pending", "In Progress", "Completed"),
    allowNull: false,
    defaultValue: "Pending",
  },
});

Employee.hasMany(Task, { foreignKey: "employeeId", onDelete: "CASCADE" });
Task.belongsTo(Employee, { foreignKey: "employeeId" });

export default Task;
