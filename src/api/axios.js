import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:3001",
  timeout: 90000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === "ECONNABORTED") {
      error.userMessage = "Waktu permintaan habis. Coba lagi.";
    } else if (error.response) {
      error.userMessage = `Terjadi kesalahan pada server (${error.response.status}).`;
    } else {
      error.userMessage =
        "Tidak dapat terhubung ke server. Pastikan API (json-server) sudah berjalan.";
    }
    return Promise.reject(error);
  }
);

export const getErrorMessage = (error, fallback = "Terjadi kesalahan.") =>
  error?.userMessage ?? fallback;

export default api;