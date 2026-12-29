// Aturan SKS dipusatkan di sini agar dipakai semua halaman
export const DEFAULT_MAKS = { dosen: 12, mahasiswa: 24 };

export const sksKelas = (kelas, matakuliah) =>
  Number(matakuliah.find((m) => m.id === kelas.mataKuliahId)?.sks ?? 0);

const jumlahkan = (daftar, matakuliah) =>
  daftar.reduce((total, k) => total + sksKelas(k, matakuliah), 0);

export const sksDosen = (dosenId, kelas, matakuliah) =>
  jumlahkan(kelas.filter((k) => k.dosenId === dosenId), matakuliah);

export const sksMahasiswa = (mhsId, kelas, matakuliah) =>
  jumlahkan(kelas.filter((k) => k.mahasiswaIds?.includes(mhsId)), matakuliah);

// Mengembalikan pesan kesalahan, atau null jika kelas boleh disimpan
export const validasiKelas = (data, { kelas, matakuliah, dosen, mahasiswa, idEdit }) => {
  const lain = kelas.filter((k) => k.id !== idEdit);
  const semua = [...lain, data];
  const mk = matakuliah.find((m) => m.id === data.mataKuliahId);
  const dsn = dosen.find((d) => d.id === data.dosenId);
  if (!mk || !dsn) return "Mata kuliah dan dosen wajib dipilih!";

  if (lain.some((k) => k.mataKuliahId === mk.id && k.dosenId !== dsn.id))
    return `${mk.nama} sudah diampu dosen lain. 1 mata kuliah hanya boleh 1 dosen.`;

  const maksDosen = dsn.maxSks ?? DEFAULT_MAKS.dosen;
  const bebanDosen = sksDosen(dsn.id, semua, matakuliah);
  if (bebanDosen > maksDosen)
    return `SKS ${dsn.nama} menjadi ${bebanDosen}, melebihi maksimal ${maksDosen}.`;

  if (data.mahasiswaIds.length > data.kapasitas)
    return "Jumlah mahasiswa melebihi kapasitas kelas.";

  for (const id of data.mahasiswaIds) {
    const m = mahasiswa.find((x) => x.id === id);
    if (!m) continue;
    if (lain.some((k) => k.mataKuliahId === mk.id && k.mahasiswaIds?.includes(id)))
      return `${m.nama} sudah mengambil ${mk.nama} di kelas lain.`;
    const maks = m.maxSks ?? DEFAULT_MAKS.mahasiswa;
    const total = sksMahasiswa(id, semua, matakuliah);
    if (total > maks) return `SKS ${m.nama} menjadi ${total}, melebihi maksimal ${maks}.`;
  }
  return null;
};