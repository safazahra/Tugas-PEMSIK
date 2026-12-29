export const PERMISSION_GROUPS = [
  {
    menu: "Dashboard",
    items: [{ kode: "dashboard.view", label: "Lihat" }],
  },
  {
    menu: "Mahasiswa",
    items: [
      { kode: "mahasiswa.view", label: "Lihat" },
      { kode: "mahasiswa.create", label: "Tambah" },
      { kode: "mahasiswa.edit", label: "Ubah" },
      { kode: "mahasiswa.delete", label: "Hapus" },
    ],
  },
  {
    menu: "Dosen",
    items: [
      { kode: "dosen.view", label: "Lihat" },
      { kode: "dosen.create", label: "Tambah" },
      { kode: "dosen.edit", label: "Ubah" },
      { kode: "dosen.delete", label: "Hapus" },
    ],
  },
  {
    menu: "Mata Kuliah",
    items: [
      { kode: "matakuliah.view", label: "Lihat" },
      { kode: "matakuliah.create", label: "Tambah" },
      { kode: "matakuliah.edit", label: "Ubah" },
      { kode: "matakuliah.delete", label: "Hapus" },
    ],
  },
  {
  menu: "Kelas",
  items: [
    { kode: "kelas.view", label: "Lihat" },
    { kode: "kelas.create", label: "Tambah" },
    { kode: "kelas.edit", label: "Ubah" },
    { kode: "kelas.delete", label: "Hapus" },
  ],
},
  {
    menu: "Manajemen User",
    items: [{ kode: "user.manage", label: "Kelola" }],
  },
];

// Semua kode permission dalam satu array
export const ALL_PERMISSIONS = PERMISSION_GROUPS.flatMap((group) =>
  group.items.map((item) => item.kode)
);