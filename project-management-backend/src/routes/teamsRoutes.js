const express = require("express");
const router = express.Router();

const {
  getTeams,
  createTeam,
  updateTeam,
  deleteTeam
} = require("../controllers/teamsController");

const auth = require("../middleware/auth");
const authorize = require("../middleware/role");

router.get("/", getTeams);
router.post("/", auth, authorize("ADMIN", "CTO", "PM"), createTeam);
router.put("/:id", auth, authorize("ADMIN", "CTO", "PM"), updateTeam);
router.delete("/:id", auth, authorize("ADMIN"), deleteTeam);

module.exports = router;