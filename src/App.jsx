import React, { useState } from "react";
import { FaSearch, FaLocationArrow } from "react-icons/fa";
import { WiHumidity, WiStrongWind } from "react-icons/wi";
import axios from "axios";

function App() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "5fef5c235a50f2c03ceb831bcb8930fa";

  const fetchWeather = async () => {
    if (!search.trim()) return;

    setLoading(true);
    setError("");
    try {
      const { data } = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${search}&units=metric&appid=${API_KEY}`
      );

      if (data.cod === 200) {
        setWeatherData({
          name: data.name,
          temp: data.main.temp,
          humidity: data.main.humidity,
          wind: data.wind.speed,
          icon: data.weather[0].icon,
          desc: data.weather[0].description,
        });
      }
    } catch (err) {
      console.error(err);
      setError("⚠️ City not found. Try again.");
      setWeatherData(null);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#001F3F] via-[#004F4F] to-[#008080] text-white px-4 transition-all duration-700">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-8 text-cyan-100 drop-shadow-md animate-pulse">
        🌦 Live Weather App
      </h1>

      {/* Search Bar */}
      <div className="flex items-center bg-white/20 backdrop-blur-lg rounded-full px-5 py-3 mb-6 w-full max-w-md shadow-2xl transition-all duration-500 hover:scale-105">
        <input
          type="text"
          placeholder="Enter city name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
          className="flex-1 text-white bg-transparent outline-none placeholder-gray-300 px-2"
        />
        <FaSearch
          onClick={fetchWeather}
          className="text-gray-200 text-xl cursor-pointer hover:text-white transition-all"
        />
      </div>

      {/* Loading / Error */}
      {loading && (
        <p className="text-cyan-200 animate-pulse">Fetching weather...</p>
      )}
      {error && (
        <p className="text-red-400 font-medium bg-white/10 px-4 py-2 rounded-lg">
          {error}
        </p>
      )}

      {/* Weather Info */}
      {weatherData && (
        <div className="bg-white/20 backdrop-blur-lg p-8 mt-6 rounded-2xl shadow-2xl flex flex-col items-center w-full max-w-sm transition-all duration-700 hover:scale-105 hover:bg-white/25">
          <img
            src={`https://openweathermap.org/img/wn/${weatherData.icon}@4x.png`}
            alt="weather icon"
            className="w-28 h-28 mb-2 animate-bounce"
          />
          <h2 className="text-5xl font-bold mb-1">
            {Math.round(weatherData.temp)}°C
          </h2>
          <p className="text-lg capitalize text-cyan-200 mb-2">
            {weatherData.desc}
          </p>
          <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <FaLocationArrow className="text-cyan-300" /> {weatherData.name}
          </h3>

          {/* Stats */}
          <div className="flex gap-12 mt-3">
            <div className="flex flex-col items-center">
              <WiHumidity className="text-5xl text-cyan-300" />
              <span className="text-lg font-medium">
                {weatherData.humidity}%
              </span>
              <p className="text-sm text-gray-200">Humidity</p>
            </div>
            <div className="flex flex-col items-center">
              <WiStrongWind className="text-5xl text-cyan-300" />
              <span className="text-lg font-medium">
                {weatherData.wind} km/h
              </span>
              <p className="text-sm text-gray-200">Wind</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
