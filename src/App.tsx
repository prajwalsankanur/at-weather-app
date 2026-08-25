/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { WeatherHero } from './components/WeatherHero';
import { CurrentStatsGrid } from './components/CurrentStatsGrid';
import { HourlyForecastSlider } from './components/HourlyForecastSlider';
import { DailyForecastView } from './components/DailyForecastView';
import { WeatherGraphs } from './components/WeatherGraphs';
import { IndiaSpecialModal } from './components/IndiaSpecialModal';
import { WeatherAssistantModal } from './components/WeatherAssistantModal';
import { WeatherMapRadarModal } from './components/WeatherMapRadarModal';
import { LoadingScreen } from './components/LoadingScreen';
import { WeatherData, City } from './types';
import { INDIAN_CITIES, fetchWeatherData } from './services/weatherService';
import { CloudSun } from 'lucide-react';

export default function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [cities, setCities] = useState<City[]>(INDIAN_CITIES);
  const [loading, setLoading] = useState<boolean>(true);
  const [isCelsius, setIsCelsius] = useState<boolean>(true);

  // Modals
  const [isSpecialOpen, setIsSpecialOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);

  // Initial load
  useEffect(() => {
    async function initApp() {
      try {
        setCities(INDIAN_CITIES);
        const defaultCity = INDIAN_CITIES[0];
        const weatherData = await fetchWeatherData(defaultCity.lat, defaultCity.lon, defaultCity.name, defaultCity.state);
        setWeather(weatherData);
      } catch (err) {
        console.error("Failed to load initial data", err);
      } finally {
        setLoading(false);
      }
    }
    initApp();
  }, []);

  const handleSearch = async (cityName: string) => {
    setLoading(true);
    try {
      const matched = INDIAN_CITIES.find(c => c.name.toLowerCase() === cityName.toLowerCase() || c.state.toLowerCase() === cityName.toLowerCase());
      if (matched) {
        const weatherData = await fetchWeatherData(matched.lat, matched.lon, matched.name, matched.state);
        setWeather(weatherData);
      } else {
        // Geocode or fallback to coordinates based on name or Bengaluru
        const weatherData = await fetchWeatherData(12.9716, 77.5946, cityName.charAt(0).toUpperCase() + cityName.slice(1), "India");
        setWeather(weatherData);
      }
    } catch (err) {
      console.error("Search failed", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;
          const weatherData = await fetchWeatherData(lat, lon, "Current Location", "India");
          setWeather(weatherData);
        } catch {
          alert("Unable to retrieve your location weather.");
        } finally {
          setLoading(false);
        }
      },
      () => {
        alert("Location permission denied or unavailable. Defaulting to Bengaluru.");
        setLoading(false);
      },
      { timeout: 10000 }
    );
  };

  const handleRefresh = () => {
    if (weather) {
      handleSearch(weather.cityName);
    }
  };

  if (loading && !weather) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      <Navbar
        onSearch={handleSearch}
        onDetectLocation={handleDetectLocation}
        onOpenSpecial={() => setIsSpecialOpen(true)}
        onOpenAssistant={() => setIsAssistantOpen(true)}
        onOpenMap={() => setIsMapOpen(true)}
        cities={cities}
        currentCity={weather?.cityName || "Bengaluru"}
        isCelsius={isCelsius}
        onToggleUnit={() => setIsCelsius(!isCelsius)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {weather ? (
          <>
            {/* Hero Dashboard */}
            <WeatherHero
              cityName={weather.cityName}
              stateName={weather.stateName}
              current={weather.current}
              isCelsius={isCelsius}
              onRefresh={handleRefresh}
              onAskAI={() => setIsAssistantOpen(true)}
            />

            {/* Current Statistics Grid */}
            <CurrentStatsGrid current={weather.current} isCelsius={isCelsius} />

            {/* Hourly & Daily Forecast Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <HourlyForecastSlider hourly={weather.hourly} isCelsius={isCelsius} />
                <WeatherGraphs hourly={weather.hourly} isCelsius={isCelsius} />
              </div>

              <div>
                <DailyForecastView daily={weather.daily} isCelsius={isCelsius} />
              </div>
            </div>
          </>
        ) : (
          <div className="py-20 text-center">
            <h3 className="text-xl font-bold">No weather data found</h3>
            <button onClick={() => handleSearch("Bengaluru")} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-xl">
              Load Bengaluru
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 py-6 px-4 text-center text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <CloudSun className="w-4 h-4 text-blue-600" />
            <span className="font-bold text-slate-800 dark:text-slate-200">AT Weather App</span>
            <span>• Designed for India</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSpecialOpen(true)} className="hover:text-blue-600 font-medium">Monsoon & AQI</button>
            <button onClick={() => setIsAssistantOpen(true)} className="hover:text-blue-600 font-medium">AI Advisor</button>
            <button onClick={() => setIsMapOpen(true)} className="hover:text-blue-600 font-medium">Radar Map</button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <IndiaSpecialModal isOpen={isSpecialOpen} onClose={() => setIsSpecialOpen(false)} />
      {weather && (
        <WeatherAssistantModal
          isOpen={isAssistantOpen}
          onClose={() => setIsAssistantOpen(false)}
          cityName={weather.cityName}
          currentTemp={weather.current.temp}
          condition={weather.current.condition}
          aqi={weather.current.aqi}
        />
      )}
      {weather && (
        <WeatherMapRadarModal
          isOpen={isMapOpen}
          onClose={() => setIsMapOpen(false)}
          cityName={weather.cityName}
        />
      )}
    </div>
  );
}
