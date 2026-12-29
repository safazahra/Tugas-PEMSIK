import { useState } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";

import DosenModal from "./DosenModal";
import DosenTable from "./DosenTable";

import {
  useDosen,
  useCreateDosen,
  useUpdateDosen,
  useDeleteDosen,
} from "@/Utils/useDosen";
import { useKelas } from "@/Utils/useKelas";
import { useMataKuliah } from "@/Utils/useMataKuliah";
import { sksDosen, DEFAULT_MAKS } from "@/Utils/sks";
import { getErrorMessage } from "@/api/axios";
import { can } from "@/helpers/auth";
import { confirmSwal } from "@/helpers/swal";
import { toastSuccess, toastError } from "@/helpers/toast";

const Dosen = () => {
  // React Query: data, status loading, dan error datang dari hook
  const { data: dosen = [], isLoading, isError, error } = useDosen();
  const { data: kelas = [] } = useKelas();
  const { data: matakuliah = [] } = useMataKuliah();
  const createDosen = useCreateDosen();
  const updateDosen = useUpdateDosen();
  const deleteDosen = useDeleteDosen();

  const [selectedDosen, setSelectedDosen] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const openAddModal = () => {
    setSelectedDosen(null);
    setModalOpen(true);
  };

  const openEditModal = (data) => {
    setSelectedDosen(data);
    setModalOpen(true);
  };

  // Tambah (POST) dan ubah (PUT) lewat mutation
  const handleSubmit = async (data) => {
    const nidnBaru = data.nidn.trim().toLowerCase();

    const nidnSudahAda = dosen.some(
      (d) => d.nidn.toLowerCase() === nidnBaru && d.id !== selectedDosen?.id
    );

    if (nidnSudahAda) {
      toastError("NIDN sudah digunakan dosen lain!");
      return false;
    }

    const payload = {
      nidn: data.nidn.trim(),
      nama: data.nama.trim(),
      email: data.email.trim(),
      status: data.status,
      maxSks: Number(data.maxSks),
    };

    if (selectedDosen && sksDosen(selectedDosen.id, kelas, matakuliah) > payload.maxSks) {
      toastError("Maksimal SKS lebih kecil dari SKS yang sudah diambil!");
      return false;
    }

    try {
      if (selectedDosen) {
        await updateDosen.mutateAsync({ id: selectedDosen.id, payload });
        toastSuccess("Data dosen berhasil diperbarui!");
      } else {
        await createDosen.mutateAsync(payload);
        toastSuccess("Data dosen berhasil disimpan!");
      }
      return true;
    } catch (err) {
      toastError(getErrorMessage(err, "Gagal menyimpan data dosen."));
      return false;
    }
  };

  // Hapus (DELETE) lewat mutation
  const handleDelete = async (id) => {
    if (sksDosen(id, kelas, matakuliah) > 0) {
      toastError("Tidak bisa dihapus karena masih terdaftar di kelas.");
      return;
    }
    const yakin = await confirmSwal({
      title: "Hapus Data Dosen?",
      text: "Data dosen yang dihapus tidak dapat dikembalikan.",
      confirmButtonText: "Ya, Hapus",
      cancelButtonText: "Batal",
    });

    if (!yakin) return;

    try {
      await deleteDosen.mutateAsync(id);
      toastSuccess("Data dosen berhasil dihapus!");
    } catch (err) {
      toastError(getErrorMessage(err, "Gagal menghapus data dosen."));
    }
  };

  return (
    <>
      <Card>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <Heading as="h2" align="left">Daftar Dosen</Heading>
            <p className="text-sm text-gray-500 mt-1">Kelola data dosen.</p>
          </div>

          {can("dosen.create") && (
            <Button onClick={openAddModal}>+ Tambah Dosen</Button>
          )}
        </div>

        {isError && (
          <p role="alert" className="mb-4 text-sm text-red-600">
            {getErrorMessage(error, "Gagal memuat data dosen.")}
          </p>
        )}

        <DosenTable
          dosen={dosen.map((x) => ({
            ...x,
            sksDiambil: sksDosen(x.id, kelas, matakuliah),
            maxSks: x.maxSks ?? DEFAULT_MAKS.dosen,
          }))}
          loading={isLoading}
          openEditModal={openEditModal}
          onDelete={handleDelete}
        />
      </Card>

      <DosenModal
        isModalOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        selectedDosen={selectedDosen}
      />
    </>
  );
};

export default Dosen;