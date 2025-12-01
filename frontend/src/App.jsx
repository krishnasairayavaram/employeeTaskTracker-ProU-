import { useEffect, useState } from "react";
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
});

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [dashboard, setDashboard] = useState({});
  const [filter, setFilter] = useState({ status: "", employeeId: "" });
  const [newTask, setNewTask] = useState({ title: "", description: "", employeeId: "" });

  const load = async () => {
    const [t, e, d] = await Promise.all([
      api.get("/tasks", { params: filter }),
      api.get("/employees"),
      api.get("/dashboard"),
    ]);
    setTasks(t.data);
    setEmployees(e.data);
    setDashboard(d.data);
  };

  useEffect(() => { load(); }, []);
  useEffect(() => { load(); }, [filter]);

  const createTask = async (e) => {
    e.preventDefault();
    if (!newTask.title) return;
    await api.post("/tasks", newTask);
    setNewTask({ title: "", description: "", employeeId: "" });
    await load();
  };

  const updateTaskStatus = async (id, status) => {
    await api.put(`/tasks/${id}`, { status });
    await load();
  };

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif", maxWidth: 900, margin: "0 auto" }}>
      <h1>Employee Task Tracker</h1>

      <section style={{ display: "flex", gap: 20, marginTop: 10 }}>
        <div style={{ padding: 10, border: "1px solid #ddd", borderRadius: 8, flex: 1 }}>
          <h3>Dashboard</h3>
          <p>Total Tasks: <b>{dashboard.totalTasks ?? 0}</b></p>
          <p>Completed: <b>{dashboard.completedTasks ?? 0}</b></p>
          <p>Completion Rate: <b>{dashboard.completionRate ?? 0}%</b></p>
        </div>
        <div style={{ padding: 10, border: "1px solid #ddd", borderRadius: 8, flex: 2 }}>
          <h3>Filters</h3>
          <div style={{ display: "flex", gap: 10 }}>
            <select value={filter.status} onChange={(e) => setFilter(f => ({ ...f, status: e.target.value }))}>
              <option value="">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
            <select value={filter.employeeId} onChange={(e) => setFilter(f => ({ ...f, employeeId: e.target.value }))}>
              <option value="">All Employees</option>
              {employees.map(emp => <option key={emp.id} value={emp.id}>{emp.name}</option>)}
            </select>
            <button onClick={() => setFilter({ status: "", employeeId: "" })}>Clear</button>
          </div>
        </div>
      </section>

      <section style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div style={{ padding: 10, border: "1px solid #ddd", borderRadius: 8 }}>
          <h3>Create Task</h3>
          <form onSubmit={createTask} style={{ display: "grid", gap: 8 }}>
            <input placeholder="Title" value={newTask.title} onChange={(e) => setNewTask(s => ({ ...s, title: e.target.value }))} />
            <textarea placeholder="Description" value={newTask.description} onChange={(e) => setNewTask(s => ({ ...s, description: e.target.value }))} />
            <select value={newTask.employeeId} onChange={(e) => setNewTask(s => ({ ...s, employeeId: e.target.value }))}>
              <option value="">Assign to...</option>
              {employees.map(emp => <option key={emp.id} value={emp.id}>{emp.name}</option>)}
            </select>
            <button type="submit">Add Task</button>
          </form>
        </div>

        <div style={{ padding: 10, border: "1px solid #ddd", borderRadius: 8 }}>
          <h3>Tasks</h3>
          <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 8 }}>
            {tasks.map(t => (
              <li key={t.id} style={{ border: "1px solid #eee", borderRadius: 8, padding: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <b>{t.title}</b> — <i>{t.status}</i><br/>
                    <small>{t.Employee?.name} • {t.description}</small>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button onClick={() => updateTaskStatus(t.id, "Pending")}>Pending</button>
                    <button onClick={() => updateTaskStatus(t.id, "In Progress")}>In Progress</button>
                    <button onClick={() => updateTaskStatus(t.id, "Completed")}>Completed</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
