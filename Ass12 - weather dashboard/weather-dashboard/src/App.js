import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [background, setBackground] = useState("default");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "2675872dbb53150e2160ac94a6a13c13";

  // Fetch weather function
  const getWeather = async (cityName) => {

    setLoading(true);
    setError("");

    try {

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      if (data.cod !== 200) {
        throw new Error("City not found");
      }

      setWeather(data);
      setLoading(false);

      changeBackground(data.weather[0].main);

    } catch (err) {

      setError("City not found");
      setLoading(false);

    }
  };

  // Change background depending on weather
  const changeBackground = (weatherType) => {

    if (weatherType === "Clear") setBackground("sunny");
    else if (weatherType === "Clouds") setBackground("cloudy");
    else if (weatherType === "Rain") setBackground("rainy");
    else setBackground("default");

  };

  // Current location weather
  useEffect(() => {

    navigator.geolocation.getCurrentPosition(async (position) => {

      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();
      setWeather(data);

      changeBackground(data.weather[0].main);

    });

  }, []);

  const handleSearch = () => {

    if (city === "") {
      setError("Please enter a city");
      return;
    }

    getWeather(city);

  };

  return (

    <div className={`container ${background}`}>

      <h1>Weather Dashboard</h1>

      <div className="search">

        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={handleSearch}>Search</button>

      </div>

      {loading && <p className="loading">Loading...</p>}

      {error && <p className="error">{error}</p>}

      {weather && (

        <div className="weatherBox">

          <h2>{weather.name}</h2>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"
          />

          <p className="temp">{weather.main.temp} °C</p>

          <p className="desc">{weather.weather[0].description}</p>

          <p>Humidity: {weather.main.humidity}%</p>

        </div>

      )}

    </div>

  );
}

export default App;