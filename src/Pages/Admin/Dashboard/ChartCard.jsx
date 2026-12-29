// Pembungkus kartu untuk setiap chart (judul, deskripsi, isi chart)
const ChartCard = ({ title, description, children, className = "" }) => {
  return (
    <div className={`bg-white rounded-2xl shadow-lg p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      {description && <p className="text-sm text-gray-500 mb-4">{description}</p>}
      <div className="h-80">{children}</div>
    </div>
  );
};

export default ChartCard;