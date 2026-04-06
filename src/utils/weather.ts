const DEFAULT_CITY = "Höganäs";

export function getWeatherImageName(weatherId: number): string {
  if (weatherId >= 200 && weatherId < 300) return "thunderstorm";
  if (weatherId >= 300 && weatherId < 400) return "showerrain";
  if (weatherId >= 500 && weatherId < 600)
    return weatherId >= 520 ? "showerrain" : "rain";
  if (weatherId >= 600 && weatherId < 700) return "snow";
  if (weatherId >= 700 && weatherId < 800) return "mist";
  if (weatherId === 800) return "clearsky";
  if (weatherId === 801) return "fewclouds";
  if (weatherId === 802) return "scatteredclouds";
  if (weatherId >= 803 && weatherId < 810) return "brokenclouds";
  return "clearsky";
}

export type WeatherPayload = {
  city: string;
  tempC: number;
  description: string;
  iconName: string;
};

export async function fetchWeatherData(
  city: string = DEFAULT_CITY,
): Promise<WeatherPayload> {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
  if (!apiKey) {
    throw new Error("Missing VITE_OPENWEATHER_API_KEY");
  }
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Could not fetch weather data");
  const data = (await res.json()) as {
    name: string;
    main: { temp: number };
    weather: { description: string; id: number }[];
  };
  const [{ description, id }] = data.weather;
  return {
    city: data.name,
    tempC: data.main.temp,
    description,
    iconName: getWeatherImageName(id),
  };
}

export { DEFAULT_CITY };
