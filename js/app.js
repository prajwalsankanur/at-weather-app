/* AT Weather App - Main Application Controller */
import { INDIAN_CITIES, fetchWeatherData, getIndiaSpecialData } from './api.js';
import { renderAppUI } from './ui.js';
import { generateSmartAdvice } from './weather.js';

let currentWeather = null;
let isCelsius = true;
let selectedCity = INDIAN_CITIES[0];

document.addEventListener('DOMContentLoaded', async () => {
  const appContainer = document.getElementById('app-container');
  const searchInput = document.getElementById('search-input');
  const btnGps = document.getElementById('btn-gps');
  
  // Modals
  const indiaModal = document.getElementById('modal-india-special');
  const radarModal = document.getElementById('modal-radar');
  const aiModal = document.getElementById('modal-ai');

  // Load initial weather
  await loadCityWeather(selectedCity);

  // Search input event
  searchInput.addEventListener('keydown', async (e) => {
    if (e.key === 'Enter') {
      const q = searchInput.value.trim();
      if (!q) return;
      const matched = INDIAN_CITIES.find(c => c.name.toLowerCase() === q.toLowerCase() || c.state.toLowerCase() === q.toLowerCase());
      if (matched) {
        selectedCity = matched;
        await loadCityWeather(selectedCity);
      } else {
        // Custom search
        await loadCustomWeather(q);
      }
    }
  });

  // GPS geolocation
  btnGps.addEventListener('click', () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        const data = await fetchWeatherData(lat, lon, "Current Location", "India");
        currentWeather = data;
        render();
      }, () => {
        alert("Unable to retrieve your location.");
      });
    }
  });

  // Event delegation for dynamic UI clicks
  document.addEventListener('click', async (e) => {
    // City chip click
    const chipBtn = e.target.closest('[data-city]');
    if (chipBtn) {
      const cityName = chipBtn.getAttribute('data-city');
      const matched = INDIAN_CITIES.find(c => c.name.toLowerCase() === cityName.toLowerCase());
      if (matched) {
        selectedCity = matched;
        await loadCityWeather(selectedCity);
      }
    }

    // Temp unit switch
    if (e.target.id === 'btn-temp-unit' || e.target.closest('#btn-temp-unit')) {
      isCelsius = !isCelsius;
      render();
    }

    // India Special Hub open
    if (e.target.id === 'btn-india-special' || e.target.id === 'btn-india-hub-card' || e.target.closest('#btn-india-special') || e.target.closest('#btn-india-hub-card')) {
      openIndiaModal();
    }

    // Radar open
    if (e.target.id === 'btn-radar' || e.target.closest('#btn-radar')) {
      radarModal.classList.remove('hidden');
    }

    // AI Assistant open
    if (e.target.id === 'btn-ai-assistant' || e.target.closest('#btn-ai-assistant')) {
      aiModal.classList.remove('hidden');
    }

    // Close modals
    if (e.target.classList.contains('close-modal') || e.target.classList.contains('modal-overlay')) {
      document.querySelectorAll('.modal-overlay').forEach(m => m.classList.add('hidden'));
    }
  });

  // AI chat send button
  const sendAiBtn = document.getElementById('send-ai-btn');
  const aiInput = document.getElementById('ai-input');
  if (sendAiBtn && aiInput) {
    sendAiBtn.addEventListener('click', handleAiQuery);
    aiInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleAiQuery();
    });
  }

  function handleAiQuery() {
    const text = aiInput.value.trim();
    if (!text) return;
    const chatBody = document.getElementById('ai-chat-body');
    
    // Append user msg
    chatBody.innerHTML += `<div style="text-align: right; margin-bottom: 0.75rem;"><span style="background: var(--primary); color: white; padding: 0.5rem 1rem; border-radius: 1rem; display: inline-block; font-size: 0.9rem;">${text}</span></div>`;
    aiInput.value = '';

    setTimeout(() => {
      const advice = generateSmartAdvice(currentWeather.cityName, currentWeather.current.temp, currentWeather.current.condition, currentWeather.current.aqi, currentWeather.current.humidity, text);
      chatBody.innerHTML += `<div style="text-align: left; margin-bottom: 0.75rem;"><span style="background: var(--border-color); color: var(--text-main); padding: 0.5rem 1rem; border-radius: 1rem; display: inline-block; font-size: 0.9rem;">${advice}</span></div>`;
      chatBody.scrollTop = chatBody.scrollHeight;
    }, 500);
  }
});

async function loadCityWeather(city) {
  const data = await fetchWeatherData(city.lat, city.lon, city.name, city.state);
  currentWeather = data;
  render();
}

async function loadCustomWeather(queryName) {
  const data = await fetchWeatherData(20.5937, 78.9629, queryName, "India");
  currentWeather = data;
  render();
}

function render() {
  const appContainer = document.getElementById('app-container');
  renderAppUI(appContainer, currentWeather, isCelsius, INDIAN_CITIES);
}

function openIndiaModal() {
  const data = getIndiaSpecialData();
  const contentEl = document.getElementById('india-modal-content');
  const modal = document.getElementById('modal-india-special');

  contentEl.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 1.5rem;">
      <div class="card" style="background: rgba(37,99,235,0.05);">
        <h4 style="font-weight: 700; font-size: 1.1rem; margin-bottom: 0.5rem;">🌧️ Monsoon Tracker 2026</h4>
        <p style="font-size: 0.9rem; margin-bottom: 0.5rem;"><strong>Status:</strong> ${data.monsoonTracker.status}</p>
        <p style="font-size: 0.9rem; margin-bottom: 0.5rem;"><strong>Progression:</strong> ${data.monsoonTracker.advanceStatus}</p>
        <p style="font-size: 0.9rem;"><strong>Rainfall Forecast:</strong> ${data.monsoonTracker.rainfallDeficit}</p>
      </div>

      <div class="card">
        <h4 style="font-weight: 700; font-size: 1.1rem; margin-bottom: 0.75rem;">⚡ Regional Heatwave & Weather Advisories</h4>
        ${data.heatwaveAlerts.map(h => `
          <div style="margin-bottom: 0.75rem; padding-bottom: 0.75rem; border-bottom: 1px solid var(--border-color);">
            <p style="font-weight: 600; font-size: 0.9rem;">${h.region} <span style="background: #fef3c7; color: #d97706; padding: 0.1rem 0.5rem; border-radius: 99px; font-size: 0.75rem;">${h.level}</span></p>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.25rem;">${h.advisory}</p>
          </div>
        `).join('')}
      </div>

      <div class="card">
        <h4 style="font-weight: 700; font-size: 1.1rem; margin-bottom: 0.75rem;">🎉 Upcoming Festival Weather Outlooks</h4>
        ${data.festivalForecasts.map(f => `
          <div style="margin-bottom: 0.75rem; padding-bottom: 0.75rem; border-bottom: 1px solid var(--border-color);">
            <p style="font-weight: 600; font-size: 0.9rem;">${f.festival} (${f.date})</p>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.25rem;">${f.outlook}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
}
