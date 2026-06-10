import api from "../api/axios";

export const createQuestions = data =>
  api.post("/questions/bulk", data);

export const fetchQuestions = data =>
  api.post("/questions/fetchBulk", data);