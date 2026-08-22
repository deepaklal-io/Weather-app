const searchBtn = document.getElementById("getWeatherBtn");
const cityInput = document.getElementById("cityInput");
const result = document.getElementById("result");

searchBtn.addEventListener("click", async function() {
  const city = cityInput.value.trim();

  if (!city) {
    result.textContent = "Enter a city name.";
    return;
  }

  result.textContent = "Loading...";

  try {
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}`);
    const geoData = await geoRes.json();

    if (!geoData.results?.length) {
      result.textContent = "City not found.";
      return;
    }

    const { latitude, longitude, name } = geoData.results[0];
    const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
    const weatherData = await weatherRes.json();

    result.innerHTML = `<h2>${name}</h2><p>${weatherData.current_weather.temperature}°C</p>`;
  } catch (error) {
    result.textContent = "Unable to load weather. Please try again.";
  }
});