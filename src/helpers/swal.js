import Swal from "sweetalert2";

export const confirmSwal = async ({
  title = "Apakah Anda yakin?",
  text = "",
  confirmButtonText = "Ya",
  cancelButtonText = "Batal",
} = {}) => {
  const result = await Swal.fire({
    title,
    text,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText,
    cancelButtonText,
    confirmButtonColor: "#2563eb",
    cancelButtonColor: "#6b7280",
    reverseButtons: true,
  });

  return result.isConfirmed;
};
