# WeatherNow — Real-Time City Weather Dashboard

**SkillMe Full Stack Engineer Internship — Week 4 Milestone**

## Project Overview

**WeatherNow** is a modern, responsive, and production-grade city weather dashboard upgraded for **Week 4** of the SkillMe Full Stack Engineer Internship. It connects to the real-time **Open-Meteo API**, features saved favorite cities with `localStorage` persistence, remembers user preferences (unit and last searched city), and includes accessibility & mobile optimization.

---

## Week 4 Features Implemented

1. **Saved Cities & Favorites**:
   - Save any searched city as a favorite using the **"⭐ Save City"** button beside the city name.
   - Stores city name, country, latitude, and longitude in `localStorage` with safe `try/catch` JSON parsing.
   - Automatically loads saved cities as clickable chips upon reopening the app.
   - Click any saved city chip to instantly load its live weather data using stored coordinates.
   - Remove saved cities individually with the `×` button.
   - Prevents duplicate city entries by normalizing city names and coordinate proximity.
2. **Remember User Preferences**:
   - Automatically remembers the last searched city and restores it upon page reload.
   - Remembers the selected Celsius (°C) or Fahrenheit (°F) temperature unit preference.
3. **Responsive Design & Mobile Optimization**:
   - Fully optimized for mobile screens (including 375px width devices).
   - Prevents horizontal page scrolling while allowing smooth horizontal scrolling for forecast cards.
   - Saved city chips wrap correctly across screen sizes.
4. **Accessibility**:
   - Semantic HTML buttons with descriptive `aria-label` attributes.
   - Visible keyboard focus rings (`:focus-visible`) for smooth keyboard navigation.
5. **Data Safety & Robust Error Handling**:
   - Handles invalid `localStorage` JSON, geolocation rejections, and Open-Meteo API failures gracefully.

---

## Technologies Used

- **HTML5**: Semantic markup with accessibility attributes.
- **CSS3**: Custom CSS variables, Flexbox layout, responsive design, and smooth transitions.
- **JavaScript (Vanilla)**: Fetch API, async/await, Geolocation API, LocalStorage persistence, and dynamic DOM rendering.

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

## Installation & Local Execution

1. Clone or download the repository from GitHub:
   ```bash
   git clone https://github.com/Mithilesh-77/weathernow-city-weather-dashboard.git
   ```
2. Open `index.html` in any modern web browser or run via a local development server (e.g., Live Server in VS Code).

---

## Deployment Link Placeholder

- **Live Preview URL**: [WeatherNow Published Application](https://ais-pre-7i5aa3uf4a6spxexjb4fau-28387863561.asia-east1.run.app)

---

## License

MIT License &copy; 2026 SkillMe Full Stack Engineer Internship.
