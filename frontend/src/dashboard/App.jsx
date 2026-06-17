import { useState, useRef, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import api from "../services/api";
import Login from "./loginpage/login.jsx";
import Projects from "./Projects";
import Tasks from "./Tasks";
import Teams from "./Teams";
import Settings from "./Settings";
import TeamGroups from "./TeamGroups";
import "./App.css";

function App() {
  const [userRole, setUserRole] = useState(null);
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState({ totalProjects: 0, activeTasks: 0, employees: 0, pending: 0 });

  const projectRef = useRef(null);

  useEffect(() => {
    if (userRole) {
      const fetchStats = async () => {
        try {
          const res = await api.get("/dashboard/stats");
          setStats(res.data);
        } catch (err) { console.error(err); }
      };
      fetchStats();
    }
  }, [userRole]);

  const scrollLeft = () => projectRef.current.scrollBy({ left: -320, behavior: "smooth" });
  const scrollRight = () => projectRef.current.scrollBy({ left: 320, behavior: "smooth" });
  const deleteProject = (id) => setProjects(projects.filter((p) => p.id !== id));

  if (!userRole) return <Login setUserRole={setUserRole} />;

  return (
    <div className="container">
      <div className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
        {sidebarOpen && (
          <>
            <div className="sidebar-header">
              <button className="toggle-btn" onClick={() => setSidebarOpen(false)}>☰</button>
              <h2>DashCorp</h2>
            </div>
            <ul>
              <li onClick={() => setCurrentPage("dashboard")}>Dashboard</li>
              <li onClick={() => setCurrentPage("projects")}>Projects</li>
              <li onClick={() => setCurrentPage("tasks")}>Tasks</li>
              <li onClick={() => setCurrentPage("teams")}>Teams</li>
              <li onClick={() => setCurrentPage("settings")}>⚙️ Settings</li>
            </ul>
            <button className="logout-btn" onClick={() => setUserRole(null)}>Logout</button>
          </>
        )}
      </div>

      <div className="main">
        {!sidebarOpen && <button className="header-toggle" onClick={() => setSidebarOpen(true)}>☰</button>}

        {currentPage === "dashboard" && (
          <>
            <div className="header">
              <h1>{userRole} Dashboard</h1>
              <div className="header-right">
                <div className="search-box">
                  <FaSearch className="search-icon" />
                  <input type="text" placeholder="Search Projects..." value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
                <button className="search-btn">Search</button>
              </div>
            </div>

            <div className="cards-grid">
              <div className="card"><h3>Total Projects</h3><p>{stats.totalProjects}</p></div>
              <div className="card"><h3>Active Tasks</h3><p>{stats.activeTasks}</p></div>
              <div className="card"><h3>Employees</h3><p>{stats.employees}</p></div>
              <div className="card"><h3>Pending Approvals</h3><p>{stats.pending}</p></div>
            </div>

            <div className="projects-header">
              <h2 className="section-title">Projects</h2>
              <div>
                <button className="slide-btn" onClick={scrollLeft}>◀</button>
                <button className="slide-btn" onClick={scrollRight}>▶</button>
              </div>
            </div>

            <div className="project-grid" ref={projectRef}>
              {projects.filter((p) => p.name.toLowerCase().includes(search.toLowerCase())).map((project) => (
                  <div className="project-card" key={project.id}>
                    <h3>{project.name}</h3>
                    <p>Status: {project.status}</p>
                    <p>Progress: {project.progress}</p>
                    <button className="delete-btn" onClick={() => deleteProject(project.id)}>Delete</button>
                  </div>
                ))}
            </div>
          </>
        )}

        {currentPage === "projects" && <Projects projects={projects} setProjects={setProjects} deleteProject={deleteProject} />}
        {currentPage === "tasks" && <Tasks />}
        {currentPage === "teams" && <Teams onViewGroups={() => setCurrentPage("teamgroups")} />}
        {currentPage === "settings" && <Settings />}
        {currentPage === "teamgroups" && <TeamGroups onBack={() => setCurrentPage("teams")} />}
      </div>
    </div>
  );
}

export default App;