import { useState, useEffect } from "react";
import api from "../services/api";
import "./TeamGroups.css";

// 1. Accept the onBack prop configuration parameter
function TeamGroups({ onBack }) {
  const [groupedTeams, setGroupedTeams] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAndGroupTeams = async () => {
      try {
        const res = await api.get("/teams");
        const members = res.data || [];

        const groups = members.reduce((acc, member) => {
          const teamName = member.team || "Unassigned / General";
          if (!acc[teamName]) {
            acc[teamName] = [];
          }
          acc[teamName].push(member);
          return acc;
        }, {});

        setGroupedTeams(groups);
      } catch (err) {
        console.error("Error fetching grouped teams:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAndGroupTeams();
  }, []);

  return (
    <div className="team-groups-page">
      <div className="team-groups-header">
        {/* 2. Update button to trigger the simple state return function */}
        <button className="back-btn" onClick={onBack}>
          ← Back to Dashboard
        </button>
        <h1>All Teams Overview</h1>
      </div>

      {loading ? (
        <div className="loading">Loading team distributions...</div>
      ) : Object.keys(groupedTeams).length === 0 ? (
        <div className="no-teams">No teams or members found.</div>
      ) : (
        <div className="teams-grid">
          {Object.entries(groupedTeams).map(([teamName, membersList]) => (
            <div key={teamName} className="team-card">
              <div className="team-card-header">
                <h2>{teamName}</h2>
                <span className="count-badge">{membersList.length} Members</span>
              </div>
              <ul className="member-list">
                {membersList.map((m) => (
                  <li key={m.id || m._id} className="member-item">
                    <div className="member-info">
                      <p className="member-name">{m.name}</p>
                      <p className="member-role">{m.role}</p>
                    </div>
                    <span className={`status-dot ${(m.status || "active").toLowerCase()}`} title={m.status}></span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TeamGroups;