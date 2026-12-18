# WeatherNow — Real-Time City Weather Dashboard

**SkillMe Full Stack Engineer Internship — Week 2 Milestone**

## Project Overview

**WeatherNow** is a modern, responsive, and professional city weather dashboard upgraded for **Week 2** of the SkillMe Full Stack Engineer Internship. It uses HTML5, CSS3, and Vanilla JavaScript, driven by a structured sample weather data model with dynamic DOM rendering, unit conversion (°C / °F), and city search validation.

---

## Week 2 Features Implemented

1. **JavaScript Data Structure (`sampleWeather`)**:
   - Structured `sampleWeather` object separating `current` weather details and a `daily` array of exactly 7 forecast days.
   - All internal temperatures stored strictly in Celsius.
2. **Dynamic Dashboard Rendering**:
   - Implemented `renderCurrent(data)`, `renderForecast(days)`, and `getWeatherEmoji(condition)`.
   - All 7 forecast cards are dynamically generated using JavaScript template literals.
   - Appropriate weather emojis assigned for sunny, cloudy, rainy, stormy, and snowy conditions.
3. **Celsius / Fahrenheit Toggle**:
   - Interactive toggle button in the header allowing users to switch units between °C and °F on the fly.
   - Automatic conversion for current temperature, feels-like temperature, high/low range, and all 7 forecast temperatures using the formula `F = C * 9 / 5 + 32`.
4. **City Search Functionality**:
   - Form submission handling with `preventDefault()`.
   - Empty input validation showing a clear visual validation error message.
   - Dynamic city name and weather data updates based on search queries.
5. **Code Quality & UI Consistency**:
   - Fully preserved the existing Week 1 light theme, sky-blue/cyan color palette, rounded cards, smooth hover effects, and responsive mobile/desktop layout.
   - Clean separation of data and display logic with zero console errors.

---

## Known Limitation

- **Sample Data**: As specified for the Week 2 milestone, weather information currently uses sample data (`sampleWeather`) rather than a live external weather API.

---

## Technologies Used

- **HTML5**: Semantic markup with accessibility attributes.
- **CSS3**: Custom CSS variables, Flexbox layouts, responsive design, and smooth hover/transition effects.
- **JavaScript (Vanilla)**: Data structures, dynamic DOM rendering template literals, event listeners, and temperature conversion mathematics.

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

1. Clone or download the repository.
2. Open `index.html` in any modern web browser or use a local development server (e.g., Live Server in VS Code).

---

## License

MIT License &copy; 2026 SkillMe Full Stack Engineer Internship.
