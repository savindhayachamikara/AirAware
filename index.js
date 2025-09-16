import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = 4000;

app.get("/api/airweather", async (req, res) => {
  const city = req.query.city;
  if (!city) return res.status(400).json({ error: "City is required" });

  try {
    // OpenWeatherMap
    const weatherRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`
    );
    const weatherData = await weatherRes.json();

    if (weatherData.cod && weatherData.cod !== 200) {
      return res.status(weatherData.cod).json({ error: weatherData.message });
    }

    // OpenAQ using coordinates fallback
    const lat = weatherData.coord.lat;
    const lon = weatherData.coord.lon;

    const airRes = await fetch(
      `https://api.openaq.org/v3/latest?coordinates=${lat},${lon}&radius=5000`,
      {
        headers: { "X-API-Key": process.env.OPENAQ_API_KEY }
      }
    );
    const airData = await airRes.json();

    res.json({ airData, weatherData });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
