import api from "./axios";

const URL = "/mahasiswa";

export const getAllMahasiswa = async () => (await api.get(URL)).data;

// GET satu mahasiswa berdasarkan NIM (dipakai halaman Detail)
export const getMahasiswaByNim = async (nim) => {
  const { data } = await api.get(URL, { params: { nim } });
  return data[0] ?? null;
};

export const createMahasiswa = async (payload) => (await api.post(URL, payload)).data;
export const updateMahasiswa = async (id, payload) =>
  (await api.put(`${URL}/${id}`, payload)).data;
export const deleteMahasiswa = async (id) => api.delete(`${URL}/${id}`);