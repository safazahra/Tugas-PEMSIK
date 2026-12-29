import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import Input from "@/Pages/Auth/Components/Input";
import Label from "@/Pages/Auth/Components/Label";
import Button from "@/Pages/Auth/Components/Button";
import Card from "@/Pages/Auth/Components/Card";
import Heading from "@/Pages/Auth/Components/Heading";
import Form from "@/Pages/Auth/Components/Form";
import { findUserByEmail, registerUser } from "@/api/authService";
import { getAllRoles } from "@/api/roleService";
import { getErrorMessage } from "@/api/axios";
import { toastSuccess, toastError } from "@/helpers/toast";

const formAwal = { nama: "", email: "", password: "", konfirmasi: "" };

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(formAwal);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nama = form.nama.trim();
    const email = form.email.trim().toLowerCase();

    if (form.password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }
    if (form.password !== form.konfirmasi) {
      setError("Konfirmasi password tidak sama.");
      return;
    }

      try {
      setLoading(true);

      // GET: cek apakah email sudah terdaftar
      const sudahAda = await findUserByEmail(email);
      if (sudahAda) {
        setError("Email sudah terdaftar. Silakan login.");
        toastError("Registrasi gagal! Email sudah terdaftar.");
        return;
      }

      // GET: ambil role "User" sebagai role bawaan
      const roles = await getAllRoles();
      const roleUser = roles.find((r) => r.nama === "User");

      // POST: simpan user baru beserta role dan permission bawaannya
      await registerUser({
        nama,
        email,
        password: form.password,
        roleId: roleUser?.id ?? 3,
        permissions: roleUser?.permissions ?? [],
      });

      setError("");
      toastSuccess("Registrasi berhasil! Silakan login.");
      navigate("/");
    } catch (err) {
      const pesan = getErrorMessage(err, "Registrasi gagal.");
      setError(pesan);
      toastError(pesan);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-md">
      <Heading as="h2">Registrasi</Heading>
      <Form onSubmit={handleSubmit}>
        <div>
          <Label htmlFor="nama">Nama Lengkap</Label>
          <Input id="nama" name="nama" value={form.nama} onChange={handleChange}
            placeholder="Masukkan nama lengkap" required />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" name="email" value={form.email}
            onChange={handleChange} placeholder="Masukkan email" required />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" name="password" value={form.password}
            onChange={handleChange} placeholder="Minimal 6 karakter" required />
        </div>
        <div>
          <Label htmlFor="konfirmasi">Konfirmasi Password</Label>
          <Input id="konfirmasi" type="password" name="konfirmasi" value={form.konfirmasi}
            onChange={handleChange} placeholder="Ulangi password" required />
        </div>
        {error && (
          <p role="alert" className="text-sm text-red-600">{error}</p>
        )}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Memproses..." : "Daftar"}
        </Button>
      </Form>
      <p className="text-sm text-center text-gray-600 mt-4">
        Sudah punya akun?{" "}
        <RouterLink to="/" className="text-blue-500 hover:underline">Login</RouterLink>
      </p>
    </Card>
  );
};

export default Register;