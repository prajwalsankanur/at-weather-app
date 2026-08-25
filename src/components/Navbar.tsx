import React, { useState } from 'react';
import { Search, MapPin, Sparkles, Compass, CloudSun, ShieldAlert, Calendar, Menu, X } from 'lucide-react';
import { City } from '../types';

interface NavbarProps {
  onSearch: (cityName: string) => void;
  onDetectLocation: () => void;
  onOpenSpecial: () => void;
  onOpenAssistant: () => void;
  onOpenMap: () => void;
  cities: City[];
  currentCity: string;
  isCelsius: boolean;
  onToggleUnit: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onSearch,
  onDetectLocation,
  onOpenSpecial,
  onOpenAssistant,
  onOpenMap,
  cities,
  currentCity,
  isCelsius,
  onToggleUnit,
}) => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setQuery('');
      setIsSearching(false);
    }
  };

  const quickCities = ["Bengaluru", "Mumbai", "Delhi", "Chennai", "Hyderabad", "Kolkata", "Pune", "Jaipur", "Kochi"];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 dark:bg-slate-900/70 border-b border-slate-200/50 dark:border-slate-800/50 shadow-sm transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onSearch("Bengaluru")}>
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-sky-400 flex items-center justify-center shadow-lg shadow-blue-500/30 text-white">
            <CloudSun className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold bg-gradient-to-r from-blue-700 to-indigo-600 dark:from-blue-400 dark:to-indigo-300 bg-clip-text text-transparent">
                AT Weather App
              </h1>
              <span className="text-[10px] uppercase tracking-wider font-semibold bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full border border-blue-200 dark:border-blue-800">
                India Edition
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Real-time Forecasts & AI Insights</p>
          </div>
        </div>

        {/* Search Bar (Desktop) */}
        <div className="hidden md:flex flex-1 max-w-md relative">
          <form onSubmit={handleSearchSubmit} className="w-full relative">
            <input
              type="text"
              placeholder="Search Indian city (e.g. Mumbai, Delhi, Jaipur)..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsSearching(true);
              }}
              className="w-full bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm rounded-full pl-11 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-inner"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
          </form>

          {/* Autocomplete dropdown */}
          {isSearching && query.trim().length > 0 && (
            <div className="absolute top-full mt-2 left-0 right-0 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden z-50 max-h-60 overflow-y-auto">
              {cities
                .filter(c => c.name.toLowerCase().includes(query.toLowerCase()) || c.state.toLowerCase().includes(query.toLowerCase()))
                .slice(0, 5)
                .map((city) => (
                  <div
                    key={city.name}
                    onClick={() => {
                      onSearch(city.name);
                      setQuery('');
                      setIsSearching(false);
                    }}
                    className="px-4 py-3 hover:bg-blue-50 dark:hover:bg-slate-800 cursor-pointer flex items-center justify-between border-b border-slate-100 dark:border-slate-800 last:border-none"
                  >
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-blue-500" />
                      <span className="font-semibold text-sm text-slate-800 dark:text-slate-200">{city.name}</span>
                      <span className="text-xs text-slate-400">({city.state})</span>
                    </div>
                    <span className="text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-md">
                      {city.temp}°C
                    </span>
                  </div>
                ))}
              {cities.filter(c => c.name.toLowerCase().includes(query.toLowerCase())).length === 0 && (
                <div
                  onClick={() => {
                    onSearch(query);
                    setQuery('');
                    setIsSearching(false);
                  }}
                  className="px-4 py-3 hover:bg-blue-50 dark:hover:bg-slate-800 cursor-pointer text-sm text-blue-600 dark:text-blue-400 font-medium"
                >
                  Search weather for "{query}" in India...
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Buttons & Quick Utilities */}
        <div className="hidden lg:flex items-center gap-2">
          <button
            onClick={onDetectLocation}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/80 border border-blue-200 dark:border-blue-900 transition-all shadow-sm"
            title="Detect My Location"
          >
            <MapPin className="w-3.5 h-3.5 text-blue-500 animate-bounce" />
            <span>My Location</span>
          </button>

          <button
            onClick={onOpenAssistant}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:opacity-95 shadow-md shadow-indigo-500/20 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Assistant</span>
          </button>

          <button
            onClick={onOpenSpecial}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
            <span>Monsoon & AQI</span>
          </button>

          <button
            onClick={onOpenMap}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
            title="Weather Radar & Map"
          >
            <Compass className="w-4 h-4 text-sky-500" />
          </button>

          <button
            onClick={onToggleUnit}
            className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition-all border border-slate-200 dark:border-slate-700"
            title="Toggle Temperature Unit"
          >
            {isCelsius ? '°C' : '°F'}
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={onDetectLocation}
            className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-300"
            title="Detect Location"
          >
            <MapPin className="w-5 h-5" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Quick City Chips (Desktop subnav) */}
      <div className="hidden sm:flex items-center gap-2 overflow-x-auto px-4 sm:px-6 lg:px-8 pb-3 pt-1 border-t border-slate-100 dark:border-slate-800/80 bg-white/40 dark:bg-slate-900/40 text-xs scrollbar-none">
        <span className="text-slate-400 font-medium whitespace-nowrap">Popular Hubs:</span>
        {quickCities.map((c) => (
          <button
            key={c}
            onClick={() => onSearch(c)}
            className={`px-3 py-1 rounded-full whitespace-nowrap transition-all font-medium ${
              currentCity.toLowerCase() === c.toLowerCase()
                ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xl p-4 flex flex-col gap-3 z-50">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search Indian city..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 text-sm rounded-xl pl-10 pr-4 py-3 border border-slate-200 dark:border-slate-700 focus:outline-none"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          </form>

          <div className="grid grid-cols-2 gap-2 pt-2">
            <button
              onClick={() => { onOpenAssistant(); setMobileMenuOpen(false); }}
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-indigo-600 text-white text-xs font-semibold shadow-md"
            >
              <Sparkles className="w-4 h-4" /> AI Assistant
            </button>
            <button
              onClick={() => { onOpenSpecial(); setMobileMenuOpen(false); }}
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold"
            >
              <ShieldAlert className="w-4 h-4 text-amber-500" /> Monsoon & AQI
            </button>
            <button
              onClick={() => { onOpenMap(); setMobileMenuOpen(false); }}
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold"
            >
              <Compass className="w-4 h-4 text-sky-500" /> Radar Map
            </button>
            <button
              onClick={() => { onToggleUnit(); setMobileMenuOpen(false); }}
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold"
            >
              Unit: {isCelsius ? 'Celsius (°C)' : 'Fahrenheit (°F)'}
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <span className="text-xs text-slate-400 w-full mb-1 font-medium">Quick Indian Cities:</span>
            {quickCities.map((c) => (
              <button
                key={c}
                onClick={() => { onSearch(c); setMobileMenuOpen(false); }}
                className="px-2.5 py-1 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium"
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
