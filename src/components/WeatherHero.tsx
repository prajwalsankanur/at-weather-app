import React, { useState, useEffect } from 'react';
import { Sun, CloudRain, Cloud, CloudLightning, Moon, Sparkles, Wind, Droplets, ArrowUp, ArrowDown, RefreshCw } from 'lucide-react';
import { CurrentWeather } from '../types';
import { generateSmartAdvice } from '../services/weatherService';

interface WeatherHeroProps {
  cityName: string;
  stateName: string;
  current: CurrentWeather;
  isCelsius: boolean;
  onRefresh: () => void;
  onAskAI: () => void;
}

export const WeatherHero: React.FC<WeatherHeroProps> = ({
  cityName,
  stateName,
  current,
  isCelsius,
  onRefresh,
  onAskAI,
}) => {
  const [aiTip, setAiTip] = useState<string>("Loading intelligent weather tip...");
  const [loadingAi, setLoadingAi] = useState(false);

  const convertTemp = (t: number) => (isCelsius ? t : Math.round((t * 9) / 5 + 32));

  // Fetch AI tip on city change
  useEffect(() => {
    let isMounted = true;
    async function fetchTip() {
      setLoadingAi(true);
      try {
        const tip = generateSmartAdvice(cityName, current.temp, current.condition, current.aqi, current.humidity);
        if (isMounted) {
          setAiTip(tip);
        }
      } catch {
        if (isMounted) {
          setAiTip(current.temp > 35 ? "High temperature advisory: Drink plenty of water and wear light clothes." : "Pleasant weather conditions across the region.");
        }
      } finally {
        if (isMounted) setLoadingAi(false);
      }
    }
    fetchTip();
    return () => { isMounted = false; };
  }, [cityName, current.temp, current.condition, current.aqi, current.humidity]);

  // Theme styling & animations
  const getThemeBackground = () => {
    switch (current.theme) {
      case 'sunny':
        return 'bg-gradient-to-br from-amber-500 via-orange-500 to-blue-600 text-white shadow-orange-500/20';
      case 'rain':
        return 'bg-gradient-to-br from-blue-700 via-slate-800 to-indigo-950 text-white shadow-blue-500/20';
      case 'storm':
        return 'bg-gradient-to-br from-slate-900 via-purple-950 to-blue-950 text-white shadow-purple-500/20';
      case 'night':
        return 'bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white shadow-indigo-500/20';
      case 'cloudy':
      default:
        return 'bg-gradient-to-br from-sky-600 via-blue-700 to-slate-800 text-white shadow-blue-500/20';
    }
  };

  const renderWeatherIcon = () => {
    switch (current.theme) {
      case 'sunny':
        return <Sun className="w-16 h-16 text-amber-200 animate-spin-slow drop-shadow-lg" />;
      case 'rain':
        return <CloudRain className="w-16 h-16 text-blue-200 animate-bounce drop-shadow-lg" />;
      case 'storm':
        return <CloudLightning className="w-16 h-16 text-amber-300 animate-pulse drop-shadow-lg" />;
      case 'night':
        return <Moon className="w-16 h-16 text-indigo-200 drop-shadow-lg" />;
      case 'cloudy':
      default:
        return <Cloud className="w-16 h-16 text-sky-200 drop-shadow-lg" />;
    }
  };

  return (
    <div className={`relative overflow-hidden rounded-3xl p-6 sm:p-8 shadow-2xl ${getThemeBackground()} transition-all duration-700`}>
      {/* Dynamic Background Animated Elements */}
      <div className="absolute -right-10 -top-10 w-64 h-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
      <div className="absolute -left-10 -bottom-10 w-64 h-64 rounded-full bg-black/10 blur-3xl pointer-events-none" />

      {/* Top Bar inside Hero */}
      <div className="flex items-start justify-between relative z-10 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight drop-shadow">{cityName}</h2>
            <span className="bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide uppercase border border-white/30">
              {stateName}
            </span>
          </div>
          <p className="text-white/80 text-sm sm:text-base mt-1 font-medium flex items-center gap-2">
            <span>{current.condition}</span>
            <span>•</span>
            <span>Feels like {convertTemp(current.feelsLike)}°{isCelsius ? 'C' : 'F'}</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onRefresh}
            className="p-2.5 rounded-2xl bg-white/15 backdrop-blur-md hover:bg-white/25 transition-all border border-white/20 text-white shadow-sm"
            title="Refresh Weather Data"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Temperature & Condition Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center relative z-10 my-4">
        <div className="flex items-center gap-6">
          <div className="p-4 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-inner">
            {renderWeatherIcon()}
          </div>
          <div>
            <div className="flex items-start">
              <span className="text-6xl sm:text-8xl font-black tracking-tighter drop-shadow-md">
                {convertTemp(current.temp)}
              </span>
              <span className="text-3xl sm:text-4xl font-bold ml-1 mt-2">°{isCelsius ? 'C' : 'F'}</span>
            </div>
            <div className="flex items-center gap-3 mt-2 text-white/90 text-sm font-semibold">
              <span className="flex items-center gap-1 bg-white/15 px-2.5 py-1 rounded-xl backdrop-blur-md">
                <ArrowUp className="w-3.5 h-3.5 text-emerald-300" /> High {convertTemp(current.temp + 4)}°
              </span>
              <span className="flex items-center gap-1 bg-white/15 px-2.5 py-1 rounded-xl backdrop-blur-md">
                <ArrowDown className="w-3.5 h-3.5 text-sky-300" /> Low {convertTemp(current.temp - 5)}°
              </span>
            </div>
          </div>
        </div>

        {/* AI Assistant Quick Pill & Metrics */}
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/20 shadow-lg flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-xl bg-amber-400 text-slate-900 font-bold">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold tracking-wider uppercase text-white/90">AT Smart Weather Advisor</span>
            </div>
            <button
              onClick={onAskAI}
              className="text-xs font-bold bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-xl transition-all border border-white/30"
            >
              Ask AI &rarr;
            </button>
          </div>

          <p className="text-sm sm:text-base font-medium text-white/95 italic leading-relaxed">
            "{aiTip}"
          </p>

          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/15 text-xs text-white/90">
            <div className="flex items-center gap-1.5">
              <Droplets className="w-3.5 h-3.5 text-blue-300" />
              <span>Humidity: {current.humidity}%</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Wind className="w-3.5 h-3.5 text-sky-300" />
              <span>Wind: {current.windSpeed} km/h</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-amber-300">AQI</span>
              <span>{current.aqi} ({current.aqi > 150 ? 'Poor' : current.aqi > 100 ? 'Moderate' : 'Good'})</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
