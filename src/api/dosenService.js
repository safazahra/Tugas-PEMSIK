import api from "./axios";

const URL = "/dosen";

export const getAllDosen = async () => (await api.get(URL)).data;
export const createDosen = async (payload) => (await api.post(URL, payload)).data;
export const updateDosen = async (id, payload) =>
  (await api.put(`${URL}/${id}`, payload)).data;
export const deleteDosen = async (id) => api.delete(`${URL}/${id}`);