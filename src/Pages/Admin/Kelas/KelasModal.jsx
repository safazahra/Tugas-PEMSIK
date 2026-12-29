import { useEffect, useState } from "react";

import { confirmSwal } from "@/helpers/swal";
import { toastError } from "@/helpers/toast";
import { DEFAULT_MAKS, sksDosen, sksMahasiswa } from "@/Utils/sks";

const formKosong = { kode: "", nama: "", kapasitas: 40, dosenId: "", mataKuliahId: "", mahasiswaIds: [] };

const inputClass =
  "w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400";
const labelClass = "block text-sm font-medium text-gray-700 mb-1";

const KelasModal = ({ isModalOpen, onClose, onSubmit, selectedKelas, dosen, matakuliah, mahasiswa, kelas }) => {
  const [form, setForm] = useState(formKosong);
  const [saving, setSaving] = useState(false);

  // Isi form saat mode edit, kosongkan saat mode tambah
  useEffect(() => {
    if (selectedKelas) {
      setForm({
        kode: selectedKelas.kode || "",
        nama: selectedKelas.nama || "",
        kapasitas: selectedKelas.kapasitas ?? 40,
        dosenId: String(selectedKelas.dosenId ?? ""),
        mataKuliahId: String(selectedKelas.mataKuliahId ?? ""),
        mahasiswaIds: selectedKelas.mahasiswaIds ?? [],
      });
    } else {
      setForm({ ...formKosong });
    }
  }, [selectedKelas, isModalOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const lain = kelas.filter((k) => k.id !== selectedKelas?.id);
  const mkDipilih = matakuliah.find((m) => m.id === Number(form.mataKuliahId));
  const sks = Number(mkDipilih?.sks ?? 0);
  // Jika mata kuliah sudah dipakai kelas lain, dosennya terkunci
  const terkunci = lain.find((k) => k.mataKuliahId === mkDipilih?.id);

  const pilihMataKuliah = (e) => {
    const id = Number(e.target.value);
    const mk = matakuliah.find((m) => m.id === id);
    const pakai = lain.find((k) => k.mataKuliahId === id);
    setForm((prev) => ({
      ...prev,
      mataKuliahId: e.target.value,
      dosenId: String(pakai?.dosenId ?? mk?.dosenId ?? ""),
      nama: prev.nama || mk?.nama || "",
    }));
  };

  const toggleMahasiswa = (id) =>
    setForm((prev) => ({
      ...prev,
      mahasiswaIds: prev.mahasiswaIds.includes(id)
        ? prev.mahasiswaIds.filter((x) => x !== id)
        : [...prev.mahasiswaIds, id],
    }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.kode.trim() || !form.nama.trim() || !form.dosenId || !form.mataKuliahId) {
      toastError("Kode, nama, mata kuliah, dan dosen wajib diisi!");
      return;
    }

    const yakin = await confirmSwal({
      title: selectedKelas ? "Simpan Perubahan Data?" : "Simpan Kelas?",
      text: selectedKelas
        ? "Apakah Anda yakin ingin menyimpan perubahan kelas ini?"
        : "Apakah Anda yakin ingin menyimpan kelas baru ini?",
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
      <div className="w-full max-w-lg max-h-[92vh] overflow-y-auto bg-white rounded-xl shadow-2xl" role="dialog" aria-modal="true">
        <div className="flex items-center justify-between border-b p-5">
          <h2 className="text-xl font-bold text-gray-800">
            {selectedKelas ? "Edit Kelas" : "Tambah Kelas"}
          </h2>
          <button type="button" onClick={onClose}
            className="text-gray-400 hover:text-red-600 text-2xl">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className={labelClass}>Mata Kuliah</label>
            <select name="mataKuliahId" value={form.mataKuliahId} onChange={pilihMataKuliah}
              className={inputClass} required>
              <option value="">-- Pilih mata kuliah --</option>
              {matakuliah.map((m) => (
                <option key={m.id} value={m.id}>{m.kode} - {m.nama} ({m.sks} SKS)</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Kode Kelas</label>
            <input type="text" name="kode" value={form.kode} onChange={handleChange}
              placeholder="Contoh: A11.4503" className={inputClass} required />
          </div>
          <div>
            <label className={labelClass}>Nama Kelas</label>
            <input type="text" name="nama" value={form.nama} onChange={handleChange}
              placeholder="Masukkan nama kelas" className={inputClass} required />
          </div>
          <div>
            <label className={labelClass}>Kapasitas</label>
            <input type="number" name="kapasitas" min="1" max="100" value={form.kapasitas}
              onChange={handleChange} className={inputClass} required />
          </div>
          <div>
            <label className={labelClass}>Dosen Pengampu</label>
            <select name="dosenId" value={form.dosenId} onChange={handleChange}
              disabled={!!terkunci} className={inputClass} required>
              <option value="">-- Pilih dosen --</option>
              {dosen.filter((d) => d.status || d.id === Number(form.dosenId)).map((d) => (
                <option key={d.id} value={d.id}>
                  {d.nama} ({sksDosen(d.id, lain, matakuliah)}/{d.maxSks ?? DEFAULT_MAKS.dosen} SKS)
                </option>
              ))}
            </select>
            {terkunci && (
              <p className="text-xs text-amber-600 mt-1">
                Terkunci: mata kuliah ini sudah diampu di kelas {terkunci.kode}.
              </p>
            )}
          </div>
          <div>
            <label className={labelClass}>
              Mahasiswa ({form.mahasiswaIds.length}/{form.kapasitas})
            </label>
            <div className="max-h-48 overflow-y-auto border border-gray-300 rounded-lg divide-y">
              {mahasiswa.filter((m) => m.status || form.mahasiswaIds.includes(m.id)).map((m) => {
                const dipilih = form.mahasiswaIds.includes(m.id);
                const maks = m.maxSks ?? DEFAULT_MAKS.mahasiswa;
                const total = sksMahasiswa(m.id, lain, matakuliah) + (dipilih ? sks : 0);
                const sudahAmbil = lain.some(
                  (k) => k.mataKuliahId === mkDipilih?.id && k.mahasiswaIds?.includes(m.id)
                );
                const penuh = form.mahasiswaIds.length >= Number(form.kapasitas);
                const alasan = sudahAmbil ? "sudah ambil MK ini"
                  : total + (dipilih ? 0 : sks) > maks ? "SKS tidak cukup"
                  : penuh ? "kelas penuh" : "";
                return (
                  <label key={m.id} className="flex items-center gap-2 px-3 py-2 text-sm">
                    <input type="checkbox" checked={dipilih} disabled={!dipilih && !!alasan}
                      onChange={() => toggleMahasiswa(m.id)} />
                    <span className="flex-1">
                      {m.nama}
                      {!dipilih && alasan && <em className="ml-2 text-xs text-red-500">{alasan}</em>}
                    </span>
                    <span className="text-xs text-gray-500">{total}/{maks} SKS</span>
                  </label>
                );
              })}
            </div>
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

export default KelasModal;