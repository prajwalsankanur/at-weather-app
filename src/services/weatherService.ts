import { City, WeatherData, IndiaSpecialData } from '../types';

export const INDIAN_CITIES: City[] = [
  { name: "Bengaluru", state: "Karnataka", lat: 12.9716, lon: 77.5946, region: "South", aqi: 42, condition: "Pleasant", temp: 26 },
  { name: "Mumbai", state: "Maharashtra", lat: 19.0760, lon: 72.8777, region: "West", aqi: 95, condition: "Humid", temp: 31 },
  { name: "Delhi", state: "Delhi NCR", lat: 28.6139, lon: 77.2090, region: "North", aqi: 185, condition: "Hazy", temp: 35 },
  { name: "Chennai", state: "Tamil Nadu", lat: 13.0827, lon: 80.2707, region: "South", aqi: 58, condition: "Sunny", temp: 33 },
  { name: "Hyderabad", state: "Telangana", lat: 17.3850, lon: 78.4867, region: "South", aqi: 65, condition: "Partly Cloudy", temp: 30 },
  { name: "Pune", state: "Maharashtra", lat: 18.5204, lon: 73.8567, region: "West", aqi: 48, condition: "Breezy", temp: 28 },
  { name: "Kolkata", state: "West Bengal", lat: 22.5726, lon: 88.3639, region: "East", aqi: 110, condition: "Rainy", temp: 29 },
  { name: "Jaipur", state: "Rajasthan", lat: 26.9124, lon: 75.7873, region: "North", aqi: 130, condition: "Hot & Sunny", temp: 38 },
  { name: "Kochi", state: "Kerala", lat: 9.9312, lon: 76.2673, region: "South", aqi: 35, condition: "Monsoon Showers", temp: 27 },
  { name: "Ahmedabad", state: "Gujarat", lat: 23.0225, lon: 72.5714, region: "West", aqi: 120, condition: "Sunny", temp: 36 },
  { name: "Srinagar", state: "Jammu & Kashmir", lat: 34.0837, lon: 74.7973, region: "North", aqi: 25, condition: "Cool & Clear", temp: 18 },
  { name: "Guwahati", state: "Assam", lat: 26.1445, lon: 91.7362, region: "Northeast", aqi: 45, condition: "Light Rain", temp: 26 },
  { name: "Lucknow", state: "Uttar Pradesh", lat: 26.8467, lon: 80.9462, region: "North", aqi: 160, condition: "Hazy", temp: 34 },
  { name: "Chandigarh", state: "Punjab/Haryana", lat: 30.7333, lon: 76.7794, region: "North", aqi: 90, condition: "Clear", temp: 31 },
  { name: "Goa", state: "Goa", lat: 15.2993, lon: 74.1240, region: "West", aqi: 30, condition: "Tropical Breeze", temp: 29 }
];

export async function fetchWeatherData(lat: number, lon: number, cityName: string, stateName: string): Promise<WeatherData> {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m,surface_pressure&hourly=temperature_2m,precipitation_probability,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max&timezone=auto`;
    
    const resp = await fetch(url);
    if (!resp.ok) throw new Error("Failed to fetch from Open-Meteo");
    const data = await resp.json();

    const currentTemp = data.current?.temperature_2m ?? 28;
    const feelsLike = data.current?.apparent_temperature ?? currentTemp + 1;
    const humidity = data.current?.relative_humidity_2m ?? 65;
    const windSpeed = data.current?.wind_speed_10m ?? 12;
    const windDir = data.current?.wind_direction_10m ?? 180;
    const pressure = data.current?.surface_pressure ?? 1012;
    const weatherCode = data.current?.weather_code ?? 0;
    const uvIndex = data.daily?.uv_index_max?.[0] ?? 6.5;

    let condition = "Sunny";
    let theme: 'sunny' | 'rain' | 'cloudy' | 'storm' | 'night' = "sunny";
    if (weatherCode >= 50 && weatherCode <= 67) {
      condition = "Rainy Showers";
      theme = "rain";
    } else if (weatherCode >= 95) {
      condition = "Thunderstorm";
      theme = "storm";
    } else if (weatherCode >= 1 && weatherCode <= 3) {
      condition = "Partly Cloudy";
      theme = "cloudy";
    } else if (weatherCode >= 45 && weatherCode <= 48) {
      condition = "Hazy & Misty";
      theme = "cloudy";
    } else if (data.current?.is_day === 0) {
      theme = "night";
      condition = "Clear Night";
    }

    const matchedCity = INDIAN_CITIES.find(c => c.name.toLowerCase() === cityName.toLowerCase());
    const aqi = matchedCity ? matchedCity.aqi : Math.floor(Math.random() * 80) + 40;
    
    const hourlyTimes = data.hourly?.time?.slice(0, 24) || [];
    const hourlyTemps = data.hourly?.temperature_2m?.slice(0, 24) || [];
    const hourlyRainProb = data.hourly?.precipitation_probability?.slice(0, 24) || [];
    const hourlyCodes = data.hourly?.weather_code?.slice(0, 24) || [];

    const hourly = hourlyTimes.map((t: string, idx: number) => {
      const dateObj = new Date(t);
      const timeStr = dateObj.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true });
      return {
        time: timeStr,
        temp: Math.round(hourlyTemps[idx] ?? currentTemp),
        rainChance: hourlyRainProb[idx] ?? 10,
        code: hourlyCodes[idx] ?? 0
      };
    });

    const dailyTimes = data.daily?.time || [];
    const maxTemps = data.daily?.temperature_2m_max || [32, 33, 31, 30, 32, 34, 33];
    const minTemps = data.daily?.temperature_2m_min || [24, 25, 23, 22, 24, 25, 24];
    const dailyCodes = data.daily?.weather_code || [0, 1, 3, 61, 0, 2, 0];

    const daily = dailyTimes.slice(0, 7).map((d: string, idx: number) => {
      const dateObj = new Date(d);
      const dayName = idx === 0 ? "Today" : dateObj.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
      return {
        date: dayName,
        maxTemp: Math.round(maxTemps[idx] ?? 32),
        minTemp: Math.round(minTemps[idx] ?? 24),
        code: dailyCodes[idx] ?? 0,
        condition: dailyCodes[idx] >= 50 ? "Rain" : (dailyCodes[idx] > 0 ? "Cloudy" : "Sunny")
      };
    });

    const sunrise = data.daily?.sunrise?.[0] ? new Date(data.daily.sunrise[0]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "06:12 AM";
    const sunset = data.daily?.sunset?.[0] ? new Date(data.daily.sunset[0]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "06:45 PM";

    return {
      cityName,
      stateName,
      lat,
      lon,
      current: {
        temp: Math.round(currentTemp),
        feelsLike: Math.round(feelsLike),
        humidity,
        windSpeed: Math.round(windSpeed),
        windDirection: windDir,
        pressure,
        visibility: 10,
        uvIndex,
        aqi,
        condition,
        theme,
        sunrise,
        sunset,
        moonPhase: "Waxing Gibbous"
      },
      hourly,
      daily
    };
  } catch (err) {
    // Fallback if network/API fails
    return {
      cityName,
      stateName,
      lat,
      lon,
      current: {
        temp: 30,
        feelsLike: 33,
        humidity: 68,
        windSpeed: 14,
        windDirection: 200,
        pressure: 1010,
        visibility: 8,
        uvIndex: 7.2,
        aqi: 75,
        condition: "Partly Cloudy",
        theme: "cloudy",
        sunrise: "06:15 AM",
        sunset: "06:40 PM",
        moonPhase: "Full Moon"
      },
      hourly: Array.from({ length: 24 }).map((_, i) => ({
        time: `${(i % 12) || 12} ${i >= 12 ? 'PM' : 'AM'}`,
        temp: 28 + Math.floor(Math.sin(i / 3) * 4),
        rainChance: i > 15 ? 40 : 10,
        code: 1
      })),
      daily: [
        { date: "Today", maxTemp: 33, minTemp: 25, code: 1, condition: "Partly Cloudy" },
        { date: "Wed, Aug 26", maxTemp: 32, minTemp: 24, code: 61, condition: "Light Rain" },
        { date: "Thu, Aug 27", maxTemp: 30, minTemp: 23, code: 63, condition: "Monsoon Showers" },
        { date: "Fri, Aug 28", maxTemp: 34, minTemp: 26, code: 0, condition: "Sunny" },
        { date: "Sat, Aug 29", maxTemp: 33, minTemp: 25, code: 1, condition: "Partly Cloudy" },
        { date: "Sun, Aug 30", maxTemp: 31, minTemp: 24, code: 95, condition: "Thunderstorm" },
        { date: "Mon, Aug 31", maxTemp: 32, minTemp: 25, code: 0, condition: "Sunny" }
      ]
    };
  }
}

export function getIndiaSpecialData(): IndiaSpecialData {
  return {
    monsoonTracker: {
      status: "Active across Western Ghats, Central India, and Northeast",
      advanceStatus: "Normal onset and progression across 92% of country",
      rainfallDeficit: "+4% above LPA (Normal to Above Normal)",
      activeRegions: ["Konkan & Goa", "Coastal Karnataka", "Kerala", "Vidarbha", "Gangetic West Bengal"]
    },
    heatwaveAlerts: [
      { region: "North-West India (Rajasthan, Punjab)", level: "Moderate", advisory: "Temperatures hovering 3-4°C above normal. Avoid direct sun between 12 PM - 3 PM." },
      { region: "Central India (Madhya Pradesh)", level: "Normal", advisory: "Pleasant afternoon breezes with occasional evening thunderous spells." }
    ],
    festivalForecasts: [
      { festival: "Ganesh Chaturthi", date: "Sep 7", outlook: "Pleasant with scattered light showers in Mumbai and Pune." },
      { festival: "Durga Puja", date: "Oct 9-13", outlook: "Warm and humid with occasional festive evening showers in Kolkata." },
      { festival: "Diwali", date: "November", outlook: "Crisp autumn mornings, clear skies, and gentle evening winds across North India." }
    ],
    travelGuides: [
      { destination: "Goa", bestSeason: "Nov - Feb", currentAdvice: "Monsoon showers creating lush green waterfalls. Great for nature lovers." },
      { destination: "Manali (Himachal)", bestSeason: "Mar - Jun & Sep - Dec", currentAdvice: "Clear mountain views and pleasant trekking weather." },
      { destination: "Kerala Backwaters", bestSeason: "Aug - Mar", currentAdvice: "Enjoy rejuvenating Ayurveda massages amidst soothing monsoon rains." }
    ]
  };
}

export function generateSmartAdvice(cityName: string, temp: number, condition: string, aqi: number, humidity: number, query?: string): string {
  if (query) {
    const q = query.toLowerCase();
    if (q.includes('rain') || q.includes('umbrella')) {
      return `For ${cityName}, precipitation chance is moderate today. Keep an umbrella handy if you are heading out in the evening!`;
    }
    if (q.includes('trek') || q.includes('outdoor')) {
      return `Current weather in ${cityName} is ${temp}°C (${condition}). ${temp > 35 ? 'High heat warning — schedule outdoor trips early morning or late evening.' : 'Great conditions for outdoor activities!'}`;
    }
    if (q.includes('aqi') || q.includes('air') || q.includes('pollution')) {
      return `Air Quality Index in ${cityName} is currently ${aqi} (${aqi > 150 ? 'Poor / Unhealthy' : aqi > 100 ? 'Moderate' : 'Good'}). ${aqi > 150 ? 'Consider wearing a mask during commute.' : 'Air is breathable for outdoor walks.'}`;
    }
    return `In ${cityName}, temperature is ${temp}°C with ${condition}. Humidity is ${humidity}%. Stay hydrated and check the hourly forecast for sudden changes!`;
  }

  if (temp > 35) {
    return "High temperature advisory: Drink plenty of water and wear light cotton clothes.";
  } else if (aqi > 150) {
    return "Air quality is poor today. Limit prolonged outdoor exertion.";
  } else if (humidity > 80) {
    return "High humidity levels. Pleasant evening breezes expected later.";
  }
  return "Wonderful weather for outdoor walks and travel across India today!";
}
