import Button from "@/Pages/Admin/Components/Button";
import Pagination from "@/Pages/Admin/Components/Pagination";
import { usePagination } from "@/Utils/usePagination";
import { can } from "@/helpers/auth";

const DosenTable = ({ dosen, loading, openEditModal, onDelete }) => {
  const pg = usePagination(dosen);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-gray-700">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="px-4 py-3 text-left">No</th>
            <th className="px-4 py-3 text-left">NIDN</th>
            <th className="px-4 py-3 text-left">Nama</th>
            <th className="px-4 py-3 text-left">Email</th>
            <th className="px-4 py-3 text-left">SKS Diambil</th>
            <th className="px-4 py-3 text-left">Status</th>
            <th className="px-4 py-3 text-center">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan="7" className="px-4 py-8 text-center text-gray-500">
                Memuat data dosen...
              </td>
            </tr>
          ) : dosen.length > 0 ? (
            pg.paged.map((d, index) => (
              <tr key={d.id} className="border-b odd:bg-white even:bg-gray-50 hover:bg-blue-50">
                <td className="px-4 py-3">{pg.startIndex + index + 1}</td>
                <td className="px-4 py-3">{d.nidn}</td>
                <td className="px-4 py-3">{d.nama}</td>
                <td className="px-4 py-3">{d.email}</td>
                <td className="px-4 py-3 whitespace-nowrap">{d.sksDiambil} / {d.maxSks} SKS</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                      d.status ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    }`}
                  >
                    {d.status ? "Aktif" : "Tidak Aktif"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap justify-center gap-2">
                    {can("dosen.edit") && (
                      <Button size="sm" variant="warning" onClick={() => openEditModal(d)}>Edit</Button>
                    )}
                    {can("dosen.delete") && (
                      <Button size="sm" variant="danger" onClick={() => onDelete(d.id)}>Hapus</Button>
                    )}
                    {!can("dosen.edit") && !can("dosen.delete") && (
                      <span className="text-gray-400">-</span>
                    )}
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="px-4 py-8 text-center text-gray-500">
                Belum ada data dosen.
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
        label="dosen"
      />
    </div>
  );
};

export default DosenTable;