import { useState } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";

import MahasiswaModal from "./MahasiswaModal";
import MahasiswaTable from "./MahasiswaTable";

import {
  useMahasiswa,
  useCreateMahasiswa,
  useUpdateMahasiswa,
  useDeleteMahasiswa,
} from "@/Utils/useMahasiswa";
import { useKelas } from "@/Utils/useKelas";
import { useMataKuliah } from "@/Utils/useMataKuliah";
import { sksMahasiswa, DEFAULT_MAKS } from "@/Utils/sks";
import { getErrorMessage } from "@/api/axios";
import { can } from "@/helpers/auth";
import { confirmSwal } from "@/helpers/swal";
import { toastSuccess, toastError } from "@/helpers/toast";

const Mahasiswa = () => {
  const { data: mahasiswa = [], isLoading, isError, error } = useMahasiswa();
  const { data: kelas = [] } = useKelas();
  const { data: matakuliah = [] } = useMataKuliah();
  const createMahasiswa = useCreateMahasiswa();
  const updateMahasiswa = useUpdateMahasiswa();
  const deleteMahasiswa = useDeleteMahasiswa();

  const [selectedMahasiswa, setSelectedMahasiswa] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const openAddModal = () => {
    setSelectedMahasiswa(null);
    setModalOpen(true);
  };

  const openEditModal = (data) => {
    setSelectedMahasiswa(data);
    setModalOpen(true);
  };

  // Tambah (POST) dan ubah (PUT) lewat mutation
  const handleSubmit = async (data) => {
    const nimBaru = data.nim.trim().toLowerCase();

    const nimSudahAda = mahasiswa.some(
      (m) => m.nim.toLowerCase() === nimBaru && m.id !== selectedMahasiswa?.id
    );

    if (nimSudahAda) {
      toastError("NIM sudah digunakan mahasiswa lain!");
      return false;
    }

    const payload = {
      nim: data.nim.trim(),
      nama: data.nama.trim(),
      status: data.status,
      maxSks: Number(data.maxSks),
    };

    if (selectedMahasiswa && sksMahasiswa(selectedMahasiswa.id, kelas, matakuliah) > payload.maxSks) {
      toastError("Maksimal SKS lebih kecil dari SKS yang sudah diambil!");
      return false;
    }

    try {
      if (selectedMahasiswa) {
        await updateMahasiswa.mutateAsync({ id: selectedMahasiswa.id, payload });
        toastSuccess("Data mahasiswa berhasil diperbarui!");
      } else {
        await createMahasiswa.mutateAsync(payload);
        toastSuccess("Data mahasiswa berhasil disimpan!");
      }
      return true;
    } catch (err) {
      toastError(getErrorMessage(err, "Gagal menyimpan data mahasiswa."));
      return false;
    }
  };

  // Hapus (DELETE) lewat mutation
  const handleDelete = async (id) => {
    if (sksMahasiswa(id, kelas, matakuliah) > 0) {
      toastError("Tidak bisa dihapus karena masih terdaftar di kelas.");
      return;
    }
    const yakin = await confirmSwal({
      title: "Hapus Data Mahasiswa?",
      text: "Data mahasiswa yang dihapus tidak dapat dikembalikan.",
      confirmButtonText: "Ya, Hapus",
      cancelButtonText: "Batal",
    });

    if (!yakin) return;

    try {
      await deleteMahasiswa.mutateAsync(id);
      toastSuccess("Data mahasiswa berhasil dihapus!");
    } catch (err) {
      toastError(getErrorMessage(err, "Gagal menghapus data mahasiswa."));
    }
  };

  return (
    <>
      <Card>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <Heading as="h2" align="left">Daftar Mahasiswa</Heading>
            <p className="text-sm text-gray-500 mt-1">Kelola data mahasiswa.</p>
          </div>

          {can("mahasiswa.create") && (
            <Button onClick={openAddModal}>+ Tambah Mahasiswa</Button>
          )}
        </div>

        {isError && (
          <p role="alert" className="mb-4 text-sm text-red-600">
            {getErrorMessage(error, "Gagal memuat data mahasiswa.")}
          </p>
        )}

        <MahasiswaTable
          mahasiswa={mahasiswa.map((x) => ({
            ...x,
            sksDiambil: sksMahasiswa(x.id, kelas, matakuliah),
            maxSks: x.maxSks ?? DEFAULT_MAKS.mahasiswa,
          }))}
          loading={isLoading}
          openEditModal={openEditModal}
          onDelete={handleDelete}
        />
      </Card>

      <MahasiswaModal
        isModalOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        selectedMahasiswa={selectedMahasiswa}
      />
    </>
  );
};

export default Mahasiswa;