import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// Membuat satu set hooks (daftar, tambah, ubah, hapus) untuk satu menu
export const createCrudHooks = ({ key, api }) => {
  // GET: ambil daftar data, hasilnya disimpan di cache dengan nama [key]
  const useList = () => useQuery({ queryKey: [key], queryFn: api.getAll });

  // POST: tambah data, lalu segarkan cache
  const useCreate = () => {
    const queryClient = useQueryClient();

    return useMutation({
      mutationFn: api.create,
      onSuccess: () => queryClient.invalidateQueries({ queryKey: [key] }),
    });
  };

  // PUT: ubah data, lalu segarkan cache
  const useUpdate = () => {
    const queryClient = useQueryClient();

    return useMutation({
      mutationFn: ({ id, payload }) => api.update(id, payload),
      onSuccess: () => queryClient.invalidateQueries({ queryKey: [key] }),
    });
  };

  // DELETE: hapus data, lalu segarkan cache
  const useDelete = () => {
    const queryClient = useQueryClient();

    return useMutation({
      mutationFn: (id) => api.remove(id),
      onSuccess: () => queryClient.invalidateQueries({ queryKey: [key] }),
    });
  };

  return { useList, useCreate, useUpdate, useDelete };
};