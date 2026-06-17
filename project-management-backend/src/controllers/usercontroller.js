const userService=require("../services/userService");
exports.createUser=async(req,res,next)=>{
try{
const result=await userService.createUser(req.body);
res.status(201).json({success:true,userId:result.insertId});
}catch(err){
next(err);
}
};
exports.getUsers=async(req,res,next)=>{
try{
const users=await userService.getUsers();
res.json(users);
}catch(err){
next(err);
}
};
exports.getUserById=async(req,res,next)=>{
try{
const user=await userService.getUserById(req.params.id);
if(!user){
return res.status(404).json({success:false,message:"User not found"});
}
res.json(user);
}catch(err){
next(err);
}
};
exports.deleteUser=async(req,res,next)=>{
try{
await userService.deleteUser(req.params.id);
res.json({success:true,message:"User deleted"});
}catch(err){
next(err);
}
};