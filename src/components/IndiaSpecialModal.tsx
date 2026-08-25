import React, { useEffect, useState } from 'react';
import { X, ShieldAlert, CloudRain, Flame, Calendar, Compass, Sparkles } from 'lucide-react';
import { IndiaSpecialData } from '../types';
import { getIndiaSpecialData } from '../services/weatherService';

interface IndiaSpecialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const IndiaSpecialModal: React.FC<IndiaSpecialModalProps> = ({ isOpen, onClose }) => {
  const [data, setData] = useState<IndiaSpecialData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      const d = getIndiaSpecialData();
      setData(d);
      setLoading(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between sticky top-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-blue-600 text-white shadow-md shadow-blue-500/20">
              <CloudRain className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">India Weather Hub & Special Features</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Monsoon tracker, heatwaves, festivals, and travel guides</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {loading ? (
            <div className="py-16 text-center text-slate-400 font-medium">Loading India weather insights...</div>
          ) : data ? (
            <>
              {/* Monsoon Tracker */}
              <div className="p-5 rounded-2xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900">
                <div className="flex items-center gap-2 mb-3">
                  <CloudRain className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <h3 className="font-bold text-base text-blue-900 dark:text-blue-300">Monsoon Tracker 2026</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-blue-900">
                    <span className="text-slate-400 font-semibold block mb-1">Status</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{data.monsoonTracker.status}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-blue-900">
                    <span className="text-slate-400 font-semibold block mb-1">Rainfall Index</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">{data.monsoonTracker.rainfallDeficit}</span>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="text-xs text-slate-500 font-medium mr-2 self-center">Active Regions:</span>
                  {data.monsoonTracker.activeRegions.map((r, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-full bg-blue-600 text-white text-[11px] font-medium shadow-sm">
                      {r}
                    </span>
                  ))}
                </div>
              </div>

              {/* Heatwave & Weather Alerts */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Flame className="w-5 h-5 text-orange-500" />
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">Heatwave & Regional Advisories</h3>
                </div>
                <div className="space-y-3">
                  {data.heatwaveAlerts.map((alert, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-start justify-between gap-4">
                      <div>
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white">{alert.region}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{alert.advisory}</p>
                      </div>
                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap ${
                        alert.level === 'Moderate' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                      }`}>
                        {alert.level} Risk
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Festival Weather Updates */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-5 h-5 text-indigo-500" />
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">Upcoming Festival Weather Forecasts</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {data.festivalForecasts.map((f, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-sm text-slate-900 dark:text-white">{f.festival}</h4>
                          <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded-md">{f.date}</span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{f.outlook}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Travel Weather Guide */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Compass className="w-5 h-5 text-sky-500" />
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">India Tourist Destination Weather Guide</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {data.travelGuides.map((t, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">{t.destination}</h4>
                      <p className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 mb-2">Best: {t.bestSeason}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{t.currentAdvice}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="py-12 text-center text-rose-500 font-medium">Failed to load special insights.</div>
          )}
        </div>
      </div>
    </div>
  );
};
