const fetchBtn = document.getElementById("fetchBtn");

fetchBtn.addEventListener("click", async () => {
  const city = document.getElementById("city").value.trim();
  if (!city) return alert("Please enter a city");

  const resultEl = document.getElementById("result");
  resultEl.textContent = "Fetching data...";

  try {
    const res = await fetch(`http://localhost:4000/api/airweather?city=${city}`);
    if (!res.ok) throw new Error("Failed to fetch from backend");

    const data = await res.json();

    // Display clean results
    let display = `City: ${city}\n\n`;

    // Weather
    const w = data.weatherData;
    display += `Weather: ${w.weather[0].main} (${w.weather[0].description})\n`;
    display += `Temperature: ${w.main.temp}°C, Humidity: ${w.main.humidity}%\n`;
    display += `Wind: ${w.wind.speed} m/s\n\n`;

    // Air Quality
    const a = data.airData;
    if (a.results && a.results.length > 0) {
      const loc = a.results[0];
      display += `Air Quality – ${loc.location}\n`;
      loc.measurements.forEach(m => {
        display += `${m.parameter}: ${m.value} ${m.unit}\n`;
      });
    } else if (a.message) {
      display += `Air Quality: ${a.message}`;
    } else {
      display += "Air Quality: No data available";
    }

    resultEl.textContent = display;

  } catch (err) {
    console.error(err);
    resultEl.textContent = "Error fetching data. Check console.";
  }
});
