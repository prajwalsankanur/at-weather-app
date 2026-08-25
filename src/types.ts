export interface HourlyForecast {
  time: string;
  temp: number;
  rainChance: number;
  code: number;
}

export interface DailyForecast {
  date: string;
  maxTemp: number;
  minTemp: number;
  code: number;
  condition: string;
}

export interface CurrentWeather {
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  pressure: number;
  visibility: number;
  uvIndex: number;
  aqi: number;
  condition: string;
  theme: 'sunny' | 'rain' | 'cloudy' | 'storm' | 'night';
  sunrise: string;
  sunset: string;
  moonPhase: string;
}

export interface WeatherData {
  cityName: string;
  stateName: string;
  lat: number;
  lon: number;
  current: CurrentWeather;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
}

export interface City {
  name: string;
  state: string;
  lat: number;
  lon: number;
  region: string;
  aqi: number;
  condition: string;
  temp: number;
}

export interface MonsoonTrackerInfo {
  status: string;
  advanceStatus: string;
  rainfallDeficit: string;
  activeRegions: string[];
}

export interface HeatwaveAlert {
  region: string;
  level: string;
  advisory: string;
}

export interface FestivalForecast {
  festival: string;
  date: string;
  outlook: string;
}

export interface TravelGuideItem {
  destination: string;
  bestSeason: string;
  currentAdvice: string;
}

export interface IndiaSpecialData {
  monsoonTracker: MonsoonTrackerInfo;
  heatwaveAlerts: HeatwaveAlert[];
  festivalForecasts: FestivalForecast[];
  travelGuides: TravelGuideItem[];
}
