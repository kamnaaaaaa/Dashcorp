const db = require("../config/db") || require("../db") || require("../config/database");

const getTeams = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM teams ORDER BY createdAt DESC");
    const rows = Array.isArray(result) ? (Array.isArray(result[0]) ? result[0] : result) : (result.rows || []);
    res.status(200).json(rows);
  } catch (err) {
    try {
      await db.query(`
        CREATE TABLE IF NOT EXISTS teams (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          role VARCHAR(255) NOT NULL,
          team VARCHAR(255) NOT NULL,
          email VARCHAR(255) NOT NULL UNIQUE,
          status VARCHAR(50) DEFAULT 'Active',
          createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
      `);
      const res2 = await db.query("SELECT * FROM teams ORDER BY createdAt DESC");
      const rows2 = Array.isArray(res2) ? (Array.isArray(res2[0]) ? res2[0] : res2) : (res2.rows || []);
      res.status(200).json(rows2);
    } catch (dbErr) {
      res.status(500).json({ message: "DB Error: " + dbErr.message });
    }
  }
};

const createTeam = async (req, res) => {
  try {
    const { name, role, team, email, status } = req.body;
    
    const checkResult = await db.query("SELECT * FROM teams WHERE email = ?", [email || ""]);
    const existing = Array.isArray(checkResult) ? (Array.isArray(checkResult[0]) ? checkResult[0] : checkResult) : (checkResult.rows || []);
    
    if (existing && existing.length > 0) {
      return res.status(400).json({ message: "Email already exists" });
    }

    await db.query(
      "INSERT INTO teams (name, role, team, email, status) VALUES (?, ?, ?, ?, ?)",
      [name || "", role || "", team || "", email || "", status || "Active"]
    );
    res.status(201).json({ message: "Member added successfully" });
  } catch (err) {
    res.status(500).json({ message: "Database Save Error: " + err.message });
  }
};

const updateTeam = async (req, res) => {
  try {
    const { name, role, team, email, status } = req.body;
    await db.query(
      "UPDATE teams SET name = ?, role = ?, team = ?, email = ?, status = ? WHERE id = ?",
      [name || "", role || "", team || "", email || "", status || "Active", req.params.id]
    );
    res.status(200).json({ message: "Updated" });
  } catch (err) {
    res.status(500).json({ message: "Update Error: " + err.message });
  }
};

const deleteTeam = async (req, res) => {
  try {
    await db.query("DELETE FROM teams WHERE id = ?", [req.params.id]);
    res.status(200).json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete Error: " + err.message });
  }
};

module.exports = { getTeams, createTeam, updateTeam, deleteTeam };