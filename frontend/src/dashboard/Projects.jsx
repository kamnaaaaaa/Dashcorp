import { useState, useEffect } from "react";
import "./Projects.css";
import {
  createProject,
  getProjects,
  deleteProject as deleteProjectApi,
  updateProject
} from "../services/fprojectService";

function Projects({
  projects,
  setProjects
}) {
  const [search, setSearch] = useState("");
  const [editingProjectId, setEditingProjectId] = useState(null); 
  const [managerList, setManagerList] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [newProject, setNewProject] = useState({
    name: "",
    manager_id: "",
    status: "Planning",
    progress: "",
    team_size: "",
  });

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const projectRes = await getProjects();
        const currentProjects = projectRes.data || [];
        setProjects(currentProjects);
        const existingIds = currentProjects
          .map((p) => p.manager_id)
          .filter((id) => id !== null && id !== undefined && id !== "");
        const uniqueIds = [...new Set(existingIds)].sort((a, b) => a - b);
        setManagerList(uniqueIds);
      } catch (error) {
        console.log("Error fetching initial data:", error);
      }
    };
    fetchInitialData();
  }, [setProjects]);

  const handleDeleteProject = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      console.log("Deleting Project:", id);
      const response = await deleteProjectApi(id);
      console.log("DELETE RESPONSE:", response.data);
      setProjects(projects.filter((project) => project.id !== id));
    } catch (error) {
      console.log("DELETE ERROR:", error);
      console.log(error.response?.data);
    }
  };

  const handleEditClick = (project) => {
    setEditingProjectId(project.id);
    setNewProject({
      name: project.name || "",
      manager_id: project.manager_id || "",
      status: project.status || "Planning",
      progress: project.progress ?? "",
      team_size: project.team_size ?? "",
    });
  };

  const handleCancelEdit = () => {
    setEditingProjectId(null);
    setNewProject({
      name: "",
      manager_id: "",
      status: "Planning",
      progress: "",
      team_size: "",
    });
  };

  const handleSubmitProject = async () => {
    if (
      !newProject.name ||
      !newProject.manager_id ||
      newProject.progress === "" ||
      !newProject.team_size
    ) {
      alert("Please fill all fields");
      return;
    }
    try {
      const selectedId = Number(newProject.manager_id);
      const payload = {
        name: newProject.name,
        description: "Updated from Frontend",
        status: newProject.status, 
        created_by: "admin",
        manager_id: selectedId,
        progress: Number(newProject.progress),
        team_size: Number(newProject.team_size)
      };
      if (editingProjectId) {
        await updateProject(editingProjectId, payload);
        alert("Project Updated Successfully");
      } else {
        await createProject(payload);
        alert("Project Saved To Database");
      }
      if (!managerList.includes(selectedId)) {
        setManagerList([...managerList, selectedId].sort((a, b) => a - b));
      }
      const { data } = await getProjects();
      setProjects(data);
      handleCancelEdit();
    } catch (error) {
      console.log(error);
      const errorMsg = error.response?.data?.message || "Operation Failed";
      alert(errorMsg);
    }
  };

  return (
    <div className="projects-page">
      <div className="projects-header">
        <h1>Projects</h1>
      </div>
      <div className="project-form">
        <input
          type="text"
          placeholder="Project Name"
          value={newProject.name}
          onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
        />
        <div className="manager-input-container">
          <input
            type="number"
            className="manager-input"
            placeholder="Type or Select Manager ID"
            value={newProject.manager_id}
            onFocus={() => setShowDropdown(true)}
            onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
            onChange={(e) => setNewProject({ ...newProject, manager_id: e.target.value })}
          />
          {showDropdown && managerList.length > 0 && (
            <div className="manager-dropdown-menu">
              {managerList.map((id) => (
                <div
                  key={id}
                  className="manager-dropdown-item"
                  onClick={() => setNewProject({ ...newProject, manager_id: id })}
                  onMouseDown={(e) => e.preventDefault()}
                >
                  Manager ID: {id}
                </div>
              ))}
            </div>
          )}
        </div>
        <select
          value={newProject.status}
          onChange={(e) => setNewProject({ ...newProject, status: e.target.value })}
        >
          <option value="Planning">Planning</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
        <input
          type="number"
          min="0"
          max="100"
          placeholder="Progress %"
          value={newProject.progress}
          onChange={(e) => {
            const value = Number(e.target.value);
            if (value >= 0 && value <= 100) {
              setNewProject({ ...newProject, progress: value });
            }
          }}
        />
        <input
          type="number"
          min="1"
          placeholder="Team Size"
          value={newProject.team_size}
          onChange={(e) => setNewProject({ ...newProject, team_size: e.target.value })}
        />  
        <div className="form-actions-wrapper">
          <button className="create-btn" onClick={handleSubmitProject}>
            {editingProjectId ? "Save Changes" : "Create Project"}
          </button>
          {editingProjectId && (
            <button className="cancel-edit-btn" onClick={handleCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </div>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Projects</h3>
          <p>{projects.length}</p>
        </div>
        <div className="stat-card">
          <h3>In Progress</h3>
          <p>{projects.filter((p) => p.status === "In Progress" || p.status === "IN_PROGRESS").length}</p>
        </div>
        <div className="stat-card">
          <h3>Completed</h3>
          <p>{projects.filter((p) => p.status === "Completed" || p.status === "COMPLETED").length}</p>
        </div>
        <div className="stat-card">
          <h3>Planning</h3>
          <p>{projects.filter((p) => p.status === "Planning" || p.status === "PLANNING").length}</p>
        </div>
      </div>
      <div className="toolbar">
        <input
          type="text"
          placeholder="Search Project..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Project</th>
              <th>Manager ID</th>
              <th>Status</th>
              <th>Progress</th>
              <th>Team Size</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects
              .filter((project) => project.name.toLowerCase().includes(search.toLowerCase()))
              .map((project) => (
                <tr key={project.id}>
                  <td>{project.name}</td>
                  <td>{project.manager_id || "N/A"}</td>
                  <td>{project.status}</td>
                  <td>
                    <div className="progress-td">
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                      <span className="progress-text">{project.progress}%</span>
                    </div>
                  </td>
                  <td>{project.team_size || "-"}</td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEditClick(project)}>
                      Edit
                    </button>
                    <button className="delete-btn" onClick={() => handleDeleteProject(project.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Projects;