import Task from "../models/Task.js";
import Employee from "../models/Employee.js";

export const getTasks = async (req, res) => {
  try {
    const { status, employeeId } = req.query;
    const where = {};
    if (status) where.status = status;
    if (employeeId) where.employeeId = employeeId;

    const tasks = await Task.findAll({
      where,
      include: [{ model: Employee, attributes: ["id", "name", "email"] }],
      order: [["id", "ASC"]],
    });
    res.json(tasks);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title, description, status, employeeId } = req.body;
    if (!title) return res.status(400).json({ error: "title is required" });
    const task = await Task.create({ title, description, status, employeeId });
    res.status(201).json(task);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const [updated] = await Task.update(req.body, { where: { id } });
    if (!updated) return res.status(404).json({ error: "Task not found" });
    res.json({ message: "Task updated" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
