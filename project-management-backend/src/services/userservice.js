const db=require("../config/db");
const bcrypt=require("bcryptjs");
const createUser=async({name,email,password,role})=>{
const hash=await bcrypt.hash(password,10);
const [result]=await db.execute("INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)",[name,email,hash,role]);
return result;
};
const getUsers=async()=>{
const [rows]=await db.execute("SELECT id,name,email,role,created_at FROM users");
return rows;
};
const getUserById=async(id)=>{
const [rows]=await db.execute("SELECT id,name,email,role FROM users WHERE id=?",[id]);
return rows[0];
};
const deleteUser=async(id)=>{
const [result]=await db.execute("DELETE FROM users WHERE id=?",[id]);
return result;
};
module.exports={createUser,getUsers,getUserById,deleteUser};