import { useState } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";

import KelasModal from "./KelasModal";
import KelasTable from "./KelasTable";

import { useKelas, useCreateKelas, useUpdateKelas, useDeleteKelas } from "@/Utils/useKelas";
import { useDosen } from "@/Utils/useDosen";
import { useMataKuliah, useUpdateMataKuliah } from "@/Utils/useMataKuliah";
import { useMahasiswa } from "@/Utils/useMahasiswa";
import { validasiKelas } from "@/Utils/sks";
import { getErrorMessage } from "@/api/axios";
import { can } from "@/helpers/auth";
import { confirmSwal } from "@/helpers/swal";
import { toastSuccess, toastError } from "@/helpers/toast";

const Kelas = () => {
  // Empat query: kelas, dosen, mata kuliah, dan mahasiswa
  const kl = useKelas();
  const ds = useDosen();

  const mk = useMataKuliah();
  const mh = useMahasiswa();

  const kelas = kl.data ?? [];
  const dosen = ds.data ?? [];
  const matakuliah = mk.data ?? [];
  const mahasiswa = mh.data ?? [];
  const queries = [kl, ds, mk, mh];
  const isLoading = queries.some((q) => q.isLoading);
  const isError = queries.some((q) => q.isError);
  const error = queries.find((q) => q.error)?.error;
  const updateMataKuliah = useUpdateMataKuliah();

  const createKelas = useCreateKelas();
  const updateKelas = useUpdateKelas();
  const deleteKelas = useDeleteKelas();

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

    const kodeSudahAda = kelas.some(
      (m) => m.kode.toLowerCase() === kodeBaru && m.id !== selected?.id
    );

    if (kodeSudahAda) {
      toastError("Kode kelas sudah digunakan!");
      return false;
    }

    const payload = {
      kode: data.kode.trim(),
      nama: data.nama.trim(),
      kapasitas: Number(data.kapasitas),
      dosenId: Number(data.dosenId),
      mataKuliahId: Number(data.mataKuliahId),
      mahasiswaIds: data.mahasiswaIds,
    };

    const pesan = validasiKelas(payload, {
      kelas, matakuliah, dosen, mahasiswa, idEdit: selected?.id,
    });
    if (pesan) {
      toastError(pesan);
      return false;
    }

    try {
      if (selected) {
        await updateKelas.mutateAsync({ id: selected.id, payload });
        toastSuccess("Data kelas berhasil diperbarui!");
      } else {
        await createKelas.mutateAsync(payload);
        toastSuccess("Data kelas berhasil disimpan!");
      }
      // Samakan dosen pengampu di data mata kuliah
      const dipilih = matakuliah.find((m) => m.id === payload.mataKuliahId);
      if (dipilih.dosenId !== payload.dosenId) {
        await updateMataKuliah.mutateAsync({
          id: dipilih.id,
          payload: { ...dipilih, dosenId: payload.dosenId },
        });
      }
      return true;
    } catch (err) {
      toastError(getErrorMessage(err, "Gagal menyimpan data kelas."));
      return false;
    }
  };

  // Hapus (DELETE) lewat mutation
  const handleDelete = async (id) => {
    const yakin = await confirmSwal({
      title: "Hapus Kelas?",
      text: "Data kelas yang dihapus tidak dapat dikembalikan.",
      confirmButtonText: "Ya, Hapus",
      cancelButtonText: "Batal",
    });

    if (!yakin) return;

    try {
      await deleteKelas.mutateAsync(id);
      toastSuccess("Data kelas berhasil dihapus!");
    } catch (err) {
      toastError(getErrorMessage(err, "Gagal menghapus data kelas."));
    }
  };

  return (
    <>
      <Card>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <Heading as="h2" align="left">Daftar Kelas</Heading>
            <p className="text-sm text-gray-500 mt-1">Kelola data kelas.</p>
          </div>

          {can("kelas.create") && (
            <Button onClick={openAddModal}>+ Tambah Kelas</Button>
          )}
        </div>

        {isError && (
          <p role="alert" className="mb-4 text-sm text-red-600">
            {getErrorMessage(error, "Gagal memuat data kelas.")}
          </p>
        )}

        <KelasTable
          kelas={kelas}
          dosen={dosen}
          matakuliah={matakuliah}
          mahasiswa={mahasiswa}
          loading={isLoading}
          openEditModal={openEditModal}
          onDelete={handleDelete}
        />
      </Card>

      <KelasModal
        isModalOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        selectedKelas={selected}
        dosen={dosen}
        matakuliah={matakuliah}
        mahasiswa={mahasiswa}
        kelas={kelas}
      />
    </>
  );
};

export default Kelas;