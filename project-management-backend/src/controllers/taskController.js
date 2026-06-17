const taskService=require("../services/taskService");
exports.createTask=async(req,res,next)=>{
try{
const result=await taskService.createTask(req.body);
res.status(201).json({
success:true,
taskId:result.insertId
});
}catch(error){
next(error);
}
};

exports.getTasks=async(req,res,next)=>{
try{
const tasks=await taskService.getTasks();
res.json(tasks);
}catch(error){
next(error);
}
};

exports.updateTaskStatus=async(req,res,next)=>{
try{
await taskService.updateTaskStatus(
req.params.id,
req.body.status
);
res.json({
success:true,
message:"Task Updated"
});
}catch(error){
next(error);
}
};

exports.assignTask=async(req,res,next)=>{
try{
await taskService.assignTask(
req.params.id,
req.body.assigned_to,
req.user.id
);
res.json({
success:true,
message:"Task assigned successfully"
});
}catch(error){
next(error);
}
};

exports.getMyTasks=async(req,res,next)=>{
try{
const tasks=await taskService.getMyTasks(req.user.id);
res.json(tasks);
}catch(error){
next(error);
}
};


exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await taskService.deleteTaskById(id);
    if (!deleted) {
      return res.status(404).json({ message: "Task not found" });
    }
    return res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    console.error("Error in deleteTask controller:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};