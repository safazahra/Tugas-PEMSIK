import api from "./axios";

// GET: ambil semua user
export const getAllUsers = async () => (await api.get("/users")).data;

// GET: ambil satu user berdasarkan id
export const getUserById = async (id) => (await api.get(`/users/${id}`)).data;

// PATCH: ubah role dan permission user (hanya dua field ini yang diubah)
export const updateUserAccess = async (id, { roleId, permissions }) =>
  (await api.patch(`/users/${id}`, { roleId, permissions })).data;