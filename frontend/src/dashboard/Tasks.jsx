import { useState, useEffect } from "react";
import { getTasks, createTask, deleteTask, updateTaskStatus } from "../services/ftaskService"; 
import { getProjects } from "../services/fprojectService";
import api from "../services/api";
import "./Tasks.css";

function Tasks() {
  const [search, setSearch] = useState("");
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const [newTask, setNewTask] = useState({
    title: "", description: "", project_id: "", priority: "MEDIUM", assigned_to: ""
  });

  useEffect(() => { loadTasks(); loadProjects(); }, []);

  const loadTasks = async () => {
    try { const { data } = await getTasks(); setTasks(data); } catch (error) { console.log(error); }
  };

  const loadProjects = async () => {
    try { const { data } = await getProjects(); setProjects(data); } catch (error) { console.log(error); }
  };

  const handleCreateTask = async () => {
    if (!newTask.title || !newTask.project_id) { alert("Select a Project and enter a Title"); return; }
    try {
      await createTask({ ...newTask, project_id: Number(newTask.project_id), assigned_to: Number(newTask.assigned_to), priority: newTask.priority });
      await loadTasks();
      setNewTask({ title: "", description: "", project_id: "", priority: "MEDIUM", assigned_to: "" });
    } catch (error) { console.log(error); }
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm("Are you sure?")) {
      try { await deleteTask(id); await loadTasks(); } catch (error) { console.log(error); }
    }
  };

  const handleSave = async (id) => {
    await api.put(`/tasks/${id}`, editData);
    await updateTaskStatus(id, editData.status);
    setEditingId(null);
    loadTasks();
  };

  const pendingCount = tasks.filter((t) => t.status === "PENDING" || t.status === "TODO").length;
  const progressCount = tasks.filter((t) => t.status === "IN_PROGRESS").length;
  const completedCount = tasks.filter((t) => t.status === "COMPLETED").length;

  return (
    <div className="tasks-page">
      <div className="tasks-header"><h1>Tasks</h1></div>

      <div className="task-form">
        <input type="text" placeholder="Task Title" value={newTask.title} onChange={(e) => setNewTask({ ...newTask, title: e.target.value })} />
        <input type="text" placeholder="Description" value={newTask.description} onChange={(e) => setNewTask({ ...newTask, description: e.target.value })} />
        <select value={newTask.project_id} onChange={(e) => setNewTask({ ...newTask, project_id: e.target.value })}>
          <option value="">Select Project</option>
          {projects.map((p) => <option key={p.id} value={p.id}>{p.id} - {p.name}</option>)}
        </select>
        <select value={newTask.priority} onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}>
          <option value="LOW">Low</option><option value="MEDIUM">Medium</option><option value="HIGH">High</option>
        </select>
        <input type="number" placeholder="Assigned User ID" value={newTask.assigned_to} onChange={(e) => setNewTask({ ...newTask, assigned_to: e.target.value })} />
        <button className="add-task-btn" onClick={handleCreateTask}>Create Task</button>
      </div>

      <div className="task-stats">
        <div className="task-card"><h3>Total Tasks</h3><p>{tasks.length}</p></div>
        <div className="task-card"><h3>Pending</h3><p>{pendingCount}</p></div>
        <div className="task-card"><h3>In Progress</h3><p>{progressCount}</p></div>
        <div className="task-card"><h3>Completed</h3><p>{completedCount}</p></div>
      </div>

      <div className="task-table">
        <div className="table-header"><div>Task</div><div>Description</div><div>Project ID</div><div>Assigned</div><div>Priority</div><div>Status</div><div>Actions</div></div>
        {tasks.filter((t) => t.title.toLowerCase().includes(search.toLowerCase())).map((task) => (
          <div className="table-row" key={task.id}>
            {editingId === task.id ? (
              <>
                <input value={editData.title} onChange={(e) => setEditData({ ...editData, title: e.target.value })} />
                <input value={editData.description} onChange={(e) => setEditData({ ...editData, description: e.target.value })} />
                <div>{task.project_id}</div><div>{task.assigned_to}</div><div>{task.priority}</div>
                <select value={editData.status} onChange={(e) => setEditData({ ...editData, status: e.target.value })}>
                  <option value="PENDING">PENDING</option><option value="IN_PROGRESS">IN_PROGRESS</option><option value="COMPLETED">COMPLETED</option>
                </select>
                <button onClick={() => handleSave(task.id)} style={{backgroundColor: "#27ae60", color: "white", padding: "8px 20px", border: "none", borderRadius: "6px"}}>Save</button>
              </>
            ) : (
              <>
                <div>{task.title}</div><div>{task.description}</div><div>{task.project_id}</div><div>{task.assigned_to}</div>
                <div className={task.priority === "HIGH" ? "priority-high" : task.priority === "LOW" ? "priority-low" : "priority-medium"}>{task.priority}</div>
                <div>{task.status}</div>
                <div>
                  <button className="edit-task-btn" onClick={() => { setEditingId(task.id); setEditData(task); }}>Edit</button>
                  <button className="delete-task-btn" onClick={() => handleDeleteTask(task.id)}>Delete</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
export default Tasks;