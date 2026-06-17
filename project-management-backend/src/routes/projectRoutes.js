const express=require("express");

const router=express.Router();

const{
createProject,
getProjects,
getProjectById,
deleteProject,
updateProject,
assignManager
}=require("../controllers/projectController");
const auth=require("../middleware/auth");
const authorize=require("../middleware/role");
router.post("/",auth,authorize("ADMIN","CTO","PM"),createProject);
router.get("/",getProjects);
router.get("/:id",getProjectById);
router.delete("/:id",deleteProject);
router.put("/:id", auth, authorize("ADMIN"), updateProject);
router.put("/:id/manager",auth,authorize("ADMIN","CTO"),assignManager);

module.exports=router;