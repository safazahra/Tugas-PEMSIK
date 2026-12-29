import { Link } from "react-router-dom";

const PageNotFound = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="max-w-lg text-center">
        <p className="text-7xl font-bold text-blue-600">404</p>
        <h1 className="mt-4 text-2xl font-semibold text-gray-800">
          Maaf, halaman tidak ditemukan
        </h1>
        <p className="mt-2 text-gray-600">
          Alamat yang Anda buka tidak tersedia atau telah dipindahkan.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
        >
          Kembali ke halaman Login
        </Link>
      </div>
    </main>
  );
};

export default PageNotFound;
