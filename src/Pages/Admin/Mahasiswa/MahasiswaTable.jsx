import { useNavigate } from "react-router-dom";
import Button from "@/Pages/Admin/Components/Button";
import Pagination from "@/Pages/Admin/Components/Pagination";
import { usePagination } from "@/Utils/usePagination";
import { can } from "@/helpers/auth";

const MahasiswaTable = ({ mahasiswa, loading, openEditModal, onDelete }) => {
  const pg = usePagination(mahasiswa);
  const navigate = useNavigate();

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-gray-700">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="px-4 py-3 text-left">No</th>
            <th className="px-4 py-3 text-left">NIM</th>
            <th className="px-4 py-3 text-left">Nama</th>
            <th className="px-4 py-3 text-left">SKS Diambil</th>
            <th className="px-4 py-3 text-left">Status</th>
            <th className="px-4 py-3 text-center">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan="6" className="px-4 py-8 text-center text-gray-500">
                Memuat data mahasiswa...
              </td>
            </tr>
          ) : mahasiswa.length > 0 ? (
            pg.paged.map((m, index) => (
              <tr
                key={m.id}
                className="border-b odd:bg-white even:bg-gray-50 hover:bg-blue-50"
              >
                <td className="px-4 py-3">{pg.startIndex + index + 1}</td>
                <td className="px-4 py-3">{m.nim}</td>
                <td className="px-4 py-3">{m.nama}</td>
                <td className="px-4 py-3 whitespace-nowrap">{m.sksDiambil} / {m.maxSks} SKS</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                      m.status
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {m.status ? "Aktif" : "Tidak Aktif"}
                  </span>
                </td>

                <td className="px-4 py-3">
                  <div className="flex flex-wrap justify-center gap-2">
                    <Button
                      size="sm"
                      variant="info"
                      onClick={() =>
                        navigate(`/admin/mahasiswa/${encodeURIComponent(m.nim)}`)
                      }
                    >
                      Detail
                    </Button>

                    {can("mahasiswa.edit") && (
                      <Button size="sm" variant="warning" onClick={() => openEditModal(m)}>
                        Edit
                      </Button>
                    )}

                    {can("mahasiswa.delete") && (
                      <Button size="sm" variant="danger" onClick={() => onDelete(m.id)}>
                        Hapus
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="px-4 py-8 text-center text-gray-500">
                Belum ada data mahasiswa.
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
        label="mahasiswa"
      />
    </div>
  );
};

export default MahasiswaTable;