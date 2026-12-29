import { useNavigate, useParams } from "react-router-dom";
import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import { useMahasiswaByNim } from "@/Utils/useMahasiswa";

const MahasiswaDetail = () => {
  const { nim } = useParams();
  const navigate = useNavigate();

  // Ambil data mahasiswa dari API berdasarkan NIM
  const { data: mahasiswa, isLoading, isError } = useMahasiswaByNim(
    decodeURIComponent(nim ?? "")
  );

  if (isLoading) {
    return <p className="text-gray-500">Memuat data mahasiswa...</p>;
  }

  if (isError || !mahasiswa) {
    return (
      <p className="text-red-600">
        Data mahasiswa tidak ditemukan.
      </p>
    );
  }

  return (
    <Card>
      <Heading as="h2" align="left">
        Detail Mahasiswa
      </Heading>

      <table className="w-full text-left text-gray-700">
        <tbody>
          <tr className="border-b">
            <th className="py-3 pr-4">NIM</th>
            <td className="py-3">{mahasiswa.nim}</td>
          </tr>

          <tr className="border-b">
            <th className="py-3 pr-4">Nama</th>
            <td className="py-3">{mahasiswa.nama}</td>
          </tr>

          <tr>
            <th className="py-3 pr-4">Status</th>
            <td className="py-3">
              {mahasiswa.status ? "Aktif" : "Tidak Aktif"}
            </td>
          </tr>
        </tbody>
      </table>

      <button
        type="button"
        onClick={() => navigate("/admin/mahasiswa")}
        className="mt-6 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Kembali ke Mahasiswa
      </button>
    </Card>
  );
};

export default MahasiswaDetail;