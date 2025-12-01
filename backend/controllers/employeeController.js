import Employee from "../models/Employee.js";

export const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.findAll({ order: [["id", "ASC"]] });
    res.json(employees);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const createEmployee = async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({ error: "name and email are required" });
    const employee = await Employee.create({ name, email });
    res.status(201).json(employee);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
