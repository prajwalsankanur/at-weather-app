import React, { useState } from 'react';
import { X, Compass, Layers, Play, Pause, RefreshCw } from 'lucide-react';

interface WeatherMapRadarModalProps {
  isOpen: boolean;
  onClose: () => void;
  cityName: string;
}

export const WeatherMapRadarModal: React.FC<WeatherMapRadarModalProps> = ({ isOpen, onClose, cityName }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [layer, setLayer] = useState<'precipitation' | 'wind' | 'temp'>('precipitation');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-2xl bg-sky-500 text-white shadow-md shadow-sky-500/20">
              <Compass className="w-5 h-5 animate-spin-slow" />
            </div>
            <div>
              <h2 className="font-bold text-base text-slate-900 dark:text-white">Live Doppler Radar & Satellite Map</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Tracking precipitation and wind patterns around {cityName}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Simulated Map View */}
        <div className="relative h-96 bg-slate-900 overflow-hidden flex items-center justify-center">
          {/* Simulated radar background grid & animation */}
          <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] opacity-20" />
          <div className="absolute w-72 h-72 rounded-full border border-sky-500/30 animate-ping pointer-events-none" />
          <div className="absolute w-48 h-48 rounded-full border border-blue-500/40 animate-pulse pointer-events-none" />

          {/* Radar center marker */}
          <div className="absolute z-20 flex flex-col items-center">
            <div className="w-4 h-4 rounded-full bg-blue-500 animate-ping absolute" />
            <div className="w-6 h-6 rounded-full bg-blue-600 border-2 border-white shadow-lg flex items-center justify-center text-[10px] text-white font-bold">
              📍
            </div>
            <span className="bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white mt-2 border border-slate-700 shadow-xl">
              {cityName} Radar Center
            </span>
          </div>

          {/* Simulated Rain Clouds overlay */}
          <div className={`absolute inset-0 transition-opacity duration-1000 ${layer === 'precipitation' ? 'opacity-70' : 'opacity-20'}`}>
            <div className="absolute top-10 left-1/4 w-48 h-32 bg-blue-500/40 rounded-full blur-2xl animate-pulse" />
            <div className="absolute bottom-12 right-1/4 w-64 h-40 bg-emerald-500/40 rounded-full blur-2xl animate-pulse" />
            <div className="absolute top-1/3 right-10 w-56 h-36 bg-amber-500/40 rounded-full blur-2xl animate-pulse" />
          </div>

          {/* Controls overlay */}
          <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between bg-slate-900/80 backdrop-blur-md p-3 rounded-2xl border border-slate-700 text-white">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition-all text-white shadow-md"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <span className="text-xs font-semibold">Live Simulation: {isPlaying ? 'Playing (24h loop)' : 'Paused'}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setLayer('precipitation')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${layer === 'precipitation' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'}`}
              >
                Rain
              </button>
              <button
                onClick={() => setLayer('wind')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${layer === 'wind' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'}`}
              >
                Wind
              </button>
              <button
                onClick={() => setLayer('temp')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${layer === 'temp' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'}`}
              >
                Temp
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
