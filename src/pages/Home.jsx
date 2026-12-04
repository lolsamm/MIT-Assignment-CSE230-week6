import { useState } from 'react';
import WeatherCard from '../components/WeatherCard';

const CITIES = [
  { name: "Kathmandu", lat: 27.7172, lon: 85.3240 },
  { name: "Pokhara", lat: 28.2096, lon: 83.9856 },
  { name: "Bardiya", lat: 28.3000, lon: 81.4500 },
  { name: "Jhapa", lat: 26.5333, lon: 87.9167 },
  { name: "Kanchanpur", lat: 28.8333, lon: 80.3333 }
];

export default function Home() {
  const [selectedCity, setSelectedCity] = useState(CITIES[0]);

  return (
    <div className="home-page">
      <div className="controls">
        <select 
          onChange={(e) => setSelectedCity(CITIES[e.target.value])}
          value={CITIES.indexOf(selectedCity)}
        >
          {CITIES.map((city, index) => (
            <option key={city.name} value={index}>{city.name}</option>
          ))}
        </select>
      </div>

      <WeatherCard 
        lat={selectedCity.lat} 
        lon={selectedCity.lon} 
        cityName={selectedCity.name}
      />
    </div>
  );
}