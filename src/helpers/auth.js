// Mengambil data user yang sedang login dari localStorage
export const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
};

// Mengecek apakah user yang login punya permission tertentu
export const can = (kode) => {
  const user = getUser();
  return user?.permissions?.includes(kode) ?? false;
};