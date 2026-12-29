import api from "./axios";

// GET: ambil semua role beserta permission bawaannya
export const getAllRoles = async () => (await api.get("/roles")).data;