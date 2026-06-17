import { useState, useEffect } from "react";
import "./Settings.css";
import api from "../services/api";

function Settings() {
  const [profile, setProfile] = useState({ name: "", email: "", role: "", joined: "" });
  const [password, setPassword] = useState({ current: "", newPassword: "" });
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("dashboard-theme") || "Light Mode");

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const res = await api.get("/settings");
        if (res.data) {
          setProfile({
            name: res.data.name || "N/A",
            email: res.data.email || "N/A",
            role: res.data.role || "N/A",
            joined: res.data.created_at ? new Date(res.data.created_at).toLocaleDateString() : "N/A"
          });
        }
      } catch (err) {
        console.error("Error loading settings:", err);
      }
    };
    loadSettings();
  }, []);

  const updatePassword = async () => {
    if (!password.current || !password.newPassword) {
      alert("Please fill in both fields");
      return;
    }
    setLoading(true);
    try {
      await api.put("/api/settings/password", password);
      alert("Password updated successfully");
      setPassword({ current: "", newPassword: "" });
    } catch (err) {
      alert(err.response?.data?.message || "Error updating password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="settings-page">
      <h1>⚙️ Settings</h1>
      <div className="settings-grid">
        <div className="settings-card">
          <h3>👤 Member Profile</h3>
          <label>Full Name</label>
          <p className="info-text">{profile.name}</p>
          <label>Email Address</label>
          <p className="info-text">{profile.email}</p>
          <label>Role</label>
          <p className="info-text">{profile.role}</p>
          <label>Member Since</label>
          <p className="info-text">{profile.joined}</p>
        </div>

        <div className="settings-card">
          <h3>🔒 Security</h3>
          <input type="password" value={password.current} onChange={(e) => setPassword({...password, current: e.target.value})} placeholder="Current Password" />
          <input type="password" value={password.newPassword} onChange={(e) => setPassword({...password, newPassword: e.target.value})} placeholder="New Password" />
          <button onClick={updatePassword} disabled={loading}>{loading ? "Updating..." : "Update Password"}</button>
        </div>

        <div className="settings-card">
          <h3>🎨 Appearance</h3>
          <select value={theme} onChange={(e) => setTheme(e.target.value)}>
            <option>Light Mode</option>
            <option>Dark Mode</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default Settings;