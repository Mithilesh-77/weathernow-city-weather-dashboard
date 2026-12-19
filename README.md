# WeatherNow — Real-Time City Weather Dashboard

**SkillMe Full Stack Engineer Internship — Week 3 Milestone**

## Project Overview

**WeatherNow** is a modern, responsive, and production-grade city weather dashboard upgraded for **Week 3** of the SkillMe Full Stack Engineer Internship. It connects seamlessly to the free, real-time **Open-Meteo API** (Geocoding and Weather Forecast endpoints) with zero API key requirements.

---

## Week 3 Features Implemented

1. **Geocoding API Integration (`getCoordinates`)**:
   - Fetches latitude, longitude, city name, and country dynamically from `https://geocoding-api.open-meteo.com/v1/search?name={CITY}&count=1`.
   - Handles empty/invalid searches with friendly "City not found" error feedback.
2. **Real-Time Weather API (`getWeather`)**:
   - Connects to `https://api.open-meteo.com/v1/forecast` fetching live current temperature, weather codes, wind speed, relative humidity, and 7-day daily forecast data.
3. **Open-Meteo WMO Weather Code & Emoji Mapping**:
   - Maps official WMO weather codes (0 for Clear sky ☀️, 1–3 for Partly cloudy 🌤️, 51–65 for Rain 🌧️, 95–99 for Thunderstorm ⛈️, etc.).
4. **Loading State & Error Handling**:
   - Disables search buttons and shows an active loading message during API requests.
   - Robust `try/catch` error handling for network failures, invalid input, and missing search results.
5. **Celsius / Fahrenheit Toggle**:
   - Preserves unit conversion (°C / °F) for live weather data across current temperature, feels-like temperature, and all 7 daily forecast cards.
6. **Optional Stretch Goal (Geolocation)**:
   - Added a **"📍 My Location"** button allowing users to fetch live weather instantly based on browser GPS coordinates.

---

## Technologies Used

- **HTML5**: Semantic markup with accessibility attributes.
- **CSS3**: Custom CSS variables, Flexbox layout, responsive design, and smooth transitions.
- **JavaScript (Vanilla)**: Fetch API, async/await, Geolocation API, WMO code mapping, and dynamic DOM rendering.

---

## Project Folder Structure

```text
weathernow-city-weather-dashboard/
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore
```

---

## How to Run Locally

1. Clone or download the repository from GitHub:
   ```bash
   git clone https://github.com/Mithilesh-77/weathernow-city-weather-dashboard.git
   ```
2. Open `index.html` in any modern web browser or run via a local development server (e.g., Live Server in VS Code).

---

## License

MIT License &copy; 2026 SkillMe Full Stack Engineer Internship.
