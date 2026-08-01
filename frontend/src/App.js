import "./App.css";
import { useState } from "react";
import axios from "axios";
import { FaCloudSun } from "react-icons/fa";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const getWeather = async () => {
    if (!city) {
      alert("Please enter a city name");
      return;
    }

    try {
      const response = await axios.get(
        `http://localhost:5000/weather/${city}`
      );
      setWeather(response.data);
    } catch (error) {
      alert("City not found!");
    }
  };

  return (
    <div className="App">
      <h1><FaCloudSun /> Weather Forecast Application</h1>

      <input
        type="text"
        placeholder="Enter City Name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Search</button>

      {weather && (
        <div className="weather-card">
          <h2>{weather.name}, {weather.sys.country}</h2>

          <h3>{weather.main.temp} °C</h3>

          <p><b>Weather:</b> {weather.weather[0].description}</p>

          <p><b>Humidity:</b> {weather.main.humidity}%</p>

          <p><b>Wind Speed:</b> {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
}

export default App;