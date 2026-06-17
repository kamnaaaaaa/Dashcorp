import api from "./api";

export const getTasks=()=>
api.get("/tasks");

export const getMyTasks=()=>
api.get("/tasks/my-tasks");

export const createTask=(task)=>
api.post("/tasks",task);

export const updateTaskStatus=(id,status)=>
api.patch(`/tasks/${id}/status`,{
status
});

export const assignTask=(id,assigned_to)=>
api.put(`/tasks/${id}/assign`,{
assigned_to
});

export const deleteTask = (id) =>
  api.delete(`/tasks/${id}`);


