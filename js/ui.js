/* AT Weather App - UI Rendering Engine */
import { formatTemp, getAqiBadge } from './weather.js';

export function renderAppUI(container, weatherData, isCelsius, cityList) {
  if (!weatherData) return;

  const { cityName, stateName, current, hourly, daily } = weatherData;
  const aqiInfo = getAqiBadge(current.aqi);

  container.innerHTML = `
    <!-- Top Action Bar & Region Chips -->
    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center; justify-content: space-between; margin-bottom: 1.5rem;">
      <div style="display: flex; gap: 0.5rem; overflow-x: auto; padding-bottom: 0.25rem;">
        ${cityList.map(c => `
          <button class="chip ${c.name.toLowerCase() === cityName.toLowerCase() ? 'active' : ''}" data-city="${c.name}">
            ${c.name}
          </button>
        `).join('')}
      </div>
      <div style="display: flex; gap: 0.75rem; align-items: center;">
        <button id="btn-temp-unit" class="btn btn-secondary" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;">
          Switch to ${isCelsius ? '°F' : '°C'}
        </button>
        <button id="btn-india-special" class="btn btn-primary" style="padding: 0.4rem 0.9rem; font-size: 0.8rem;">
          🇮🇳 India Weather Hub
        </button>
        <button id="btn-radar" class="btn btn-secondary" style="padding: 0.4rem 0.9rem; font-size: 0.8rem;">
          📡 Radar Map
        </button>
        <button id="btn-ai-assistant" class="btn btn-secondary" style="padding: 0.4rem 0.9rem; font-size: 0.8rem;">
          ✨ AI Advisor
        </button>
      </div>
    </div>

    <!-- Hero Card -->
    <div class="weather-hero theme-${current.theme}">
      <div style="position: absolute; right: -2rem; bottom: -2rem; opacity: 0.15; font-size: 14rem; pointer-events: none;">
        ⛅
      </div>
      <div class="hero-flex" style="display: flex; justify-content: space-between; align-items: center; position: relative; z-index: 10;">
        <div>
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
            <h1 style="font-size: 2.25rem; font-weight: 800; letter-spacing: -0.025em;">${cityName}</h1>
            <span style="background: rgba(255,255,255,0.2); padding: 0.2rem 0.75rem; border-radius: 9999px; font-size: 0.8rem; font-weight: 600;">${stateName}</span>
          </div>
          <p style="font-size: 1.1rem; opacity: 0.9; margin-bottom: 1.5rem;">${current.condition} • Feels like ${formatTemp(current.feelsLike, isCelsius)}</p>
          
          <div style="display: flex; align-items: baseline; gap: 1rem;">
            <span style="font-size: 5rem; font-weight: 800; line-height: 1;">${formatTemp(current.temp, isCelsius)}</span>
            <div>
              <p style="font-size: 0.9rem; opacity: 0.9;">H: ${formatTemp(current.temp + 3, isCelsius)} &nbsp; L: ${formatTemp(current.temp - 4, isCelsius)}</p>
              <div style="margin-top: 0.5rem; display: inline-flex; align-items: center; gap: 0.4rem; background: rgba(0,0,0,0.2); padding: 0.3rem 0.75rem; border-radius: 9999px; font-size: 0.8rem;">
                <span>AQI ${current.aqi}</span>
                <span style="background: rgba(255,255,255,0.3); padding: 0.1rem 0.4rem; border-radius: 99px;">${aqiInfo.label}</span>
              </div>
            </div>
          </div>
        </div>

        <div style="background: rgba(255,255,255,0.15); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.25); border-radius: 1.5rem; padding: 1.5rem; max-width: 320px;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem; font-weight: 700; font-size: 0.9rem;">
            <span>✨</span> Smart Weather Tip
          </div>
          <p id="hero-ai-tip" style="font-size: 0.875rem; line-height: 1.5; opacity: 0.95;">
            Wonderful weather for outdoor walks and travel across India today! Stay hydrated.
          </p>
        </div>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="stats-grid">
      <div class="card">
        <p style="font-size: 0.85rem; color: var(--text-muted); font-weight: 600; margin-bottom: 0.5rem;">WIND & DIRECTION</p>
        <div style="display: flex; align-items: baseline; gap: 0.5rem;">
          <span style="font-size: 1.75rem; font-weight: 700;">${current.windSpeed}</span>
          <span style="color: var(--text-muted);">km/h</span>
        </div>
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.5rem;">Direction: ${current.windDirection}° (Monsoon breeze)</p>
      </div>

      <div class="card">
        <p style="font-size: 0.85rem; color: var(--text-muted); font-weight: 600; margin-bottom: 0.5rem;">HUMIDITY & DEW</p>
        <div style="display: flex; align-items: baseline; gap: 0.5rem;">
          <span style="font-size: 1.75rem; font-weight: 700;">${current.humidity}%</span>
        </div>
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.5rem;">The dew point is ${current.temp - 5}° right now.</p>
      </div>

      <div class="card">
        <p style="font-size: 0.85rem; color: var(--text-muted); font-weight: 600; margin-bottom: 0.5rem;">UV INDEX</p>
        <div style="display: flex; align-items: baseline; gap: 0.5rem;">
          <span style="font-size: 1.75rem; font-weight: 700;">${current.uvIndex}</span>
          <span style="color: var(--text-muted);">/ 10</span>
        </div>
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.5rem;">${current.uvIndex > 6 ? 'High sun protection required' : 'Moderate sun levels'}</p>
      </div>

      <div class="card">
        <p style="font-size: 0.85rem; color: var(--text-muted); font-weight: 600; margin-bottom: 0.5rem;">SUNRISE & SUNSET</p>
        <div style="display: flex; justify-content: space-between; margin-top: 0.5rem;">
          <div>
            <p style="font-size: 0.8rem; color: var(--text-muted);">Sunrise</p>
            <p style="font-size: 1.1rem; font-weight: 700;">${current.sunrise}</p>
          </div>
          <div>
            <p style="font-size: 0.8rem; color: var(--text-muted);">Sunset</p>
            <p style="font-size: 1.1rem; font-weight: 700;">${current.sunset}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Forecast Grid -->
    <div class="dashboard-grid">
      <!-- Hourly & Daily Forecast -->
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        <!-- Hourly forecast -->
        <div class="card">
          <h3 style="font-size: 1rem; font-weight: 700; margin-bottom: 1rem;">Hourly Forecast (Next 24 Hours)</h3>
          <div style="display: flex; gap: 1rem; overflow-x: auto; padding-bottom: 0.5rem;">
            ${hourly.map(h => `
              <div style="display: flex; flex-direction: column; align-items: center; min-width: 70px; padding: 0.75rem 0.5rem; background: var(--bg-color); border-radius: 1rem; border: 1px solid var(--border-color);">
                <span style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 0.5rem;">${h.time}</span>
                <span style="font-size: 1.25rem; margin-bottom: 0.5rem;">${h.code >= 50 ? '🌧️' : h.code > 0 ? '⛅' : '☀️'}</span>
                <span style="font-size: 1rem; font-weight: 700; margin-bottom: 0.25rem;">${formatTemp(h.temp, isCelsius)}</span>
                <span style="font-size: 0.7rem; color: #3b82f6;">💧 ${h.rainChance}%</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- 7-Day Forecast -->
        <div class="card">
          <h3 style="font-size: 1rem; font-weight: 700; margin-bottom: 1rem;">7-Day Extended Forecast</h3>
          <div style="display: flex; flex-direction: column; gap: 0.75rem;">
            ${daily.map(d => `
              <div style="display: flex; align-items: center; justify-content: space-between; padding: 0.75rem 1rem; background: var(--bg-color); border-radius: 1rem; border: 1px solid var(--border-color);">
                <div style="display: flex; align-items: center; gap: 1rem; width: 140px;">
                  <span style="font-weight: 600; font-size: 0.9rem;">${d.date}</span>
                </div>
                <div style="display: flex; align-items: center; gap: 0.5rem;">
                  <span>${d.code >= 50 ? '🌧️' : d.code > 0 ? '⛅' : '☀️'}</span>
                  <span style="font-size: 0.85rem; color: var(--text-muted);">${d.condition}</span>
                </div>
                <div style="display: flex; align-items: center; gap: 1rem; font-weight: 700;">
                  <span>${formatTemp(d.maxTemp, isCelsius)}</span>
                  <span style="color: var(--text-muted); font-weight: 400;">${formatTemp(d.minTemp, isCelsius)}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Right Sidebar: India Highlights -->
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        <div class="card" style="background: linear-gradient(135deg, rgba(37,99,235,0.05), rgba(79,70,229,0.05));">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem;">
            <span style="font-size: 1.25rem;">🇮🇳</span>
            <h3 style="font-size: 1rem; font-weight: 700;">India Climate Watch</h3>
          </div>
          <p style="font-size: 0.875rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1rem;">
            Monsoon 2026 is actively progressing across the Western Ghats, central plains, and northeastern states with normal to above-average rainfall.
          </p>
          <button id="btn-india-hub-card" class="btn btn-primary" style="width: 100%;">Explore Monsoon & Festivals</button>
        </div>

        <div class="card">
          <h3 style="font-size: 1rem; font-weight: 700; margin-bottom: 1rem;">Air Quality Index (AQI) Guide</h3>
          <div style="display: flex; flex-direction: column; gap: 0.75rem; font-size: 0.85rem;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span>🟢 Good (0-50)</span>
              <span style="color: #10b981; font-weight: 600;">Clean Air</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span>🟡 Satisfactory (51-100)</span>
              <span style="color: #f59e0b; font-weight: 600;">Acceptable</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span>🟠 Moderate (101-200)</span>
              <span style="color: #f97316; font-weight: 600;">Sensitive groups caution</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span>🔴 Poor / Severe (201+)</span>
              <span style="color: #ef4444; font-weight: 600;">Wear mask outside</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
