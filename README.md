# WeatherNow — Real-Time City Weather Dashboard

**SkillMe Remote Web Development Internship – Week 1 Milestone**

## Project Overview

**WeatherNow** is a modern, responsive, and production-oriented city weather dashboard built using **HTML5, CSS3, and Vanilla JavaScript**, connected to the **OpenWeatherMap API**. 

It is designed to provide real-time weather information, accurate 7-day forecasts, and detailed atmospheric metrics for cities worldwide with a clean, light-themed interface.

---

## Features

- **City Search Bar**: Search any city worldwide with instant geocoding and live weather retrieval, accessible label support, and Enter key submission.
- **Large Current-Weather Card**: Highlights current temperature, feels-like temperature, high/low range, weather condition emoji, humidity, wind speed, and atmospheric pressure.
- **7-Day Weather Forecast**: Horizontally scrollable Flexbox forecast cards showing daily temperatures and weather conditions.
- **Real API Integration**: Connects to the OpenWeatherMap API with robust error handling and built-in offline/fallback simulation mode for seamless presentation.
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile layouts with clean CSS variables and modern Flexbox grids.

---

## Technologies Used

- **HTML5**: Semantic markup with accessibility attributes (`aria-label`, role tags).
- **CSS3**: Custom properties (CSS variables), Flexbox, CSS Grid, media queries, and smooth hover transitions.
- **JavaScript (Vanilla)**: Fetch API, async/await, DOM manipulation, event handling, and localStorage persistence.
- **OpenWeatherMap API**: Current weather and 5-day forecast endpoints.

---

## Project File Structure

```text
weathernow-city-weather-dashboard/
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore
```

---

## Installation & Running Instructions

1. Clone or download the repository:
   ```bash
   git clone https://github.com/username/weathernow-city-weather-dashboard.git
   ```
2. Open the project folder in your code editor (e.g., VS Code).
3. Open `index.html` in any modern web browser or run it using a local development server (like Live Server in VS Code).

---

## API Key Configuration

WeatherNow comes pre-configured with a public OpenWeatherMap sample key. To use your own API key:
1. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api).
2. Click **"Configure OpenWeatherMap API Key"** at the top right of the dashboard.
3. Enter your API key and click **Save**.

---

## Future Improvements

- Add air pollution / AQI tracking.
- Add interactive weather radar maps.
- Support saved favorite cities using `localStorage`.

---

## License

MIT License &copy; 2026 SkillMe Remote Web Development Internship.
