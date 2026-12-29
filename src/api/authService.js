import api from "./axios";

export const loginUser = async (email, password) => {
  const { data } = await api.get("/users", { params: { email, password } });
  return data[0] ?? null;
};

export const findUserByEmail = async (email) => {
  const { data } = await api.get("/users", { params: { email } });
  return data[0] ?? null;
};

export const registerUser = async (payload) => {
  const { data } = await api.post("/users", payload);
  return data;
};