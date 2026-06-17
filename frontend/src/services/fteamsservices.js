import api from "./api";
export const getTeams = () => 
    api.get("/api/teams");

export const createTeamMember = (data) => 
    api.post("/api/teams", data);

export const updateTeamMember = (id, data) => 
    api.put(`/api/teams/${id}`, data);

export const deleteTeamMember = (id) => 
    api.delete(`/api/teams/${id}`);