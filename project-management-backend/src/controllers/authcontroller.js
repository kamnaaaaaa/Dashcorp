const authService=require("../services/authService");
exports.register=async(req,res,next)=>{
try{
console.log(req.body);
const result=await authService.register(req.body);
res.status(201).json({
success:true,
userId:result.insertId
});
}catch(error){
next(error);
}
};
exports.login=async(req,res,next)=>{
try{
const data=await authService.login(req.body);
res.status(200).json({
success:true,
token:data.token,
user:data.user
});
}catch(error){
next(error);
}
};