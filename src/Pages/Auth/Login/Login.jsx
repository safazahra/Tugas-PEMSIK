import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import Input from "@/Pages/Auth/Components/Input";
import Label from "@/Pages/Auth/Components/Label";
import Button from "@/Pages/Auth/Components/Button";
import Link from "@/Pages/Auth/Components/Link";
import Card from "@/Pages/Auth/Components/Card";
import Heading from "@/Pages/Auth/Components/Heading";
import Form from "@/Pages/Auth/Components/Form";
import { loginUser } from "@/api/authService";
import { getErrorMessage } from "@/api/axios";
import { toastSuccess, toastError } from "@/helpers/toast";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);
    const user = await loginUser(form.email.trim().toLowerCase(), form.password);

    if (user) {
      localStorage.setItem(
        "user",
        JSON.stringify({
          id: user.id,
          email: user.email,
          name: user.nama,
          roleId: user.roleId,
          permissions: user.permissions ?? [],
        })
      );
      setError("");
      toastSuccess("Login berhasil! Selamat datang.");
      navigate("/admin/dashboard");
    } else {
      setError("Email atau password salah.");
      toastError("Login gagal! Periksa email dan password Anda.");
    }
  } catch (err) {
    const pesan = getErrorMessage(err, "Login gagal.");
    setError(pesan);
    toastError(pesan);
  } finally {
    setLoading(false);
  }
};
  return (
    <Card className="max-w-md">
      <Heading as="h2">Login</Heading>
      <Form onSubmit={handleSubmit}>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Masukkan email"
            required
          />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Masukkan password"
            required
          />
        </div>
        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
        <div className="flex justify-between items-center">
          <label className="flex items-center">
            <input type="checkbox" className="mr-2" />
            <span className="text-sm text-gray-600">Ingat saya</span>
          </label>
          <Link href="#" className="text-sm">
            Lupa password?
          </Link>
        </div>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Memproses..." : "Login"}
        </Button>
      </Form>
      <p className="text-sm text-center text-gray-600 mt-4">
        Belum punya akun?{" "}
        <RouterLink to="/register" className="text-blue-500 hover:underline">
          Daftar
        </RouterLink>
      </p>
    </Card>
  );
};
export default Login;
