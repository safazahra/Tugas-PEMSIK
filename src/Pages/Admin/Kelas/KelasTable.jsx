import Button from "@/Pages/Admin/Components/Button";
import Pagination from "@/Pages/Admin/Components/Pagination";
import { usePagination } from "@/Utils/usePagination";
import { can } from "@/helpers/auth";

const KelasTable = ({ kelas, dosen, matakuliah, mahasiswa, loading, openEditModal, onDelete }) => {
  const pg = usePagination(kelas);

  // Cari nama dosen berdasarkan dosenId
  const namaDosen = (id) => dosen.find((d) => d.id === id)?.nama ?? "-";

  const mataKuliah = (id) => matakuliah.find((m) => m.id === id);
  const peserta = (ids = []) => mahasiswa.filter((m) => ids.includes(m.id));

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-gray-700">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="px-4 py-3 text-left">No</th>
            <th className="px-4 py-3 text-left">Kode</th>
            <th className="px-4 py-3 text-left">Nama Kelas</th>
            <th className="px-4 py-3 text-left">Mata Kuliah</th>
            <th className="px-4 py-3 text-left">SKS</th>
            <th className="px-4 py-3 text-left">Mahasiswa</th>
            <th className="px-4 py-3 text-left">Dosen Pengampu</th>
            <th className="px-4 py-3 text-center">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan="8" className="px-4 py-8 text-center text-gray-500">
                Memuat data kelas...
              </td>
            </tr>
          ) : kelas.length > 0 ? (
            pg.paged.map((m, index) => (
              <tr key={m.id} className="border-b odd:bg-white even:bg-gray-50 hover:bg-blue-50">
                <td className="px-4 py-3">{pg.startIndex + index + 1}</td>
                <td className="px-4 py-3">{m.kode}</td>
                <td className="px-4 py-3">{m.nama}</td>
                <td className="px-4 py-3">{mataKuliah(m.mataKuliahId)?.nama ?? "-"}</td>
                <td className="px-4 py-3">{mataKuliah(m.mataKuliahId)?.sks ?? 0}</td>
                <td className="px-4 py-3">
                  <details>
                    <summary className="cursor-pointer text-blue-700">
                      {peserta(m.mahasiswaIds).length}/{m.kapasitas}
                    </summary>
                    <ul className="mt-1 text-xs text-gray-600">
                      {peserta(m.mahasiswaIds).map((s) => <li key={s.id}>{s.nama}</li>)}
                    </ul>
                  </details>
                </td>
                <td className="px-4 py-3">{namaDosen(m.dosenId)}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap justify-center gap-2">
                    {can("kelas.edit") && (
                      <Button size="sm" variant="warning" onClick={() => openEditModal(m)}>Edit</Button>
                    )}
                    {can("kelas.delete") && (
                      <Button size="sm" variant="danger" onClick={() => onDelete(m.id)}>Hapus</Button>
                    )}
                    {!can("kelas.edit") && !can("kelas.delete") && (
                      <span className="text-gray-400">-</span>
                    )}
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="px-4 py-8 text-center text-gray-500">
                Belum ada data kelas.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <Pagination
        currentPage={pg.currentPage}
        totalPages={pg.totalPages}
        total={pg.total}
        pageSize={pg.pageSize}
        startIndex={pg.startIndex}
        onPageChange={pg.setPage}
        onPageSizeChange={pg.changePageSize}
        label="kelas"
      />
    </div>
  );
};

export default KelasTable;