import React from "react";
import ReactDOM from "react-dom/client";
import { Navigate, createBrowserRouter, RouterProvider } from "react-router-dom";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./App.css";

import AuthLayout from "@/Pages/Auth/AuthLayout";
import AdminLayout from "@/Pages/Admin/AdminLayout";
import ProtectedRoute from "@/Pages/Auth/ProtectedRoute";
import PermissionRoute from "@/Pages/Auth/PermissionRoute";

import Login from "@/Pages/Auth/Login/Login";
import Register from "@/Pages/Auth/Register/Register";
import Dashboard from "@/Pages/Admin/Dashboard/Dashboard";
import Mahasiswa from "@/Pages/Admin/Mahasiswa/Mahasiswa";
import MahasiswaDetail from "@/Pages/Admin/MahasiswaDetail/MahasiswaDetail";
import Dosen from "@/Pages/Admin/Dosen/Dosen";
import MataKuliah from "@/Pages/Admin/MataKuliah/MataKuliah";
import Kelas from "@/Pages/Admin/Kelas/Kelas";
import User from "@/Pages/Admin/User/User";
import PageNotFound from "@/Pages/Error/PageNotFound";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

// Satu QueryClient untuk seluruh aplikasi (mengelola cache data dari API)
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

// Membungkus halaman dengan pengecekan permission
const protect = (permission, page) => (
  <PermissionRoute permission={permission}>{page}</PermissionRoute>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthLayout />,
    children: [
      { index: true, element: <Login /> },
      { path: "register", element: <Register /> },
    ],
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="dashboard" /> },
      { path: "dashboard", element: protect("dashboard.view", <Dashboard />) },
      {
        path: "mahasiswa",
        children: [
          { index: true, element: protect("mahasiswa.view", <Mahasiswa />) },
          { path: ":nim", element: protect("mahasiswa.view", <MahasiswaDetail />) },
        ],
      },
      { path: "dosen", element: protect("dosen.view", <Dosen />) },
      { path: "mata-kuliah", element: protect("matakuliah.view", <MataKuliah />) },
      { path: "kelas", element: protect("kelas.view", <Kelas />) },
      { path: "user", element: protect("user.manage", <User />) },
    ],
  },
  { path: "*", element: <PageNotFound /> },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />

      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
      />

      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </React.StrictMode>
);