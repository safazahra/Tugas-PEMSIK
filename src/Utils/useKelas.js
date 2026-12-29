import { createCrudHooks } from "./createCrudHooks";
import {
  getAllKelas,
  createKelas,
  updateKelas,
  deleteKelas,
} from "@/api/kelasService";

const hooks = createCrudHooks({
  key: "kelas",
  label: "kelas",
  api: {
    getAll: getAllKelas,
    create: createKelas,
    update: updateKelas,
    remove: deleteKelas,
  },
});

export const useKelas = hooks.useList;
export const useCreateKelas = hooks.useCreate;
export const useUpdateKelas = hooks.useUpdate;
export const useDeleteKelas = hooks.useDelete;