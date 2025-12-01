import Task from "../models/Task.js";

export const getDashboard = async (req, res) => {
  try {
    const totalTasks = await Task.count();
    const completedTasks = await Task.count({ where: { status: "Completed" } });
    const completionRate = totalTasks ? Number(((completedTasks / totalTasks) * 100).toFixed(2)) : 0;
    res.json({ totalTasks, completedTasks, completionRate });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
