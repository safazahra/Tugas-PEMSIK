// Kartu ringkasan angka di bagian atas dashboard
const StatCard = ({ icon, label, value, color = "bg-blue-100 text-blue-700" }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-5 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );
};

export default StatCard;