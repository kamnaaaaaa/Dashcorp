const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const pool = require("./config/db");
const auth = require("./middleware/auth");
const projectRoutes = require("./routes/projectRoutes");
const taskRoutes = require("./routes/taskRoutes");
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const teamsRoutes = require("./routes/teamsRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/users", userRoutes);
app.use("/api/teams", teamsRoutes);

app.get('/api/settings', auth, async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT name, email, role, created_at FROM users WHERE id = ?', [req.user.id]);
        if (rows.length === 0) return res.status(404).json({ message: "User not found" });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.put('/api/settings/password', auth, async (req, res) => {
    const { current, newPassword } = req.body;
    const userId = req.user.id;
    try {
        const [rows] = await pool.query('SELECT password FROM users WHERE id = ?', [userId]);
        if (rows.length === 0) return res.status(404).json({ message: "User not found" });
        const isMatch = await bcrypt.compare(current, rows[0].password);
        if (!isMatch) return res.status(400).json({ message: "Incorrect current password" });
        const hashedNewPassword = await bcrypt.hash(newPassword, 10);
        await pool.query('UPDATE users SET password = ? WHERE id = ?', [hashedNewPassword, userId]);
        res.json({ message: "Password updated successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.get('/api/events', auth, async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT id, title, date, time FROM events ORDER BY date ASC');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.post('/api/events', auth, async (req, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ message: "Forbidden" });
    const { title, date, time } = req.body;
    try {
        await pool.query('INSERT INTO events (title, date, time) VALUES (?, ?, ?)', [title, date, time]);
        res.status(201).json({ message: "Event created" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.delete('/api/events/:id', auth, async (req, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ message: "Forbidden" });
    try {
        await pool.query('DELETE FROM events WHERE id = ?', [req.params.id]);
        res.json({ message: "Event deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


app.get('/api/dashboard/stats', auth, async (req, res) => {
    try {
        const [[{ totalProjects }]] = await pool.query('SELECT COUNT(*) AS totalProjects FROM projects');
        const [[{ activeTasks }]] = await pool.query('SELECT COUNT(*) AS activeTasks FROM tasks WHERE status = "active"');
        const [[{ employees }]] = await pool.query('SELECT COUNT(*) AS employees FROM users WHERE role = "employee"');
        const [[{ pending }]] = await pool.query('SELECT COUNT(*) AS pending FROM tasks WHERE status = "pending"');
        res.json({ totalProjects, activeTasks, employees, pending });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.put('/api/tasks/:id', auth, async (req, res) => {
    try {
        const { title, description, priority } = req.body;
        const [result] = await pool.query(
            'UPDATE tasks SET title = ?, description = ?, priority = ? WHERE id = ?',
            [title, description, priority, req.params.id]
        );
        res.json({ message: "Task details updated" });
    } catch (err) { res.status(500).json({ message: err.message }); }
});

app.use(errorHandler);

module.exports = app;