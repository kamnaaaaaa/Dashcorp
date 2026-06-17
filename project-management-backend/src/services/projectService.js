const db=require("../config/db");

const createProject=async({
name,description,status,created_by,manager_id,progress,team_size})=>{
const [result]=await db.execute(
`INSERT INTO projects
(name,description,status,created_by,manager_id,progress,team_size)
VALUES(?,?,?,?,?,?,?)`,
[name,description,status,created_by,manager_id,progress,team_size]
);
return result;
};

const getProjects=async()=>{
const [projects]=await db.execute(
`SELECT * FROM projects ORDER BY id DESC`
);
return projects;
};

const getProjectById=async(id)=>{
const [project]=await db.execute(
`SELECT * FROM projects WHERE id=?`,
[id]
);
return project[0];
};

const deleteProject=async(id)=>{
const [result]=await db.execute(
`DELETE FROM projects WHERE id=?`,
[id]
);
return result;
};

const updateProject = async (id, {name, description, status, manager_id, progress, team_size}) => {
  const [result] = await db.execute(
    `UPDATE projects 
     SET name=?, description=?, status=?, manager_id=?, progress=?, team_size=? 
     WHERE id=?`,
    [name, description, status, manager_id || null, progress, team_size, id]
  );
  return result;
};


const assignManager=async(projectId,managerId)=>{
const[result]=await db.execute(
"UPDATE projects SET manager_id=? WHERE id=?",
[managerId,projectId]
);
return result;
};

module.exports={
createProject,
getProjects,
getProjectById,
deleteProject,
updateProject,
assignManager
};