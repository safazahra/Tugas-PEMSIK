import { useEffect, useState } from "react";

import { confirmSwal } from "@/helpers/swal";
import { toastError } from "@/helpers/toast";

const formKosong = {
  nim: "",
  nama: "",
  status: true, maxSks: 24,
};

const MahasiswaModal = ({
  isModalOpen,
  onClose,
  onSubmit,
  selectedMahasiswa,
}) => {
  const [form, setForm] = useState(formKosong);

  // Mengisi form berdasarkan mahasiswa yang dipilih
  useEffect(() => {
    if (selectedMahasiswa) {
      setForm({
        nim: selectedMahasiswa.nim || "",
        nama: selectedMahasiswa.nama || "",
        status: selectedMahasiswa.status ?? true,
        maxSks: selectedMahasiswa.maxSks ?? 24,
      });
    } else {
      setForm({ ...formKosong });
    }
  }, [selectedMahasiswa, isModalOpen]);

  // Mengatur perubahan input
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Konfirmasi sebelum menyimpan
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.nim.trim() || !form.nama.trim()) {
      toastError("NIM dan nama mahasiswa wajib diisi!");
      return;
    }

    const yakin = await confirmSwal({
      title: selectedMahasiswa
        ? "Simpan Perubahan Data?"
        : "Simpan Data Mahasiswa?",
      text: selectedMahasiswa
        ? "Apakah Anda yakin ingin menyimpan perubahan data mahasiswa ini?"
        : "Apakah Anda yakin ingin menyimpan data mahasiswa baru ini?",
      confirmButtonText: "Ya, Simpan",
      cancelButtonText: "Batal",
    });

    if (!yakin) return;

    const berhasil = await onSubmit({
      ...form,
      nim: form.nim.trim(),
      nama: form.nama.trim(),
    });

    if (berhasil !== false) {
      onClose();
    }
  };

  if (!isModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="w-full max-w-md bg-white rounded-xl shadow-2xl"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between border-b p-5">
          <h2 className="text-xl font-bold text-gray-800">
            {selectedMahasiswa
              ? "Edit Mahasiswa"
              : "Tambah Mahasiswa"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-red-600 text-2xl"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              NIM Mahasiswa
            </label>

            <input
              type="text"
              name="nim"
              value={form.nim}
              onChange={handleChange}
              placeholder="Masukkan NIM mahasiswa"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nama Mahasiswa
            </label>

            <input
              type="text"
              name="nama"
              value={form.nama}
              onChange={handleChange}
              placeholder="Masukkan nama mahasiswa"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Maksimal SKS</label>
            <input type="number" name="maxSks" min="1" max="24" value={form.maxSks} onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2" required />
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="status"
              checked={form.status}
              onChange={handleChange}
              className="w-4 h-4 accent-blue-600"
            />

            <label className="text-sm text-gray-700">
              Status Mahasiswa Aktif
            </label>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MahasiswaModal;