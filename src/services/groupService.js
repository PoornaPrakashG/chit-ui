import api from "./api";

export const getGroups = () => api.get("/chit-groups");
export const addGroup = (data) => api.post("/chit-groups", data);
export const updateGroup = (id, data) => api.put(`/chit-groups/${id}`, data);
export const deleteGroup = (id) => api.delete(`/chit-groups/${id}`);