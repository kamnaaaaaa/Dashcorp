const db=require("../config/db");
const createTask=async({
project_id,
title,
description,
assigned_to,
priority="MEDIUM"
})=>{
const [result]=await db.execute(
`INSERT INTO tasks(project_id,title,description,assigned_to,priority,status) VALUES(?,?,?,?,?,'TODO')`,
[
project_id,
title,
description,
assigned_to??null,
priority
]
);
return result;
};

const getTasks = async () => {
const [tasks] = await db.execute(`
SELECT
t.*,
u1.name AS assigned_to_name,
u2.name AS assigned_by_name
FROM tasks t
LEFT JOIN users u1 ON t.assigned_to=u1.id
LEFT JOIN users u2 ON t.assigned_by=u2.id
ORDER BY t.id DESC
`);
return tasks;
};

const updateTaskStatus=async(id,status)=>{
const [result]=await db.execute(
`UPDATE tasks SET status=? WHERE id=?`,
[status,id]
);
return result;
};

const assignTask=async(taskId,assignedTo,assignedBy)=>{
const[result]=await db.execute(
"UPDATE tasks SET assigned_to=?,assigned_by=? WHERE id=?",
[assignedTo,assignedBy,taskId]
);
return result;
};

const getMyTasks=async(userId)=>{
const[tasks]=await db.execute(
`SELECT * FROM tasks WHERE assigned_to=?`,
[userId]
);
return tasks;
};

const deleteTaskById = async (id) => {
  const [result] = await db.execute("DELETE FROM tasks WHERE id = ?", [id]);
  return result.affectedRows > 0;
};

module.exports={
createTask,
getTasks,
updateTaskStatus,
assignTask,
getMyTasks,
deleteTaskById
};