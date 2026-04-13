export default function WeatherCard({ cidade, temperatura, umidade, vento }) {
  function getCorFundo() {
    if (temperatura < 15) return "bg-blue-100";
    if (temperatura < 25) return "bg-green-100";
    if (temperatura < 35) return "bg-orange-100";
    return "bg-red-100";
  }

  return (
    <div className={`${getCorFundo()} rounded-2xl shadow-lg p-6 w-64`}>
      <h2 className="text-xl font-bold mb-4">{cidade}</h2>
      <p className="text-4xl font-bold mb-4">{temperatura}°C</p>
      <div className="flex justify-between text-sm text-gray-600">
        <span>💧 {umidade}%</span>
        <span>💨 {vento} km/h</span>
      </div>
    </div>
  );
}
