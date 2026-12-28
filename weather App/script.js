const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const weatherInfo = document.getElementById("weatherInfo");
const message = document.getElementById("message");
const searchButton = searchForm.querySelector("button");

function getDescription(code) {
    if (code === 0) return "Clear Sky";
    if (code <= 3) return "Partly Cloudy";
    if (code <= 48) return "Foggy";
    if (code <= 57) return "Drizzle";
    if (code <= 67) return "Rainy";
    if (code <= 77) return "Snow";
    if (code <= 82) return "Rain Showers";
    if (code <= 86) return "Snow Showers";
    return "Thunderstorm";
}

async function getWeather(city) {
    message.textContent = "Loading weather...";
    weatherInfo.hidden = true;
    searchButton.disabled = true;

    try {
        // Step 1: City ka latitude aur longitude
        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Location API error!");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found!");
        }

        const location = geoData.results[0];

        // Step 2: Weather data
        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,is_day`;

        const response = await fetch(weatherURL);

        if (!response.ok) {
            throw new Error("Weather API error!");
        }

        const data = await response.json();
        const weather = data.current;

        // Step 3: HTML mein data show karo
        document.getElementById("cityName").textContent =
            `${location.name}, ${location.country || ""}`;

        document.getElementById("temperature").textContent =
            Math.round(weather.temperature_2m) + "°C";

        document.getElementById("description").textContent =
            getDescription(weather.weather_code);

        document.getElementById("humidity").textContent =
            weather.relative_humidity_2m + "%";

        document.getElementById("wind").textContent =
            weather.wind_speed_10m + " km/h";

        document.getElementById("feelsLike").textContent =
            Math.round(weather.apparent_temperature) + "°C";

        // Current API mein visibility request nahi ki hai
        document.getElementById("visibility").textContent = "N/A";

        // Weather icon
        const icon = document.getElementById("weatherIcon");
        icon.removeAttribute("src");
        icon.style.display = "none";

        weatherInfo.hidden = false;
        message.textContent = "";

    } catch (error) {
        message.textContent = error.message;
    } finally {
        searchButton.disabled = false;
    }
}

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (city) {
        getWeather(city);
    } else {
        message.textContent = "Enter city name!";
    }
});