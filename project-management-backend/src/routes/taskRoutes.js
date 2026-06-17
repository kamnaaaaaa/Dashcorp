const express = require("express");
const auth = require("../middleware/auth");
const authorize = require("../middleware/role");

const router = express.Router();

const {
  createTask,
  getTasks,
  updateTaskStatus,
  assignTask,
  getMyTasks,
  deleteTask 
} = require("../controllers/taskController");

router.get("/my-tasks", auth, authorize("DEV"), getMyTasks);
router.post("/", createTask);
router.get("/", getTasks);
router.patch("/:id/status", updateTaskStatus);
router.put("/:id/assign", auth, authorize("PM"), assignTask);

router.delete("/:id", deleteTask);

module.exports = router;