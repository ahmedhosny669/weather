const apiKey = 'c08605b4b93510185ef5af251d1f2ca3';
const citySelect = document.getElementById('citySelect');
const searchBtn = document.getElementById('searchBtn');
const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const condition = document.getElementById('condition');
const weatherIcon = document.getElementById('weatherIcon');

// Load last selected city from localStorage
window.onload = () => {
  const lastCity = localStorage.getItem('lastCity');
  if (lastCity) {
    citySelect.value = lastCity;
    fetchWeather(lastCity);
  }
};

// Search button click handler
searchBtn.addEventListener('click', () => {
  const city = citySelect.value;
  if (city) {
    localStorage.setItem('lastCity', city);
    fetchWeather(city);
  }
});

// Fetch weather data from OpenWeatherMap
function fetchWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.cod === 200) {
        cityName.textContent = data.name;
        temperature.textContent = `${Math.round(data.main.temp)} °C`;
        condition.textContent = data.weather[0].main;
        updateIcon(data.weather[0].main);
      } else {
        showError('City not found');
      }
    })
    .catch(() => {
      showError('Unable to fetch weather');
    });
}

// Update weather icon based on condition
function updateIcon(condition) {
  const icons = {
    Clear: 'fas fa-sun',
    Clouds: 'fas fa-cloud',
    Rain: 'fas fa-cloud-showers-heavy',
    Snow: 'fas fa-snowflake',
    Thunderstorm: 'fas fa-bolt',
    Drizzle: 'fas fa-cloud-rain',
    Mist: 'fas fa-smog',
    Smoke: 'fas fa-smog',
    Haze: 'fas fa-smog',
    Dust: 'fas fa-smog',
    Fog: 'fas fa-smog',
    Sand: 'fas fa-smog',
    Ash: 'fas fa-smog',
    Squall: 'fas fa-wind',
    Tornado: 'fas fa-wind'
  };

  weatherIcon.className = icons[condition] || 'fas fa-question';
}

// Show error message
function showError(message) {
  cityName.textContent = message;
  temperature.textContent = '--';
  condition.textContent = '--';
  weatherIcon.className = 'fas fa-exclamation-triangle';
  console.error('Weather API error:', message);
}