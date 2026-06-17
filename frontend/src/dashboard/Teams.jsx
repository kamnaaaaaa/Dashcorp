import { useState, useEffect } from "react";
import "./Teams.css";
import { getProjects } from "../services/fprojectService";
import api from "../services/api";

function Teams({ onViewGroups, sidebarOpen, setSidebarOpen }) {
  const [search, setSearch] = useState("");
  const [editingMemberId, setEditingMemberId] = useState(null);
  const [projectsList, setProjectsList] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [members, setMembers] = useState([]);
  const [newMember, setNewMember] = useState({ name: "", role: "", team: "", email: "", status: "Active" });

  const loadData = async () => {
    try {
      const resTeams = await api.get("/teams");
      setMembers(resTeams.data || []);
      const resProjects = await getProjects();
      const names = (resProjects.data || []).map((p) => p.name).filter(Boolean);
      setProjectsList([...new Set(names)]);
    } catch (err) { 
      console.error(err); 
    }
  };

  useEffect(() => { 
    loadData(); 
  }, []);

  const handleEdit = (m) => {
    setEditingMemberId(m.id || m._id);
    setNewMember({
      name: m.name || "",
      role: m.role || "",
      team: m.team || "",
      email: m.email || "",
      status: m.status || "Active"
    });
  };

  const handleCancel = () => {
    setEditingMemberId(null);
    setNewMember({ name: "", role: "", team: "", email: "", status: "Active" });
  };

  const handleSubmit = async () => {
    if (!newMember.name || !newMember.role || !newMember.team || !newMember.email) {
      alert("Fill fields");
      return;
    }
    const payload = {
      name: newMember.name || "",
      role: newMember.role || "",
      team: newMember.team || "",
      email: newMember.email || "",
      status: newMember.status || "Active"
    };
    try {
      if (editingMemberId) {
        await api.put(`/teams/${editingMemberId}`, payload);
      } else {
        await api.post("/teams", payload);
      }
      handleCancel();
      loadData();
    } catch (err) { 
      alert(err.response?.data?.message || err.message || "Error saving"); 
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove member?")) return;
    try {
      await api.delete(`/teams/${id}`);
      loadData();
    } catch (err) { 
      alert("Error deleting"); 
    }
  };

  return (
    <div className="teams-page">
      {/* MODIFIED: Restructured header container for uniform horizontal line alignment */}
      <div className="teams-header">
        <h1 className="teams-title">Teams Management</h1>
        <div className="top-search-wrapper">
          <input type="text" placeholder="Search Member..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>
      
      <div className="member-form">
        <input type="text" placeholder="Member Name" value={newMember.name} onChange={(e) => setNewMember({ ...newMember, name: e.target.value })} />
        <input type="text" placeholder="Role" value={newMember.role} onChange={(e) => setNewMember({ ...newMember, role: e.target.value })} />
        
        <div className="team-select-wrapper">
          <input type="text" placeholder="Type or Select Team" value={newMember.team} onFocus={() => setShowDropdown(true)} onBlur={() => setTimeout(() => setShowDropdown(false), 200)} onChange={(e) => setNewMember({ ...newMember, team: e.target.value })} />
          {showDropdown && projectsList.length > 0 && (
            <div className="team-select-dropdown">
              {projectsList.map((n, i) => (
                <div key={i} className="team-select-item" onClick={() => setNewMember({ ...newMember, team: n })} onMouseDown={(e) => e.preventDefault()}>{n}</div>
              ))}
            </div>
          )}
        </div>
        
        <input type="email" placeholder="Email" value={newMember.email} onChange={(e) => setNewMember({ ...newMember, email: e.target.value })} />
        <select value={newMember.status} onChange={(e) => setNewMember({ ...newMember, status: e.target.value })}>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        
        <div className="form-buttons-container">
          <button className="add-member-btn" onClick={handleSubmit}>{editingMemberId ? "Save Changes" : "Add Member"}</button>
          {editingMemberId && <button className="cancel-member-btn" onClick={handleCancel}>Cancel</button>}
        </div>
      </div>

      <div className="team-stats">
        <div className="stat-card" onClick={onViewGroups} style={{ cursor: "pointer" }}>
          <h3>Total Teams</h3>
          <p>{[...new Set(members.map((m) => (m.team ? m.team.trim().toLowerCase() : "")).filter(Boolean))].length}</p>
        </div>
        <div className="stat-card"><h3>Active Members</h3><p>{members.filter((m) => m.status === "Active").length}</p></div>
        <div className="stat-card"><h3>Inactive Members</h3><p>{members.filter((m) => m.status === "Inactive").length}</p></div>
      </div>

      <div className="team-table-container">
        <table>
          <thead>
            <tr>
              <th>Member Name</th>
              <th>Role</th>
              <th>Team</th>
              <th>Email</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {members.filter((m) => m.name && m.name.toLowerCase().includes(search.toLowerCase())).map((m) => {
              const uid = m.id || m._id;
              return (
                <tr key={uid}>
                  <td>{m.name}</td>
                  <td>{m.role}</td>
                  <td>{m.team}</td>
                  <td>{m.email}</td>
                  <td><span className={`status-tag ${(m.status || "active").toLowerCase()}`}>{m.status}</span></td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEdit(m)}>Edit</button>
                    <button className="delete-btn" onClick={() => handleDelete(uid)}>Remove</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Teams;