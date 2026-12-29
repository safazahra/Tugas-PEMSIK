// Membuat daftar nomor halaman, contoh: 1 ... 4 5 6 ... 10
const getPageNumbers = (current, total) => {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);

  const pages = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push("...");
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push("...");

  pages.push(total);
  return pages;
};

const baseBtn =
  "min-w-9 rounded-lg border px-3 py-1.5 text-sm font-medium transition cursor-pointer";

const Pagination = ({
  currentPage,
  totalPages,
  total,
  pageSize,
  startIndex,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [5, 10, 20],
  label = "data",
}) => {
  if (total === 0) return null;

  const from = startIndex + 1;
  const to = Math.min(startIndex + pageSize, total);

  return (
    <div className="mt-4 flex flex-col gap-3 text-sm text-gray-600 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-wrap items-center gap-3">
        <span>
          Menampilkan {from}-{to} dari {total} {label}
        </span>

        <label className="flex items-center gap-2">
          <span>Per halaman</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="rounded-lg border border-gray-300 bg-white px-2 py-1"
          >
            {pageSizeOptions.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
      </div>

      <nav aria-label="Pagination" className="flex flex-wrap items-center gap-1">
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className={`${baseBtn} border-gray-300 bg-white hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50`}
        >
          Sebelumnya
        </button>

        {getPageNumbers(currentPage, totalPages).map((p, i) =>
          p === "..." ? (
            <span key={`dots-${i}`} className="px-2 text-gray-400">
              ...
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              aria-current={p === currentPage ? "page" : undefined}
              className={`${baseBtn} ${
                p === currentPage
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-gray-300 bg-white hover:bg-blue-50"
              }`}
            >
              {p}
            </button>
          )
        )}

        <button
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className={`${baseBtn} border-gray-300 bg-white hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50`}
        >
          Berikutnya
        </button>
      </nav>
    </div>
  );
};

export default Pagination;