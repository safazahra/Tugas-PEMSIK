import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import Heading from "@/Pages/Admin/Components/Heading";
import ChartCard from "./ChartCard";
import StatCard from "./StatCard";

import { useMahasiswa } from "@/Utils/useMahasiswa";
import { useDosen } from "@/Utils/useDosen";
import { useMataKuliah } from "@/Utils/useMataKuliah";
import { useKelas } from "@/Utils/useKelas";

const COLORS = {
  blue: "#2563eb",
  green: "#16a34a",
  red: "#dc2626",
  amber: "#f59e0b",
  violet: "#7c3aed",
};

// Array kosong yang stabil, supaya useMemo tidak dihitung ulang setiap render
const KOSONG = [];

// Tampilan bila data kosong
const Kosong = () => (
  <div className="h-full flex items-center justify-center text-gray-400">
    Belum ada data.
  </div>
);

const Dashboard = () => {
  const mhs = useMahasiswa();
  const dsn = useDosen();
  const mk = useMataKuliah();
  const kls = useKelas();

  const loading = mhs.isLoading || dsn.isLoading || mk.isLoading || kls.isLoading;
  const error = mhs.error || dsn.error || mk.error || kls.error;

  const mahasiswa = mhs.data ?? KOSONG;
  const dosen = dsn.data ?? KOSONG;
  const matakuliah = mk.data ?? KOSONG;
  const kelas = kls.data ?? KOSONG;

  // Chart 1 (Pie): status mahasiswa
  const statusMahasiswa = useMemo(
    () => [
      { name: "Aktif", value: mahasiswa.filter((x) => x.status).length },
      { name: "Nonaktif", value: mahasiswa.filter((x) => !x.status).length },
    ],
    [mahasiswa]
  );

  // Chart 2 (Bar): total SKS per semester
  const sksPerSemester = useMemo(() => {
    const map = {};
    matakuliah.forEach((m) => {
      map[m.semester] = (map[m.semester] ?? 0) + Number(m.sks);
    });
    return Object.keys(map)
      .sort((a, b) => a - b)
      .map((s) => ({ semester: `Smt ${s}`, sks: map[s] }));
  }, [matakuliah]);

  // Chart 3 (Bar horizontal): kapasitas tiap kelas
  const kapasitasKelas = useMemo(
    () => kelas.map((k) => ({ nama: k.nama, kapasitas: Number(k.kapasitas) })),
    [kelas]
  );

  // Chart 4 (Bar berkelompok): jumlah mata kuliah & kelas yang diampu tiap dosen
  const bebanDosen = useMemo(
    () =>
      dosen
        .map((d) => ({
          nama: d.nama.split(",")[0].replace(/^Dr\.\s*/, ""),
          "Mata Kuliah": matakuliah.filter((m) => m.dosenId === d.id).length,
          Kelas: kelas.filter((k) => k.dosenId === d.id).length,
        }))
        .filter((d) => d["Mata Kuliah"] + d.Kelas > 0),
    [dosen, matakuliah, kelas]
  );

  const totalSks = matakuliah.reduce((sum, m) => sum + Number(m.sks), 0);

  if (error) {
    return (
      <section>
        <Heading as="h2" align="left">Dashboard</Heading>
        <p className="text-red-600">
          {error.userMessage ?? "Gagal memuat data dashboard."}
        </p>
      </section>
    );
  }

  return (
    <section>
      <Heading as="h2" align="left" spacing="mb-2">Dashboard</Heading>
      <p className="text-gray-600 mb-6">
        Ringkasan data akademik dalam bentuk grafik.
      </p>

      {loading ? (
        <p className="text-gray-500">Memuat data dashboard...</p>
      ) : (
        <>
          {/* Ringkasan angka */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
            <StatCard icon="🎓" label="Mahasiswa" value={mahasiswa.length} />
            <StatCard icon="👨‍🏫" label="Dosen" value={dosen.length} color="bg-green-100 text-green-700" />
            <StatCard icon="📚" label={`Mata Kuliah (${totalSks} SKS)`} value={matakuliah.length} color="bg-amber-100 text-amber-700" />
            <StatCard icon="🏫" label="Kelas" value={kelas.length} color="bg-violet-100 text-violet-700" />
          </div>

          {/* Chart */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Chart 1: Pie */}
            <ChartCard title="Status Mahasiswa" description="Perbandingan mahasiswa aktif dan nonaktif">
              {mahasiswa.length === 0 ? (
                <Kosong />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusMahasiswa}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={55}
                      outerRadius={90}
                      paddingAngle={3}
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      <Cell fill={COLORS.green} />
                      <Cell fill={COLORS.red} />
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </ChartCard>

            {/* Chart 2: Bar */}
            <ChartCard title="Total SKS per Semester" description="Jumlah SKS mata kuliah pada tiap semester">
              {sksPerSemester.length === 0 ? (
                <Kosong />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sksPerSemester}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="semester" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="sks" name="Total SKS" fill={COLORS.blue} radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </ChartCard>

            {/* Chart 3: Bar horizontal */}
            <ChartCard title="Kapasitas Kelas" description="Daya tampung mahasiswa pada setiap kelas">
              {kapasitasKelas.length === 0 ? (
                <Kosong />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={kapasitasKelas} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" allowDecimals={false} />
                    <YAxis type="category" dataKey="nama" width={220} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="kapasitas" name="Kapasitas" fill={COLORS.violet} radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </ChartCard>

            {/* Chart 4: Bar berkelompok */}
            <ChartCard title="Beban Dosen" description="Jumlah mata kuliah dan kelas yang diampu tiap dosen">
              {bebanDosen.length === 0 ? (
                <Kosong />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={bebanDosen}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="nama" tick={{ fontSize: 11 }} interval={0} angle={-25} textAnchor="end" height={60} />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Legend verticalAlign="top" />
                    <Bar dataKey="Mata Kuliah" fill={COLORS.amber} radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Kelas" fill={COLORS.green} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </ChartCard>
          </div>
        </>
      )}
    </section>
  );
};

export default Dashboard;