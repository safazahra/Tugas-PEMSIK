import api from "./axios";

const URL = "/kelas";

export const getAllKelas = async () => (await api.get(URL)).data;
export const createKelas = async (payload) => (await api.post(URL, payload)).data;
export const updateKelas = async (id, payload) =>
  (await api.put(`${URL}/${id}`, payload)).data;
export const deleteKelas = async (id) => api.delete(`${URL}/${id}`);