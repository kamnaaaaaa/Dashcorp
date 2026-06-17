import api from "./api";

export const getProjects=()=>api.get("/projects");

export const getProjectById=(id)=>
api.get(`/projects/${id}`);

export const createProject=(project)=>
api.post("/projects",project);

export const deleteProject=(id)=>
api.delete(`/projects/${id}`);

export const updateProject = (id, projectData) => 
api.put(`/projects/${id}`, projectData);

export const assignManager=(id,managerId)=>
api.put(`/projects/${id}/manager`,{
managerId
});

export const getUsers = async () => {
  try {
    return await axios.get(`${API_URL}/users`); 
  } catch (error) {
    console.error("Error in getUsers API call:", error);
    throw error;
  }
};