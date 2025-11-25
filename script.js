const apiKey = "7df4b804c57545f8bd784124252511"; 
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");
const forecastDiv = document.getElementById("forecast");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
        getForecast(city);
    } else {
        alert("Please enter a city name!");
    }
});

// Fetch current weather
async function getWeather(city) {
    try {
        const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;
        const response = await fetch(url);
        if (!response.ok) throw new Error("City not found");
        const data = await response.json();

        const current = data.current;
        const location = data.location;

        weatherResult.innerHTML = `
            <h2>${location.name}, ${location.country}</h2>
            <p><strong>Temperature:</strong> ${current.temp_c} °C</p>
            <p><strong>Humidity:</strong> ${current.humidity}%</p>
            <p><strong>Wind:</strong> ${current.wind_kph} kph</p>
            <p><strong>Condition:</strong> ${current.condition.text}</p>
        `;
    } catch (error) {
        weatherResult.innerHTML = `<p>${error.message}</p>`;
        forecastDiv.innerHTML = '';
    }
}

// Fetch 5-day forecast
async function getForecast(city) {
    try {
        const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=5`;
        const response = await fetch(url);
        if (!response.ok) throw new Error("Forecast not found");
        const data = await response.json();

        const forecastDays = data.forecast.forecastday;
        forecastDiv.innerHTML = '';
        forecastDays.forEach(day => {
            const dayDiv = document.createElement("div");
            dayDiv.classList.add("forecast-day");
            dayDiv.innerHTML = `
                <h4>${day.date}</h4>
                <p><strong>Max Temp:</strong> ${day.day.maxtemp_c} °C</p>
                <p><strong>Min Temp:</strong> ${day.day.mintemp_c} °C</p>
                <p><strong>Condition:</strong> ${day.day.condition.text}</p>
            `;
            forecastDiv.appendChild(dayDiv);
        });
    } catch (error) {
        forecastDiv.innerHTML = `<p>${error.message}</p>`;
    }
}
