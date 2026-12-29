import { can } from "@/helpers/auth";

// Menampilkan halaman hanya kalau user punya permission yang dibutuhkan
const PermissionRoute = ({ permission, children }) => {
  if (!can(permission)) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
        <h2 className="text-2xl font-semibold text-red-600 mb-2">
          Akses Ditolak
        </h2>
        <p className="text-gray-600">
          Anda tidak memiliki izin untuk membuka halaman ini.
        </p>
      </div>
    );
  }

  return children;
};

export default PermissionRoute;