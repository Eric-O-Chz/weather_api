// components/WeatherSearch.tsx
'use client'; // This is essential!

import { useState } from 'react';

// You can create a simple type for the data you need
type WeatherData = {
  name: string;
  main: {
    temp: number;
    humidity: number;
  };
  weather: {
    description: string;
  }[];
};

export default function WeatherSearch() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setWeather(null);
    setError(null);

    try {
      // 1. Call YOUR API route, not OpenWeatherMap
      const res = await fetch(`/api/weather?city=${city}`);
      const data = await res.json();

      if (!res.ok) {
        // 2. Handle errors from your API route
        throw new Error(data.error || 'Something went wrong');
      }

      // 3. Success! Set the weather data
      setWeather(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
          required
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {/* --- This is the JSON parsing and display part --- */}
      
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {weather && (
        <div>
          <h3>{weather.name}</h3>
          <p>{weather.main.temp}°C</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Condition: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}