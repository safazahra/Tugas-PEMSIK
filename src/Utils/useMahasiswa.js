import { useQuery } from "@tanstack/react-query";

import { createCrudHooks } from "./createCrudHooks";
import {
  getAllMahasiswa,
  getMahasiswaByNim,
  createMahasiswa,
  updateMahasiswa,
  deleteMahasiswa,
} from "@/api/mahasiswaService";

const hooks = createCrudHooks({
  key: "mahasiswa",
  label: "mahasiswa",
  api: {
    getAll: getAllMahasiswa,
    create: createMahasiswa,
    update: updateMahasiswa,
    remove: deleteMahasiswa,
  },
});

export const useMahasiswa = hooks.useList;
export const useCreateMahasiswa = hooks.useCreate;
export const useUpdateMahasiswa = hooks.useUpdate;
export const useDeleteMahasiswa = hooks.useDelete;

// GET satu mahasiswa berdasarkan NIM (untuk halaman Detail)
export const useMahasiswaByNim = (nim) =>
  useQuery({
    queryKey: ["mahasiswa", "nim", nim],
    queryFn: () => getMahasiswaByNim(nim),
    enabled: Boolean(nim),
  });