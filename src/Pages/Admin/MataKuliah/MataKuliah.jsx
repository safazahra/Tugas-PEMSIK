import { useState } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";

import MataKuliahModal from "./MataKuliahModal";
import MataKuliahTable from "./MataKuliahTable";

import {
  useMataKuliah,
  useCreateMataKuliah,
  useUpdateMataKuliah,
  useDeleteMataKuliah,
} from "@/Utils/useMataKuliah";
import { useDosen } from "@/Utils/useDosen";
import { useKelas } from "@/Utils/useKelas";
import { getErrorMessage } from "@/api/axios";
import { can } from "@/helpers/auth";
import { confirmSwal } from "@/helpers/swal";
import { toastSuccess, toastError } from "@/helpers/toast";

const MataKuliah = () => {
  // Dua query: mata kuliah dan dosen (dosen dipakai untuk dropdown dan nama pengampu)
  const mk = useMataKuliah();
  const ds = useDosen();

  const matakuliah = mk.data ?? [];
  const dosen = ds.data ?? [];
  const isLoading = mk.isLoading || ds.isLoading;
  const isError = mk.isError || ds.isError;
  const error = mk.error ?? ds.error;

  const { data: kelas = [] } = useKelas();
  const createMataKuliah = useCreateMataKuliah();
  const updateMataKuliah = useUpdateMataKuliah();
  const deleteMataKuliah = useDeleteMataKuliah();

  const [selected, setSelected] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const openAddModal = () => {
    setSelected(null);
    setModalOpen(true);
  };

  const openEditModal = (data) => {
    setSelected(data);
    setModalOpen(true);
  };

  // Tambah (POST) dan ubah (PUT) lewat mutation
  const handleSubmit = async (data) => {
    const kodeBaru = data.kode.trim().toLowerCase();

    const kodeSudahAda = matakuliah.some(
      (m) => m.kode.toLowerCase() === kodeBaru && m.id !== selected?.id
    );

    if (kodeSudahAda) {
      toastError("Kode mata kuliah sudah digunakan!");
      return false;
    }

    const payload = {
      kode: data.kode.trim(),
      nama: data.nama.trim(),
      sks: Number(data.sks),
      semester: Number(data.semester),
      dosenId: Number(data.dosenId),
    };

    // SKS dan dosen dikunci jika mata kuliah sudah dipakai kelas
    const dipakai = kelas.some((k) => k.mataKuliahId === selected?.id);
    if (dipakai && (payload.sks !== Number(selected.sks) || payload.dosenId !== selected.dosenId)) {
      toastError("SKS/dosen tidak bisa diubah karena mata kuliah sudah dipakai kelas.");
      return false;
    }

    try {
      if (selected) {
        await updateMataKuliah.mutateAsync({ id: selected.id, payload });
        toastSuccess("Data mata kuliah berhasil diperbarui!");
      } else {
        await createMataKuliah.mutateAsync(payload);
        toastSuccess("Data mata kuliah berhasil disimpan!");
      }
      return true;
    } catch (err) {
      toastError(getErrorMessage(err, "Gagal menyimpan data mata kuliah."));
      return false;
    }
  };

  // Hapus (DELETE) lewat mutation
  const handleDelete = async (id) => {
    if (kelas.some((k) => k.mataKuliahId === id)) {
      toastError("Tidak bisa dihapus karena sudah dipakai kelas.");
      return;
    }
    const yakin = await confirmSwal({
      title: "Hapus Mata Kuliah?",
      text: "Data mata kuliah yang dihapus tidak dapat dikembalikan.",
      confirmButtonText: "Ya, Hapus",
      cancelButtonText: "Batal",
    });

    if (!yakin) return;

    try {
      await deleteMataKuliah.mutateAsync(id);
      toastSuccess("Data mata kuliah berhasil dihapus!");
    } catch (err) {
      toastError(getErrorMessage(err, "Gagal menghapus data mata kuliah."));
    }
  };

  return (
    <>
      <Card>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <Heading as="h2" align="left">Daftar Mata Kuliah</Heading>
            <p className="text-sm text-gray-500 mt-1">Kelola data mata kuliah.</p>
          </div>

          {can("matakuliah.create") && (
            <Button onClick={openAddModal}>+ Tambah Mata Kuliah</Button>
          )}
        </div>

        {isError && (
          <p role="alert" className="mb-4 text-sm text-red-600">
            {getErrorMessage(error, "Gagal memuat data mata kuliah.")}
          </p>
        )}

        <MataKuliahTable
          matakuliah={matakuliah}
          dosen={dosen}
          loading={isLoading}
          openEditModal={openEditModal}
          onDelete={handleDelete}
        />
      </Card>

      <MataKuliahModal
        isModalOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        selectedMataKuliah={selected}
        dosen={dosen}
      />
    </>
  );
};

export default MataKuliah;