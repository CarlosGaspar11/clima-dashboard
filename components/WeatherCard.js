export default function WeatherCard({ cidade, temperatura, umidade, vento }) {
  function getEstilo() {
    if (temperatura < 15)
      return { bg: "from-blue-400 to-blue-600", emoji: "🥶" };
    if (temperatura < 25)
      return { bg: "from-green-400 to-teal-500", emoji: "😊" };
    if (temperatura < 35)
      return { bg: "from-orange-400 to-amber-500", emoji: "☀️" };
    return { bg: "from-red-500 to-rose-600", emoji: "🔥" };
  }

  const { bg, emoji } = getEstilo();

  return (
    <div
      className={`bg-gradient-to-br ${bg} rounded-3xl p-6 w-72 text-white shadow-xl`}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold opacity-90">{cidade}</h2>
        <span className="text-3xl">{emoji}</span>
      </div>

      <p className="text-6xl font-bold mb-6">{temperatura}°C</p>

      <div className="flex justify-between bg-white/20 rounded-2xl p-3">
        <div className="text-center">
          <p className="text-xs opacity-75 mb-1">Umidade</p>
          <p className="font-semibold">💧 {umidade}%</p>
        </div>
        <div className="w-px bg-white/30" />
        <div className="text-center">
          <p className="text-xs opacity-75 mb-1">Vento</p>
          <p className="font-semibold">💨 {vento} km/h</p>
        </div>
      </div>
    </div>
  );
}
