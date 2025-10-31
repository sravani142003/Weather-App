import React, { useState } from "react";
import axios from "axios";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Loader from "./components/Loader";
import "./App.css";

const API_KEY = "3a89f48a0c63e61d44d48dff2796b25c"; // Your new key

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    const cityName = city.trim();
    if (!cityName) {
      setError("Please enter a city name");
      setWeather(null);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${API_KEY}`
      );
      setWeather(response.data);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError("City not found! Try City,CountryCode (e.g., London,GB)");
      } else if (err.response && err.response.status === 401) {
        setError("Invalid API Key! Check your App.js");
      } else {
        setError("An error occurred. Try again.");
      }
      setWeather(null);
    }

    setLoading(false);
  };

  const getBackgroundClass = (weather) => {
    if (!weather) return "app default";
    const main = weather.weather[0].main.toLowerCase();
    const localTime = (weather.dt + weather.timezone) * 1000;
    const hours = new Date(localTime).getUTCHours();
    const isDay = hours >= 6 && hours < 18;

    switch (main) {
      case "clear": return isDay ? "app clear day" : "app clear night";
      case "clouds": return isDay ? "app clouds day" : "app clouds night";
      case "rain":
      case "drizzle": return isDay ? "app rain day" : "app rain night";
      case "thunderstorm": return isDay ? "app thunderstorm day" : "app thunderstorm night";
      case "snow": return isDay ? "app snow day" : "app snow night";
      case "mist":
      case "fog":
      case "haze": return isDay ? "app fog day" : "app fog night";
      default: return "app default";
    }
  };

  // Optional: generate snowflakes for snow weather
  const renderSnowflakes = () => {
    if (!weather) return null;
    const main = weather.weather[0].main.toLowerCase();
    if (main === "snow") {
      return Array.from({ length: 30 }).map((_, idx) => (
        <div key={idx} className="snowflake">❄</div>
      ));
    }
    return null;
  };

  return (
    <div className={getBackgroundClass(weather)}>
      <h1>🌤 React Weather App</h1>
      <SearchBar city={city} setCity={setCity} fetchWeather={fetchWeather} />
      {loading && <Loader />}
      {error && <p className="error">{error}</p>}
      {weather && <WeatherCard weather={weather} />}
      {renderSnowflakes()}
    </div>
  );
}

export default App;

