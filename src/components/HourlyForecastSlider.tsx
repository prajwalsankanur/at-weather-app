import React from 'react';
import { Clock, Sun, Cloud, CloudRain, CloudLightning } from 'lucide-react';
import { HourlyForecast } from '../types';

interface HourlyForecastSliderProps {
  hourly: HourlyForecast[];
  isCelsius: boolean;
}

export const HourlyForecastSlider: React.FC<HourlyForecastSliderProps> = ({ hourly, isCelsius }) => {
  const convertTemp = (t: number) => (isCelsius ? t : Math.round((t * 9) / 5 + 32));

  const getIcon = (code: number) => {
    if (code >= 50 && code <= 67) return <CloudRain className="w-6 h-6 text-blue-500" />;
    if (code >= 95) return <CloudLightning className="w-6 h-6 text-amber-500" />;
    if (code >= 1 && code <= 3) return <Cloud className="w-6 h-6 text-sky-400" />;
    return <Sun className="w-6 h-6 text-amber-500" />;
  };

  return (
    <div className="rounded-3xl p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
            <Clock className="w-4 h-4" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Hourly Forecast (Next 24 Hours)</h3>
        </div>
        <span className="text-xs font-semibold text-slate-400">Swipe to view &rarr;</span>
      </div>

      <div className="flex items-center gap-3 overflow-x-auto pb-3 pt-1 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800">
        {hourly.map((item, idx) => (
          <div
            key={idx}
            className={`min-w-[95px] flex flex-col items-center justify-between p-4 rounded-2xl border transition-all ${
              idx === 0
                ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-500/20 scale-105'
                : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span className={`text-xs font-semibold ${idx === 0 ? 'text-white/90' : 'text-slate-500 dark:text-slate-400'}`}>
              {idx === 0 ? 'Now' : item.time}
            </span>

            <div className="my-3">
              {getIcon(item.code)}
            </div>

            <div className="text-center">
              <span className="text-lg font-extrabold tracking-tight">
                {convertTemp(item.temp)}°
              </span>
              <div className={`text-[10px] font-bold mt-1 flex items-center justify-center gap-0.5 ${idx === 0 ? 'text-blue-200' : 'text-blue-600 dark:text-blue-400'}`}>
                <CloudRain className="w-3 h-3" />
                <span>{item.rainChance}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
