import { useLocation, useNavigate } from "react-router-dom";
import Button from "@/Pages/Admin/Components/Button";

import { confirmSwal } from "@/helpers/swal";
import { toastSuccess } from "@/helpers/toast";

const judulHalaman = {
  "/admin/dashboard": "Dashboard",
  "/admin/dosen": "Dosen",
  "/admin/mata-kuliah": "Mata Kuliah",
  "/admin/kelas": "Kelas",
  "/admin/user": "Manajemen User",
};

const Header = () => {
  const navigate = useNavigate();

  const { pathname } = useLocation();
  const judul = pathname.startsWith("/admin/mahasiswa")
    ? "Mahasiswa"
    : judulHalaman[pathname] ?? "Admin";

  const toggleProfileMenu = () => {
    const menu = document.getElementById("profileMenu");
    if (menu) menu.classList.toggle("hidden");
  };

  const handleLogout = async () => {
    const yakin = await confirmSwal({
      title: "Konfirmasi Logout",
      text: "Apakah Anda yakin ingin keluar dari halaman Admin?",
      confirmButtonText: "Ya, Logout",
      cancelButtonText: "Batal",
    });

    if (yakin) {
      localStorage.removeItem("user");
      toastSuccess("Logout berhasil. Sampai jumpa!");
      navigate("/", { replace: true });
    }
  };

  return (
    <header className="bg-white shadow-md">
      <div className="flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-semibold text-gray-800">{judul}</h1>

        <div className="relative">
          <Button
            onClick={toggleProfileMenu}
            className="w-8 h-8 rounded-full bg-gray-300 focus:outline-none"
          />

          <div
            id="profileMenu"
            className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg py-2 hidden"
          >
            <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
              Profile
            </a>

            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;