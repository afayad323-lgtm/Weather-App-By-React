import { useState, useEffect } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export default function Forecast({ city, locale }) {
  const [forecast, setForecast] = useState([]);
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!city) return;
    setLoading(true);
    const controller = new AbortController();
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}`,
        {
          signal: controller.signal,
        },
      )
      .then((res) => {
        const days = res.data.list.filter((_, i) => i % 8 === 0).slice(0, 4);
        setForecast(
          days.map((day) => ({
            date: day.dt_txt,
            temp: Math.round(day.main.temp - 272.15),
            description: day.weather[0].description,
            icon: `https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`,
          })),
        );
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      })
      .finally(function () {
        setLoading(false);
      });
    return () => controller.abort();
  }, [city]);
  return (
    <div style={{ marginTop: "20px" }}>
      {loading ? (
        <p>{t("loading")}</p>
      ) : (
        forecast.map((day) => (
          <div
            key={day.date}
            style={{
              fontSize: "0.8rem",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "5px",
            }}
          >
            <span>{day.date.split(" ")[0]}</span>
            <img src={day.icon} alt="" style={{ width: "30px" }} />
            <span>{day.temp}°C</span>
            <span>{t(day.description)}</span>
          </div>
        ))
      )}
    </div>
  );
}
