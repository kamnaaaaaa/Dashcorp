import api from "./api";

export const getUsers = () =>
api.get("/api/users");

export const getUserById = (id) =>
api.get(`/api/users/${id}`);

export const createUser = (user) =>
api.post("/api/users", user);

export const deleteUser = (id) =>
api.delete(`/api/users/${id}`);