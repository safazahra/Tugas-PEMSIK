import Button from "@/Pages/Admin/Components/Button";
import Pagination from "@/Pages/Admin/Components/Pagination";
import { usePagination } from "@/Utils/usePagination";
import { can } from "@/helpers/auth";

const MataKuliahTable = ({ matakuliah, dosen, loading, openEditModal, onDelete }) => {
  const pg = usePagination(matakuliah);

  // Cari nama dosen berdasarkan dosenId
  const namaDosen = (id) => dosen.find((d) => d.id === id)?.nama ?? "-";

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-gray-700">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="px-4 py-3 text-left">No</th>
            <th className="px-4 py-3 text-left">Kode</th>
            <th className="px-4 py-3 text-left">Mata Kuliah</th>
            <th className="px-4 py-3 text-left">SKS</th>
            <th className="px-4 py-3 text-left">Semester</th>
            <th className="px-4 py-3 text-left">Dosen Pengampu</th>
            <th className="px-4 py-3 text-center">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan="7" className="px-4 py-8 text-center text-gray-500">
                Memuat data mata kuliah...
              </td>
            </tr>
          ) : matakuliah.length > 0 ? (
            pg.paged.map((m, index) => (
              <tr key={m.id} className="border-b odd:bg-white even:bg-gray-50 hover:bg-blue-50">
                <td className="px-4 py-3">{pg.startIndex + index + 1}</td>
                <td className="px-4 py-3">{m.kode}</td>
                <td className="px-4 py-3">{m.nama}</td>
                <td className="px-4 py-3">{m.sks}</td>
                <td className="px-4 py-3">{m.semester}</td>
                <td className="px-4 py-3">{namaDosen(m.dosenId)}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap justify-center gap-2">
                    {can("matakuliah.edit") && (
                      <Button size="sm" variant="warning" onClick={() => openEditModal(m)}>Edit</Button>
                    )}
                    {can("matakuliah.delete") && (
                      <Button size="sm" variant="danger" onClick={() => onDelete(m.id)}>Hapus</Button>
                    )}
                    {!can("matakuliah.edit") && !can("matakuliah.delete") && (
                      <span className="text-gray-400">-</span>
                    )}
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="px-4 py-8 text-center text-gray-500">
                Belum ada data mata kuliah.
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
        label="mata kuliah"
      />
    </div>
  );
};

export default MataKuliahTable;