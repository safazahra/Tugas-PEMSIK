import { useState } from "react";

// Hook pagination: memotong daftar data menjadi per halaman
export const usePagination = (items, initialPageSize = 5) => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  // Jika data berkurang (mis. dihapus), halaman otomatis mundur
  const currentPage = Math.min(page, totalPages);

  const startIndex = (currentPage - 1) * pageSize;
  const paged = items.slice(startIndex, startIndex + pageSize);

  // Ganti jumlah data per halaman, kembali ke halaman 1
  const changePageSize = (size) => {
    setPageSize(size);
    setPage(1);
  };

  return {
    paged,
    currentPage,
    setPage,
    pageSize,
    changePageSize,
    totalPages,
    total,
    startIndex,
  };
};