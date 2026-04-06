import { useEffect, useState } from "react";
import { DEFAULT_CITY, fetchWeatherData, type WeatherPayload } from "../utils/weather";

export function WeatherWidget() {
  const [data, setData] = useState<WeatherPayload | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!import.meta.env.VITE_OPENWEATHER_API_KEY) {
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const w = await fetchWeatherData(DEFAULT_CITY);
        if (!cancelled) {
          setData(w);
          setActive(true);
        }
      } catch {
        console.warn("Could not load weather");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const city = data?.city ?? DEFAULT_CITY;
  const iconSrc = data
    ? `/assets/weathericons/${data.iconName}.png`
    : "";
  const tempText = data ? `${data.tempC.toFixed(1)}°C` : "";

  return (
    <div
      className={`weather-widget${active ? " weather-widget--active" : ""}`}
      title={`Weather in ${city}`}
    >
      {data && (
        <img
          className="weather-widget__icon"
          src={iconSrc}
          alt={data.description}
        />
      )}
      {tempText && <span className="weather-widget__temp">{tempText}</span>}
      <span className="weather-widget__city">{city}</span>
    </div>
  );
}
