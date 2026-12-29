import Button from "@/Pages/Admin/Components/Button";
import Pagination from "@/Pages/Admin/Components/Pagination";
import { usePagination } from "@/Utils/usePagination";

const UserTable = ({ users, roles, loading, onAtur }) => {
  const pg = usePagination(users);

  // Cari nama role berdasarkan roleId
  const namaRole = (id) => roles.find((r) => r.id === id)?.nama ?? "-";

  // Warna badge berbeda untuk tiap role
  const warnaRole = (nama) => {
    if (nama === "Admin") return "bg-purple-100 text-purple-700";
    if (nama === "Operator") return "bg-blue-100 text-blue-700";
    return "bg-gray-100 text-gray-700";
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-gray-700">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="px-4 py-3 text-left">No</th>
            <th className="px-4 py-3 text-left">Nama</th>
            <th className="px-4 py-3 text-left">Email</th>
            <th className="px-4 py-3 text-left">Role</th>
            <th className="px-4 py-3 text-left">Jumlah Permission</th>
            <th className="px-4 py-3 text-center">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan="6" className="px-4 py-8 text-center text-gray-500">
                Memuat data user...
              </td>
            </tr>
          ) : users.length > 0 ? (
            pg.paged.map((u, index) => (
              <tr key={u.id} className="border-b odd:bg-white even:bg-gray-50 hover:bg-blue-50">
                <td className="px-4 py-3">{pg.startIndex + index + 1}</td>
                <td className="px-4 py-3">{u.nama}</td>
                <td className="px-4 py-3">{u.email}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${warnaRole(
                      namaRole(u.roleId)
                    )}`}
                  >
                    {namaRole(u.roleId)}
                  </span>
                </td>
                <td className="px-4 py-3">{u.permissions?.length ?? 0} izin</td>
                <td className="px-4 py-3">
                  <div className="flex justify-center">
                    <Button size="sm" variant="warning" onClick={() => onAtur(u)}>
                      Atur Akses
                    </Button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="px-4 py-8 text-center text-gray-500">
                Belum ada data user.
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
        label="user"
      />
    </div>
  );
};

export default UserTable;