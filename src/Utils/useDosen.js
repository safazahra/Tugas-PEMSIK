import { createCrudHooks } from "./createCrudHooks";
import {
  getAllDosen,
  createDosen,
  updateDosen,
  deleteDosen,
} from "@/api/dosenService";

const hooks = createCrudHooks({
  key: "dosen",
  label: "dosen",
  api: {
    getAll: getAllDosen,
    create: createDosen,
    update: updateDosen,
    remove: deleteDosen,
  },
});

export const useDosen = hooks.useList;
export const useCreateDosen = hooks.useCreate;
export const useUpdateDosen = hooks.useUpdate;
export const useDeleteDosen = hooks.useDelete;