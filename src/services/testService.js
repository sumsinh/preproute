import api from "../api/axios";

export const getTests = () => api.get("/tests");

export const createTest = data => api.post("/tests", data);

export const getTestById = id => api.get(`/tests/${id}`);

export const updateTest = (id, data) =>
  api.put(`/tests/${id}`, data);