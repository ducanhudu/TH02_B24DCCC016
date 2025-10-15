import axios from "axios";
import { useState } from "react";

interface Weather {
  temp_C: string;
  weatherDesc: { value: string }[];
}

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<Weather | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    const query = city.trim();
    if (!query) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await axios.get(`https://wttr.in/${query}?format=j1`);
      setWeather(response.data.current_condition[0]);
    } catch {
      setError("Không tìm thấy thành phố này");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="container">
      <h1>🌤️ Thời tiết</h1>

      <div className="form-row">
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Nhập tên thành phố..."
        />
        <button onClick={handleSearch} disabled={loading}>
          {loading ? "Đang tải..." : "Xem"}
        </button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && (
        <div className="card">
          <h3>
            Nhiệt độ hiện tại: <strong>{weather.temp_C}°C</strong>
          </h3>
          <p>Mô tả: {weather.weatherDesc[0].value}</p>
        </div>
      )}
    </div>
  );
}
