import { useEffect, useState } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";

import UserTable from "./UserTable";
import UserAccessModal from "./UserAccessModal";

import { getAllUsers, updateUserAccess } from "@/api/userService";
import { getAllRoles } from "@/api/roleService";
import { getErrorMessage } from "@/api/axios";
import { getUser } from "@/helpers/auth";
import { toastSuccess, toastError } from "@/helpers/toast";

const User = () => {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  // GET: ambil semua user dan semua role sekaligus
  const fetchData = async () => {
    try {
      setLoading(true);
      const [us, rl] = await Promise.all([getAllUsers(), getAllRoles()]);
      setUsers(us);
      setRoles(rl);
    } catch (error) {
      toastError(getErrorMessage(error, "Gagal memuat data user."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openAccessModal = (user) => {
    setSelectedUser(user);
    setModalOpen(true);
  };

  // PATCH: simpan perubahan role dan permission user
  const handleSubmit = async ({ roleId, permissions }) => {
    const akunSendiri = getUser()?.id === selectedUser.id;

    // Cegah admin mencabut izin kelola user dari akunnya sendiri
    if (akunSendiri && !permissions.includes("user.manage")) {
      toastError("Izin Manajemen User tidak boleh dicabut dari akun sendiri.");
      return false;
    }

    try {
      const hasil = await updateUserAccess(selectedUser.id, { roleId, permissions });
      setUsers((prev) => prev.map((u) => (u.id === hasil.id ? hasil : u)));

      // Kalau yang diubah akun yang sedang login, perbarui data loginnya
      if (akunSendiri) {
        localStorage.setItem(
          "user",
          JSON.stringify({ ...getUser(), roleId: hasil.roleId, permissions: hasil.permissions })
        );
      }

      toastSuccess("Role dan permission user berhasil diperbarui!");
      return true;
    } catch (error) {
      toastError(getErrorMessage(error, "Gagal memperbarui role dan permission."));
      return false;
    }
  };

  return (
    <>
      <Card>
        <div className="mb-6">
          <Heading as="h2" align="left">
            Manajemen User
          </Heading>
          <p className="text-sm text-gray-500 mt-1">
            Ubah role dan permission setiap user.
          </p>
        </div>

        <UserTable
          users={users}
          roles={roles}
          loading={loading}
          onAtur={openAccessModal}
        />
      </Card>

      <UserAccessModal
        isModalOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        selectedUser={selectedUser}
        roles={roles}
      />
    </>
  );
};

export default User;