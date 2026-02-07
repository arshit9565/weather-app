const API_KEY = "633387738b2443759b8161841250612";

const getWeatherBtn = document.getElementById("getWeatherBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

/* BUTTON CLICK */
getWeatherBtn.addEventListener("click", getWeather);

/* ENTER KEY SUPPORT */
cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        getWeather();
    }
});

/* MAIN FUNCTION */
async function getWeather() {
    const city = cityInput.value.trim();

    if (!city) {
        weatherResult.innerHTML = `<p class="error">Please enter a city name</p>`;
        return;
    }

    weatherResult.innerHTML = "<p>Loading weather...</p>";

    try {
        const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=yes`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();
        renderWeather(data);
    } catch (error) {
        weatherResult.innerHTML = `<p class="error">${error.message}</p>`;
    }
}

/* DISPLAY WEATHER */
function renderWeather(data) {
    const location = data.location;
    const current = data.current;

    weatherResult.innerHTML = `
        <img src="${current.condition.icon}" alt="${current.condition.text}">
        <h2>${location.name}, ${location.country}</h2>
        <p><strong>🌡 Temperature:</strong> ${current.temp_c}°C</p>
        <p><strong>☁ Condition:</strong> ${current.condition.text}</p>
        <p><strong>💧 Humidity:</strong> ${current.humidity}%</p>
        <p><strong>🌬 Wind:</strong> ${current.wind_kph} km/h</p>
    `;
}
