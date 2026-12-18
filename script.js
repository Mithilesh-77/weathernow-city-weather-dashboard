/**
 * WeatherNow — JavaScript Application Logic
 * SkillMe Full Stack Engineer Internship — Week 2 Milestone
 */

// 1. JavaScript Data Structure: sampleWeather object (all temperatures stored in Celsius)
const sampleWeather = {
    current: {
        city: "Chennai",
        country: "IN",
        date: "Thursday, Dec 18, 2026",
        temperature: 32, // Celsius
        feelsLike: 35,
        condition: "Sunny",
        humidity: 65,
        windSpeed: "4.2 m/s",
        pressure: "1012 hPa",
        high: 35,
        low: 27,
        icon: "sunny"
    },
    daily: [
        { date: "Today", fullDate: "Dec 18", condition: "Sunny", temperature: 32, high: 35, low: 27 },
        { date: "Fri", fullDate: "Dec 19", condition: "Partly Cloudy", temperature: 30, high: 33, low: 26 },
        { date: "Sat", fullDate: "Dec 20", condition: "Rainy", temperature: 28, high: 30, low: 24 },
        { date: "Sun", fullDate: "Dec 21", condition: "Sunny", temperature: 33, high: 36, low: 28 },
        { date: "Mon", fullDate: "Dec 22", condition: "Cloudy", temperature: 29, high: 32, low: 25 },
        { date: "Tue", fullDate: "Dec 23", condition: "Stormy", temperature: 26, high: 28, low: 22 },
        { date: "Wed", fullDate: "Dec 24", condition: "Sunny", temperature: 31, high: 34, low: 26 }
    ]
};

// State variables
let currentUnit = 'C'; // Default unit Celsius

// DOM Elements
const searchForm = document.getElementById('search-form');
const cityInput = document.getElementById('city-input');
const searchValidation = document.getElementById('search-validation');
const unitToggleBtn = document.getElementById('unit-toggle-btn');
const tempUnitSymbol = document.getElementById('temp-unit-symbol');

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

// Initialize application on load
document.addEventListener('DOMContentLoaded', () => {
    updateDashboard();

    // Event listener for Unit Toggle (°C / °F)
    unitToggleBtn.addEventListener('click', () => {
        currentUnit = currentUnit === 'C' ? 'F' : 'C';
        unitToggleBtn.textContent = currentUnit === 'C' ? 'Switch to °F' : 'Switch to °C';
        updateDashboard();
    });

    // Event listener for City Search form submission
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = cityInput.value.trim();

        if (query === '') {
            searchValidation.classList.remove('hidden');
            cityInput.focus();
            return;
        }

        searchValidation.classList.add('hidden');
        
        // Update sample weather with searched city name (simulation)
        sampleWeather.current.city = query.charAt(0).toUpperCase() + query.slice(1);
        
        // Randomize sample temperatures slightly for realism on search
        const randomOffset = (query.length % 5) - 2;
        sampleWeather.current.temperature = 28 + randomOffset;
        sampleWeather.current.high = sampleWeather.current.temperature + 3;
        sampleWeather.current.low = sampleWeather.current.temperature - 5;
        sampleWeather.current.feelsLike = sampleWeather.current.temperature + 2;

        updateDashboard();
        cityInput.value = '';
    });

    // Hide validation error on input
    cityInput.addEventListener('input', () => {
        if (cityInput.value.trim() !== '') {
            searchValidation.classList.add('hidden');
        }
    });
});

// 2. Weather Emoji Selection Function
function getWeatherEmoji(condition) {
    const cond = condition.toLowerCase();
    if (cond.includes('sun') || cond.includes('clear')) return '☀️';
    if (cond.includes('cloud')) return '⛅';
    if (cond.includes('rain') || cond.includes('drizzle')) return '🌧️';
    if (cond.includes('storm') || cond.includes('thunder')) return '⛈️';
    if (cond.includes('snow')) return '❄️';
    if (cond.includes('fog') || cond.includes('mist') || cond.includes('haze')) return '🌫️';
    return '🌈';
}

// 3. Celsius / Fahrenheit Conversion Function
function toFahrenheit(celsius) {
    return Math.round((celsius * 9 / 5) + 32);
}

function formatTemp(celsius) {
    if (currentUnit === 'F') {
        return toFahrenheit(celsius);
    }
    return Math.round(celsius);
}

// Update Dashboard (triggers render functions)
function updateDashboard() {
    renderCurrent(sampleWeather.current);
    renderForecast(sampleWeather.daily);
}

// 2. Dynamic Rendering: renderCurrent(data)
function renderCurrent(data) {
    cityTitle.textContent = data.city;
    countryTitle.textContent = data.country;
    dateText.textContent = data.date;

    const emoji = getWeatherEmoji(data.condition);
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
    conditionDesc.textContent = `${data.condition} conditions`;
}

// 2. Dynamic Rendering: renderForecast(days) using template literals
function renderForecast(days) {
    forecastContainer.innerHTML = '';

    days.forEach((day) => {
        const emoji = getWeatherEmoji(day.condition);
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
