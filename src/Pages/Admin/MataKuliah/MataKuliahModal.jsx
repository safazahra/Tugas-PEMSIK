import { useEffect, useState } from "react";

import { confirmSwal } from "@/helpers/swal";
import { toastError } from "@/helpers/toast";

const formKosong = { kode: "", nama: "", sks: 3, semester: 1, dosenId: "" };

const inputClass =
  "w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400";
const labelClass = "block text-sm font-medium text-gray-700 mb-1";

const MataKuliahModal = ({ isModalOpen, onClose, onSubmit, selectedMataKuliah, dosen }) => {
  const [form, setForm] = useState(formKosong);
  const [saving, setSaving] = useState(false);

  // Isi form saat mode edit, kosongkan saat mode tambah
  useEffect(() => {
    if (selectedMataKuliah) {
      setForm({
        kode: selectedMataKuliah.kode || "",
        nama: selectedMataKuliah.nama || "",
        sks: selectedMataKuliah.sks ?? 3,
        semester: selectedMataKuliah.semester ?? 1,
        dosenId: String(selectedMataKuliah.dosenId ?? ""),
      });
    } else {
      setForm({ ...formKosong });
    }
  }, [selectedMataKuliah, isModalOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.kode.trim() || !form.nama.trim() || !form.dosenId) {
      toastError("Kode, nama, dan dosen pengampu wajib diisi!");
      return;
    }

    const yakin = await confirmSwal({
      title: selectedMataKuliah ? "Simpan Perubahan Data?" : "Simpan Mata Kuliah?",
      text: selectedMataKuliah
        ? "Apakah Anda yakin ingin menyimpan perubahan mata kuliah ini?"
        : "Apakah Anda yakin ingin menyimpan mata kuliah baru ini?",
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
            {selectedMataKuliah ? "Edit Mata Kuliah" : "Tambah Mata Kuliah"}
          </h2>
          <button type="button" onClick={onClose}
            className="text-gray-400 hover:text-red-600 text-2xl">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className={labelClass}>Kode Mata Kuliah</label>
            <input type="text" name="kode" value={form.kode} onChange={handleChange}
              placeholder="Contoh: TIF301" className={inputClass} required />
          </div>
          <div>
            <label className={labelClass}>Nama Mata Kuliah</label>
            <input type="text" name="nama" value={form.nama} onChange={handleChange}
              placeholder="Masukkan nama mata kuliah" className={inputClass} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>SKS</label>
              <input type="number" name="sks" min="1" max="6" value={form.sks}
                onChange={handleChange} className={inputClass} required />
            </div>
            <div>
              <label className={labelClass}>Semester</label>
              <input type="number" name="semester" min="1" max="8" value={form.semester}
                onChange={handleChange} className={inputClass} required />
            </div>
          </div>
          <div>
            <label className={labelClass}>Dosen Pengampu</label>
            <select name="dosenId" value={form.dosenId} onChange={handleChange}
              className={inputClass} required>
              <option value="">-- Pilih dosen --</option>
              {dosen.map((d) => (
                <option key={d.id} value={d.id}>{d.nama}</option>
              ))}
            </select>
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

export default MataKuliahModal;