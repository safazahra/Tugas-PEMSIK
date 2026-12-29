import api from "./axios";

const URL = "/matakuliah";

export const getAllMataKuliah = async () => (await api.get(URL)).data;
export const createMataKuliah = async (payload) => (await api.post(URL, payload)).data;
export const updateMataKuliah = async (id, payload) =>
  (await api.put(`${URL}/${id}`, payload)).data;
export const deleteMataKuliah = async (id) => api.delete(`${URL}/${id}`);