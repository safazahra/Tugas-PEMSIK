import { createCrudHooks } from "./createCrudHooks";
import {
  getAllMataKuliah,
  createMataKuliah,
  updateMataKuliah,
  deleteMataKuliah,
} from "@/api/matakuliahService";

const hooks = createCrudHooks({
  key: "matakuliah",
  label: "mata kuliah",
  api: {
    getAll: getAllMataKuliah,
    create: createMataKuliah,
    update: updateMataKuliah,
    remove: deleteMataKuliah,
  },
});

export const useMataKuliah = hooks.useList;
export const useCreateMataKuliah = hooks.useCreate;
export const useUpdateMataKuliah = hooks.useUpdate;
export const useDeleteMataKuliah = hooks.useDelete;