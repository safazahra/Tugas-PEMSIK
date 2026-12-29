import { useEffect, useState } from "react";

import { PERMISSION_GROUPS } from "@/Data/Permissions";
import { confirmSwal } from "@/helpers/swal";
import { toastError } from "@/helpers/toast";

const UserAccessModal = ({ isModalOpen, onClose, onSubmit, selectedUser, roles }) => {
  const [roleId, setRoleId] = useState("");
  const [permissions, setPermissions] = useState([]);
  const [saving, setSaving] = useState(false);

  // Isi form dengan role dan permission milik user yang dipilih
  useEffect(() => {
    if (selectedUser) {
      setRoleId(String(selectedUser.roleId ?? ""));
      setPermissions(selectedUser.permissions ?? []);
    }
  }, [selectedUser, isModalOpen]);

  // Ganti role: permission otomatis diisi sesuai bawaan role tersebut
  const handleRoleChange = (e) => {
    const idBaru = e.target.value;
    setRoleId(idBaru);

    const role = roles.find((r) => String(r.id) === idBaru);
    setPermissions(role?.permissions ?? []);
  };

  // Centang atau hapus centang satu permission
  const togglePermission = (kode) => {
    setPermissions((prev) =>
      prev.includes(kode) ? prev.filter((p) => p !== kode) : [...prev, kode]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!roleId) {
      toastError("Role wajib dipilih!");
      return;
    }

    const yakin = await confirmSwal({
      title: "Simpan Perubahan Akses?",
      text: `Role dan permission untuk ${selectedUser.nama} akan diperbarui.`,
      confirmButtonText: "Ya, Simpan",
      cancelButtonText: "Batal",
    });

    if (!yakin) return;

    setSaving(true);
    const berhasil = await onSubmit({ roleId: Number(roleId), permissions });
    setSaving(false);

    if (berhasil) onClose();
  };

  if (!isModalOpen || !selectedUser) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] flex flex-col bg-white rounded-xl shadow-2xl"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between border-b p-5">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Atur Akses User</h2>
            <p className="text-sm text-gray-500">
              {selectedUser.nama} ({selectedUser.email})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-red-600 text-2xl"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col min-h-0">
          <div className="p-5 space-y-5 overflow-y-auto">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Role
              </label>
              <select
                value={roleId}
                onChange={handleRoleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              >
                <option value="">-- Pilih role --</option>
                {roles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.nama}
                  </option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">
                Mengganti role akan mengisi ulang permission sesuai bawaan role.
              </p>
            </div>

            <div>
              <p className="block text-sm font-medium text-gray-700 mb-2">
                Permission ({permissions.length} dipilih)
              </p>

              <div className="space-y-3">
                {PERMISSION_GROUPS.map((group) => (
                  <div key={group.menu} className="border rounded-lg p-3">
                    <p className="text-sm font-semibold text-gray-800 mb-2">
                      {group.menu}
                    </p>
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                      {group.items.map((item) => (
                        <label
                          key={item.kode}
                          className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={permissions.includes(item.kode)}
                            onChange={() => togglePermission(item.kode)}
                            className="w-4 h-4 accent-blue-600"
                          />
                          {item.label}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 p-5 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
            >
              {saving ? "Menyimpan..." : "Simpan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserAccessModal;