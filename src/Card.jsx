import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import axios from "axios";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import CitySelect from "./CitySelect";
import Forecast from "./Forecast";
import { Button } from "@mui/material";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export default function MainCard({ locale, dateAndTime }) {
  const [selectedCity, setSelectedCity] = useState(() => {
    return localStorage.getItem("selectedCity") || "Cairo,EG";
  });
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();
  const [showForecast, setShowForecast] = useState(false);

  function handleForecastToggle() {
    setShowForecast((prev) => !prev);
  }

  const [temp, setTemp] = useState({
    number: null,
    description: "",
    min: null,
    max: null,
    icon: null,
  });

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${selectedCity}&appid=${API_KEY}`,
        { signal: controller.signal },
      )
      .then(function (response) {
        const responseTemp = Math.round(response.data.main.temp - 272.15);
        const minTemp = Math.round(response.data.main.temp_min - 272.15);
        const maxTemp = Math.round(response.data.main.temp_max - 272.15);
        const description = response.data.weather[0].description;
        const icon = response.data.weather[0].icon;

        setTemp({
          number: responseTemp,
          description: description,
          min: minTemp,
          max: maxTemp,
          icon: `https://openweathermap.org/img/wn/${icon}@2x.png`,
        });
      })
      .catch(function (error) {
        console.log(error);
      })
      .finally(() => setLoading(false));

    return () => {
      controller.abort();
    };
  }, [selectedCity]);

  useEffect(() => {
    localStorage.setItem("selectedCity", selectedCity);
  }, [selectedCity]);

  return (
    <div
      className="main-card"
      style={{
        background: "linear-gradient(135deg, #1976d2, #42a5f5)",
        color: "white",
        padding: "10px",
        borderRadius: "10px",
        boxShadow: "0px 8px 20px rgba(0,0,0,0.5)",
      }}
    >
      {/* city & time */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "start",
        }}
      >
        <div style={{ marginRight: "20px" }}>
          <CitySelect
            value={selectedCity}
            onChange={setSelectedCity}
            disabled={loading}
            locale={locale}
          />
        </div>
        <Typography
          variant="h5"
          style={{ marginRight: "20px", color: "#e3f2fd" }}
        >
          {dateAndTime}
        </Typography>
      </div>

      <hr style={{ borderColor: "rgba(255,255,255,0.2)" }} />

      {/* temp & details */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          padding: "10px",
        }}
      >
        {/* temp info */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "#ffca28",
            }}
          >
            <Typography variant="h1" fontWeight="bold">
              {temp.number}
            </Typography>
            <img src={temp.icon} alt="" />
          </div>

          <Typography variant="h6" style={{ color: "#e0e0e0" }}>
            {t(temp.description)}
          </Typography>

          {/* min & max temp */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-around",
              color: "#bbdefb",
            }}
          >
            <h5>
              {t("max")}: {temp.max}
            </h5>
            <h5> | </h5>
            <h5>
              {t("min")}: {temp.min}
            </h5>
          </div>
        </div>

        {/* Cloud icon */}
        <CloudIcon
          style={{ fontSize: "150px", color: "rgba(255,255,255,0.25)" }}
        />
      </div>

      {/* Forecast toggle & container */}
      <div style={{ width: "100%", marginTop: "15px", textAlign: "center" }}>
        <Button
          variant="outlined"
          style={{ color: "white", borderColor: "white" }}
          onClick={handleForecastToggle}
        >
          {showForecast ? t("hide_forecast") : t("show_forecast")}
        </Button>

        {showForecast && (
          <div className="forecast-container" style={{ marginTop: "15px" }}>
            <Forecast city={selectedCity} locale={locale} />
          </div>
        )}
      </div>
    </div>
  );
}
