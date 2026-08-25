import React from 'react';
import { CloudSun } from 'lucide-react';

export const LoadingScreen: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-950">
      <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-sky-400 flex items-center justify-center shadow-xl shadow-blue-500/30 text-white animate-bounce mb-6">
        <CloudSun className="w-10 h-10 animate-spin-slow" />
      </div>
      <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">Loading AT Weather App...</h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 text-center max-w-sm">
        Fetching real-time meteorological data, AQI monitors, and monsoon radar for India.
      </p>
    </div>
  );
};
