import axios from "axios";
import { useEffect, useState } from "react";

import Bottom from "./Bottom";
import Mid from "./Mid";
import Top from "./Top";
import Search from "./Search";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const CurrentWeather = () => {
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchCity = async (city: string) => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "https://api.weatherapi.com/v1/current.json",
        {
          params: {
            key: API_KEY,
            q: city,
            aqi: "no",
          },
        },
      );

      setWeather(response.data);
    } catch (err) {
      setError("City not found! Please try another city.");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  // Default city: London
  useEffect(() => {
    searchCity("London");
  }, []);

  return (
    <div className="bg-[#156c98] p-5 rounded-2xl m-5 max-w-96 min-w-3xs">
      <Search onSearch={searchCity} loading={loading} />

      <Top />

      {loading && (
        <p className="text-white text-center mt-4">Loading weather...</p>
      )}

      {error && <p className="text-red-200 text-center mt-4">{error}</p>}

      {weather && !loading && (
        <>
          <div className="text-white mt-4">
            <h2 className="font-bold text-lg">{weather.location.name}</h2>

            <p className="text-sm">{weather.location.country}</p>
          </div>

          <Mid
            temperature={weather.current.temp_c}
            condition={weather.current.condition.text}
          />

          <Bottom
            humidity={weather.current.humidity}
            windSpeed={weather.current.wind_kph}
            pressure={weather.current.pressure_mb}
            visibility={weather.current.vis_km}
          />
        </>
      )}
    </div>
  );
};

export default CurrentWeather;
