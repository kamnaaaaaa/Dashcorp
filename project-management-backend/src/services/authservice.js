const db=require("../config/db");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");

const register=async({name,email,password,role})=>{
const [existing]=await db.execute("SELECT id FROM users WHERE email=?",[email]);
if(existing.length)throw new Error("Email already exists");
console.log(name);
console.log(email);
console.log(password);
console.log(role);
const hashedPassword=await bcrypt.hash(password,10);
const [result]=await db.execute("INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)",[name,email,hashedPassword,role]);
return result;
};

const login=async({email,password})=>{
const [users]=await db.execute("SELECT * FROM users WHERE email=?",[email]);
if(!users.length)throw new Error("Invalid credentials");
const user=users[0];
const isMatch=await bcrypt.compare(password,user.password);
if(!isMatch)throw new Error("Invalid credentials");
const token=jwt.sign({id:user.id,role:user.role},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN});
return{token,user:{id:user.id,name:user.name,email:user.email,role:user.role}};
};

module.exports={register,login};