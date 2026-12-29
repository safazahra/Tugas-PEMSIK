import { NavLink } from "react-router-dom";
import { can, getUser } from "@/helpers/auth";

// Daftar menu beserta permission yang dibutuhkan untuk melihatnya
const menus = [
  { to: "/admin/dashboard", label: "Dashboard", icon: "🏠", permission: "dashboard.view", end: true },
  { to: "/admin/mahasiswa", label: "Mahasiswa", icon: "🎓", permission: "mahasiswa.view" },
  { to: "/admin/dosen", label: "Dosen", icon: "👨‍🏫", permission: "dosen.view" },
  { to: "/admin/mata-kuliah", label: "Mata Kuliah", icon: "📚", permission: "matakuliah.view" },
  { to: "/admin/kelas", label: "Kelas", icon: "🏫", permission: "kelas.view" },
  { to: "/admin/user", label: "Manajemen User", icon: "🔐", permission: "user.manage" },
];

const Sidebar = () => {
  const user = getUser();

  return (
    <aside className="bg-blue-800 text-white min-h-screen transition-all duration-300 w-20 lg:w-64">
      <div className="flex justify-between items-center p-4 border-b border-blue-700">
        <span className="text-2xl font-bold hidden lg:block truncate">
          {user?.name ?? "Admin"}
        </span>
      </div>
      <nav className="p-4 space-y-2">
        {menus
          .filter((menu) => can(menu.permission))
          .map((menu) => (
            <NavLink
              key={menu.to}
              to={menu.to}
              end={menu.end}
              className={({ isActive }) =>
                `flex items-center space-x-2 px-4 py-2 rounded ${
                  isActive ? "bg-blue-700" : "hover:bg-blue-700"
                }`
              }
            >
              <span className="text-lg">{menu.icon}</span>
              <span className="menu-text hidden lg:inline">{menu.label}</span>
            </NavLink>
          ))}
      </nav>
    </aside>
  );
};

export default Sidebar;