/**
 * WeatherNow — JavaScript Application Logic
 * SkillMe Full Stack Engineer Internship — Week 3 Milestone
 * Real-Time Weather API Integration via Open-Meteo
 */

// Application State
let currentUnit = 'C'; // 'C' or 'F'
let weatherDataCache = null;

// DOM Elements
const searchForm = document.getElementById('search-form');
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const searchValidation = document.getElementById('search-validation');
const unitToggleBtn = document.getElementById('unit-toggle-btn');
const locationBtn = document.getElementById('location-btn');
const tempUnitSymbol = document.getElementById('temp-unit-symbol');

const loadingSpinner = document.getElementById('loading-spinner');
const loadingText = document.getElementById('loading-text');
const errorMessage = document.getElementById('error-message');
const errorText = document.getElementById('error-text');
const mainContent = document.getElementById('main-content');

const cityTitle = document.getElementById('city-title');
const countryTitle = document.getElementById('country-title');
const dateText = document.getElementById('date-text');
const weatherEmoji = document.getElementById('weather-emoji');
const weatherCondition = document.getElementById('weather-condition');
const currentTemp = document.getElementById('current-temp');
const maxTemp = document.getElementById('max-temp');
const minTemp = document.getElementById('min-temp');
const feelsLikeText = document.getElementById('feels-like-text');
const humidityVal = document.getElementById('humidity-val');
const windVal = document.getElementById('wind-val');
const pressureVal = document.getElementById('pressure-val');
const conditionDesc = document.getElementById('condition-desc');
const forecastContainer = document.getElementById('forecast-container');

// Initialize App on Load
document.addEventListener('DOMContentLoaded', () => {
    // Load default city (Chennai) on startup
    fetchCityWeather('Chennai');

    // Event listeners
    searchForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const city = cityInput.value.trim();
        if (!city) {
            searchValidation.classList.remove('hidden');
            cityInput.focus();
            return;
        }
        searchValidation.classList.add('hidden');
        await fetchCityWeather(city);
    });

    cityInput.addEventListener('input', () => {
        if (cityInput.value.trim() !== '') {
            searchValidation.classList.add('hidden');
        }
    });

    unitToggleBtn.addEventListener('click', () => {
        currentUnit = currentUnit === 'C' ? 'F' : 'C';
        unitToggleBtn.textContent = currentUnit === 'C' ? 'Switch to °F' : 'Switch to °C';
        if (weatherDataCache) {
            renderDashboard(weatherDataCache);
        }
    });

    locationBtn.addEventListener('click', () => {
        if (!navigator.geolocation) {
            showError('Geolocation is not supported by your browser.');
            return;
        }
        showLoading(true, 'Detecting your location...');
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                try {
                    // Reverse geocode or fetch directly by lat/lon
                    const weather = await getWeather(lat, lon, 'My Location', 'GPS');
                    weatherDataCache = weather;
                    renderDashboard(weather);
                    showLoading(false);
                } catch (err) {
                    showError('Failed to fetch weather for your location.');
                }
            },
            (error) => {
                showLoading(false);
                showError('Location permission denied or unavailable.');
            },
            { timeout: 10000 }
        );
    });
});

// 1. Get Coordinates using Open-Meteo Geocoding API
async function getCoordinates(city) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error('Geocoding service unavailable.');
    }
    const data = await response.json();
    if (!data.results || data.results.length === 0) {
        throw new Error(`City "${city}" not found.`);
    }
    return data.results[0];
}

// 2. Get Weather using Open-Meteo Forecast API
async function getWeather(lat, lon, cityName, countryName) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error('Weather forecast service unavailable.');
    }
    const data = await response.json();
    return transformWeatherData(data, cityName, countryName);
}

// Main Controller for City Search
async function fetchCityWeather(city) {
    showLoading(true, `Searching for ${city}...`);
    errorMessage.classList.add('hidden');

    try {
        const location = await getCoordinates(city);
        const lat = location.latitude;
        const lon = location.longitude;
        const name = location.name;
        const country = location.country || location.admin1 || '';

        const weather = await getWeather(lat, lon, name, country);
        weatherDataCache = weather;
        renderDashboard(weather);
        showLoading(false);
    } catch (error) {
        showLoading(false);
        showError(error.message || 'City not found or network error.');
    }
}

// 3. Data Transformation into Structured Object
function transformWeatherData(apiData, cityName, countryName) {
    const current = apiData.current;
    const daily = apiData.daily;

    const currentTempC = current.temperature_2m;
    const weatherCode = current.weather_code;
    const conditionText = getWeatherConditionText(weatherCode);

    // Format 7 days forecast
    const dailyForecasts = [];
    for (let i = 0; i < daily.time.length; i++) {
        const dateObj = new Date(daily.time[i]);
        const dayName = i === 0 ? 'Today' : dateObj.toLocaleDateString('en-US', { weekday: 'short' });
        const shortDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        
        dailyForecasts.push({
            date: dayName,
            fullDate: shortDate,
            condition: getWeatherConditionText(daily.weather_code[i]),
            weatherCode: daily.weather_code[i],
            temperature: Math.round((daily.temperature_2m_max[i] + daily.temperature_2m_min[i]) / 2),
            high: daily.temperature_2m_max[i],
            low: daily.temperature_2m_min[i]
        });
    }

    return {
        current: {
            city: cityName,
            country: countryName,
            date: new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' }),
            temperature: currentTempC,
            feelsLike: currentTempC + 2, // Estimated feels-like
            condition: conditionText,
            weatherCode: weatherCode,
            humidity: current.relative_humidity_2m,
            windSpeed: `${current.wind_speed_10m} km/h`,
            pressure: '1013 hPa', // Standard atmospheric pressure default
            high: daily.temperature_2m_max[0],
            low: daily.temperature_2m_min[0]
        },
        daily: dailyForecasts
    };
}

// 4. Weather Emoji & Condition Text Mapping (Open-Meteo WMO Codes)
function getWeatherConditionText(code) {
    switch (code) {
        case 0: return 'Clear sky';
        case 1:
        case 2:
        case 3: return 'Partly cloudy';
        case 45:
        case 48: return 'Foggy';
        case 51:
        case 53:
        case 55: return 'Drizzle';
        case 56:
        case 57: return 'Freezing drizzle';
        case 61:
        case 63: return 'Rain';
        case 65: return 'Heavy rain';
        case 66:
        case 67: return 'Freezing rain';
        case 71:
        case 73:
        case 75: return 'Snow';
        case 77: return 'Snow grains';
        case 80:
        case 81:
        case 82: return 'Rain showers';
        case 85:
        case 86: return 'Snow showers';
        case 95: return 'Thunderstorm';
        case 96:
        case 99: return 'Thunderstorm with hail';
        default: return 'Clear sky';
    }
}

function getWeatherEmoji(code) {
    if (code === 0) return '☀️';
    if (code >= 1 && code <= 3) return '🌤️';
    if (code >= 45 && code <= 48) return '🌫️';
    if (code >= 51 && code <= 57) return '🌦️';
    if (code >= 61 && code <= 65) return '🌧️';
    if (code >= 66 && code <= 67) return '🌧️';
    if (code >= 71 && code <= 77) return '❄️';
    if (code >= 80 && code <= 82) return '🌦️';
    if (code >= 85 && code <= 86) return '🌨️';
    if (code >= 95 && code <= 99) return '⛈️';
    return '☀️';
}

// 7. Temperature Conversion (°C / °F)
function toFahrenheit(celsius) {
    return Math.round((celsius * 9 / 5) + 32);
}

function formatTemp(celsius) {
    if (currentUnit === 'F') {
        return toFahrenheit(celsius);
    }
    return Math.round(celsius);
}

// 5. Loading State Helper
function showLoading(show, message = 'Loading weather data...') {
    if (show) {
        loadingText.textContent = message;
        loadingSpinner.classList.remove('hidden');
        mainContent.classList.add('hidden');
        errorMessage.classList.add('hidden');
        searchBtn.disabled = true;
        locationBtn.disabled = true;
    } else {
        loadingSpinner.classList.add('hidden');
        mainContent.classList.remove('hidden');
        searchBtn.disabled = false;
        locationBtn.disabled = false;
    }
}

// 6. Error Handling Helper
function showError(msg) {
    loadingSpinner.classList.add('hidden');
    errorMessage.classList.remove('hidden');
    errorText.textContent = msg;
    searchBtn.disabled = false;
    locationBtn.disabled = false;
}

// Render Dashboard
function renderDashboard(data) {
    renderCurrent(data.current);
    renderForecast(data.daily);
}

function renderCurrent(data) {
    cityTitle.textContent = data.city;
    countryTitle.textContent = data.country || 'GLOBAL';
    dateText.textContent = data.date;

    const emoji = getWeatherEmoji(data.weatherCode);
    weatherEmoji.textContent = emoji;
    weatherCondition.textContent = data.condition;

    const unitSymbol = currentUnit === 'F' ? '°F' : '°C';
    tempUnitSymbol.textContent = unitSymbol;

    currentTemp.textContent = formatTemp(data.temperature);
    maxTemp.textContent = `${formatTemp(data.high)}${unitSymbol}`;
    minTemp.textContent = `${formatTemp(data.low)}${unitSymbol}`;
    feelsLikeText.textContent = `Feels like ${formatTemp(data.feelsLike)}${unitSymbol}`;

    humidityVal.textContent = `${data.humidity}%`;
    windVal.textContent = data.windSpeed;
    pressureVal.textContent = data.pressure;
    conditionDesc.textContent = data.condition;
}

function renderForecast(days) {
    forecastContainer.innerHTML = '';

    days.forEach((day) => {
        const emoji = getWeatherEmoji(day.weatherCode);
        const unitSymbol = currentUnit === 'F' ? '°F' : '°C';
        const highT = formatTemp(day.high);
        const lowT = formatTemp(day.low);

        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <div class="forecast-day">${day.date}</div>
            <div class="forecast-date">${day.fullDate}</div>
            <div class="forecast-icon" role="img" aria-label="${day.condition}">${emoji}</div>
            <div class="forecast-condition">${day.condition}</div>
            <div class="forecast-temps">
                <span class="forecast-max">${highT}${unitSymbol}</span>
                <span class="forecast-min">${lowT}${unitSymbol}</span>
            </div>
        `;
        forecastContainer.appendChild(card);
    });
}
