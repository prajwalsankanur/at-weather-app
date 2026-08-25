import React from 'react';
import { Calendar, Sun, Cloud, CloudRain, CloudLightning } from 'lucide-react';
import { DailyForecast } from '../types';

interface DailyForecastViewProps {
  daily: DailyForecast[];
  isCelsius: boolean;
}

export const DailyForecastView: React.FC<DailyForecastViewProps> = ({ daily, isCelsius }) => {
  const convertTemp = (t: number) => (isCelsius ? t : Math.round((t * 9) / 5 + 32));

  const getIcon = (code: number) => {
    if (code >= 50 && code <= 67) return <CloudRain className="w-5 h-5 text-blue-500" />;
    if (code >= 95) return <CloudLightning className="w-5 h-5 text-amber-500" />;
    if (code >= 1 && code <= 3) return <Cloud className="w-5 h-5 text-sky-400" />;
    return <Sun className="w-5 h-5 text-amber-500" />;
  };

  return (
    <div className="rounded-3xl p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
            <Calendar className="w-4 h-4" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">7-Day Extended Weather Forecast</h3>
        </div>
        <span className="text-xs font-semibold text-slate-400">India Outlook</span>
      </div>

      <div className="space-y-3">
        {daily.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            <div className="flex items-center gap-3 w-1/3">
              <div className="p-2 rounded-xl bg-white dark:bg-slate-800 shadow-sm">
                {getIcon(item.code)}
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{item.date}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{item.condition}</p>
              </div>
            </div>

            {/* Temperature bar */}
            <div className="flex-1 max-w-[200px] hidden sm:flex items-center gap-2 px-4">
              <span className="text-xs font-semibold text-slate-400 w-8 text-right">{convertTemp(item.minTemp)}°</span>
              <div className="flex-1 h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden relative">
                <div
                  className="absolute h-full rounded-full bg-gradient-to-r from-blue-500 to-amber-500"
                  style={{
                    left: `${((item.minTemp - 15) / 25) * 100}%`,
                    right: `${100 - ((item.maxTemp - 15) / 25) * 100}%`,
                  }}
                />
              </div>
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 w-8">{convertTemp(item.maxTemp)}°</span>
            </div>

            <div className="flex items-center gap-3 text-right">
              <span className="text-sm font-bold text-slate-900 dark:text-white">{convertTemp(item.maxTemp)}°</span>
              <span className="text-sm font-medium text-slate-400">{convertTemp(item.minTemp)}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
