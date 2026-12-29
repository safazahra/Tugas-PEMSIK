import { useEffect, useState } from "react";

import { confirmSwal } from "@/helpers/swal";
import { toastError } from "@/helpers/toast";

const formKosong = { nidn: "", nama: "", email: "", status: true, maxSks: 12 };

const inputClass =
  "w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400";
const labelClass = "block text-sm font-medium text-gray-700 mb-1";

const DosenModal = ({ isModalOpen, onClose, onSubmit, selectedDosen }) => {
  const [form, setForm] = useState(formKosong);
  const [saving, setSaving] = useState(false);

  // Isi form saat mode edit, kosongkan saat mode tambah
  useEffect(() => {
    if (selectedDosen) {
      setForm({
        nidn: selectedDosen.nidn || "",
        nama: selectedDosen.nama || "",
        email: selectedDosen.email || "",
        status: selectedDosen.status ?? true,
        maxSks: selectedDosen.maxSks ?? 12,
      });
    } else {
      setForm({ ...formKosong });
    }
  }, [selectedDosen, isModalOpen]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.nidn.trim() || !form.nama.trim() || !form.email.trim()) {
      toastError("NIDN, nama, dan email dosen wajib diisi!");
      return;
    }

    const yakin = await confirmSwal({
      title: selectedDosen ? "Simpan Perubahan Data?" : "Simpan Data Dosen?",
      text: selectedDosen
        ? "Apakah Anda yakin ingin menyimpan perubahan data dosen ini?"
        : "Apakah Anda yakin ingin menyimpan data dosen baru ini?",
      confirmButtonText: "Ya, Simpan",
      cancelButtonText: "Batal",
    });

    if (!yakin) return;

    setSaving(true);
    const berhasil = await onSubmit(form);
    setSaving(false);

    if (berhasil) onClose();
  };

  if (!isModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-white rounded-xl shadow-2xl" role="dialog" aria-modal="true">
        <div className="flex items-center justify-between border-b p-5">
          <h2 className="text-xl font-bold text-gray-800">
            {selectedDosen ? "Edit Dosen" : "Tambah Dosen"}
          </h2>
          <button type="button" onClick={onClose}
            className="text-gray-400 hover:text-red-600 text-2xl">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className={labelClass}>NIDN</label>
            <input type="text" name="nidn" value={form.nidn} onChange={handleChange}
              placeholder="Masukkan NIDN dosen" className={inputClass} required />
          </div>
          <div>
            <label className={labelClass}>Nama Dosen</label>
            <input type="text" name="nama" value={form.nama} onChange={handleChange}
              placeholder="Masukkan nama dosen" className={inputClass} required />
          </div>
          <div>
            <label className={labelClass}>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange}
              placeholder="Masukkan email dosen" className={inputClass} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Maksimal SKS</label>
            <input type="number" name="maxSks" min="1" max="24" value={form.maxSks} onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2" required />
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" name="status" checked={form.status}
              onChange={handleChange} className="w-4 h-4 accent-blue-600" />
            <label className="text-sm text-gray-700">Status Dosen Aktif</label>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <button type="button" onClick={onClose}
              className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300">
              Batal
            </button>
            <button type="submit" disabled={saving}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60">
              {saving ? "Menyimpan..." : "Simpan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DosenModal;