import { useEffect, useState } from 'react';
import axios from 'axios';

export default function WeatherCard({ lat, lon, cityName }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      try {
        // Default is Celsius
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,relative_humidity_2m`;
        
        const response = await axios.get(url);
        
        const currentData = {
          tempC: response.data.hourly.temperature_2m[0],
          tempF: (response.data.hourly.temperature_2m[0] * 9/5) + 32, // Convert manually
          humidity: response.data.hourly.relative_humidity_2m[0]
        };

        setWeather(currentData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching weather:", error);
        setLoading(false);
      }
    };

    fetchWeather();
  }, [lat, lon]); 

  if (loading) return <p>Loading weather data...</p>;
  if (!weather) return <p>No data available.</p>;

  return (
    <div className="weather-display">
      <h2>{cityName}</h2>
      {/* Show both Celsius and Fahrenheit */}
      <p className="temp">{weather.tempC.toFixed(1)}°C / {weather.tempF.toFixed(1)}°F</p>
      <p>Humidity: {weather.humidity}%</p>
    </div>
  );
}