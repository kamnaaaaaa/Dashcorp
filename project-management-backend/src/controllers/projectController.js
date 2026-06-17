const projectService=require("../services/projectService");

exports.createProject=async(req,res,next)=>{
try{
const result=await projectService.createProject(req.body);
res.status(201).json({
success:true,
projectId:result.insertId
});
}catch(error){
if (error.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({
        success: false,
        message: "The provided Manager ID does not exist in the users system."
      });
    }
    next(error);
  }
};  

exports.getProjects=async(req,res,next)=>{
try{
const projects=await projectService.getProjects();
res.json(projects);
}catch(error){
next(error);
}
};

exports.getProjectById=async(req,res,next)=>{
try{
const project=await projectService.getProjectById(req.params.id);
if(!project){
return res.status(404).json({
message:"Project Not Found"
});
}
res.json(project);
}catch(error){
next(error);
}
};

exports.deleteProject=async(req,res,next)=>{
try{
await projectService.deleteProject(req.params.id);
res.json({
success:true,
message:"Project Deleted"
});
}catch(error){
next(error);
}
};

exports.updateProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await projectService.updateProject(id, req.body);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Project Not Found" });
    }
    res.json({
      success: true,
      message: "Project updated successfully"
    });
    } catch (error) {
      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({
          success: false,
          message: "The provided Manager ID does not exist in the users system."
        });
      }
      next(error);
    }
};


exports.assignManager=async(req,res,next)=>{
try{
await projectService.assignManager(
req.params.id,
req.body.manager_id
);
res.json({
success:true,
message:"Manager assigned successfully"
});
}catch(error){
if (error.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({
        success: false,
        message: "The provided Manager ID does not exist in the users system."
      });
    }
    next(error);
  }
};