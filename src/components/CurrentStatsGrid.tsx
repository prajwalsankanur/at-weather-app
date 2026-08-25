import React from 'react';
import { Thermometer, Droplets, Wind, Gauge, Eye, Sun, ShieldAlert, Compass } from 'lucide-react';
import { CurrentWeather } from '../types';

interface CurrentStatsGridProps {
  current: CurrentWeather;
  isCelsius: boolean;
}

export const CurrentStatsGrid: React.FC<CurrentStatsGridProps> = ({ current, isCelsius }) => {
  const convertTemp = (t: number) => (isCelsius ? t : Math.round((t * 9) / 5 + 32));

  const getAqiBadge = (aqi: number) => {
    if (aqi <= 50) return { label: "Good", color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900" };
    if (aqi <= 100) return { label: "Moderate", color: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900" };
    if (aqi <= 200) return { label: "Poor", color: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-900" };
    return { label: "Severe", color: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-900" };
  };

  const aqiInfo = getAqiBadge(current.aqi);

  const stats = [
    {
      title: "Feels Like",
      value: `${convertTemp(current.feelsLike)}°${isCelsius ? 'C' : 'F'}`,
      desc: current.feelsLike > current.temp ? "Humidity makes it feel warmer" : "Breezy and comfortable",
      icon: <Thermometer className="w-5 h-5 text-orange-500" />,
      bg: "from-orange-500/10 to-amber-500/5",
    },
    {
      title: "Humidity",
      value: `${current.humidity}%`,
      desc: current.humidity > 70 ? "High moisture in air" : "Moderate humidity levels",
      icon: <Droplets className="w-5 h-5 text-blue-500" />,
      bg: "from-blue-500/10 to-sky-500/5",
    },
    {
      title: "Wind Speed",
      value: `${current.windSpeed} km/h`,
      desc: `Direction: ${current.windDirection}°`,
      icon: <Wind className="w-5 h-5 text-sky-500" />,
      bg: "from-sky-500/10 to-indigo-500/5",
    },
    {
      title: "Air Quality (AQI)",
      value: `${current.aqi}`,
      badge: aqiInfo.label,
      badgeColor: aqiInfo.color,
      desc: current.aqi > 150 ? "Sensitive groups should wear masks" : "Air quality is within acceptable limits",
      icon: <ShieldAlert className="w-5 h-5 text-amber-500" />,
      bg: "from-amber-500/10 to-yellow-500/5",
    },
    {
      title: "UV Index",
      value: `${current.uvIndex} / 10`,
      desc: current.uvIndex > 6 ? "High risk of sun damage. Use sunscreen." : "Moderate UV levels",
      icon: <Sun className="w-5 h-5 text-yellow-500" />,
      bg: "from-yellow-500/10 to-orange-500/5",
    },
    {
      title: "Pressure",
      value: `${current.pressure} hPa`,
      desc: "Standard barometric pressure",
      icon: <Gauge className="w-5 h-5 text-purple-500" />,
      bg: "from-purple-500/10 to-indigo-500/5",
    },
    {
      title: "Visibility",
      value: `${current.visibility} km`,
      desc: current.visibility > 8 ? "Clear horizon visibility" : "Hazy conditions",
      icon: <Eye className="w-5 h-5 text-emerald-500" />,
      bg: "from-emerald-500/10 to-teal-500/5",
    },
    {
      title: "Sun & Moon",
      value: current.sunrise,
      desc: `Sunset: ${current.sunset} • ${current.moonPhase}`,
      icon: <Compass className="w-5 h-5 text-indigo-500" />,
      bg: "from-indigo-500/10 to-blue-500/5",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className="rounded-3xl p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group relative overflow-hidden"
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${stat.bg} opacity-50 pointer-events-none`} />
          <div className="flex items-center justify-between relative z-10 mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {stat.title}
            </span>
            <div className="p-2.5 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700/80 group-hover:scale-110 transition-transform">
              {stat.icon}
            </div>
          </div>

          <div className="relative z-10">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {stat.value}
              </span>
              {stat.badge && (
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${stat.badgeColor}`}>
                  {stat.badge}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-2 leading-relaxed">
              {stat.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
