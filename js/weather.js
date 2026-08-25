/* AT Weather App - Weather Utilities & Logic */

export function cToF(c) {
  return Math.round((c * 9) / 5 + 32);
}

export function formatTemp(c, isCelsius) {
  if (isCelsius) return `${c}°C`;
  return `${cToF(c)}°F`;
}

export function getAqiBadge(aqi) {
  if (aqi <= 50) return { label: "Good", color: "bg-emerald-500 text-white" };
  if (aqi <= 100) return { label: "Satisfactory", color: "bg-amber-500 text-white" };
  if (aqi <= 200) return { label: "Moderate / Poor", color: "bg-orange-500 text-white" };
  return { label: "Very Poor / Severe", color: "bg-rose-600 text-white" };
}

export function generateSmartAdvice(cityName, temp, condition, aqi, humidity, query) {
  if (query) {
    const q = query.toLowerCase();
    if (q.includes('rain') || q.includes('umbrella')) {
      return `For ${cityName}, precipitation chance is moderate today. Keep an umbrella handy if you are heading out in the evening!`;
    }
    if (q.includes('trek') || q.includes('outdoor')) {
      return `Current weather in ${cityName} is ${temp}°C (${condition}). ${temp > 35 ? 'High heat warning — schedule outdoor trips early morning or late evening.' : 'Great conditions for outdoor activities!'}`;
    }
    if (q.includes('aqi') || q.includes('air') || q.includes('pollution')) {
      return `Air Quality Index in ${cityName} is currently ${aqi} (${aqi > 150 ? 'Poor / Unhealthy' : aqi > 100 ? 'Moderate' : 'Good'}). ${aqi > 150 ? 'Consider wearing a mask during commute.' : 'Air is clean and breathable for outdoor walks.'}`;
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
