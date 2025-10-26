import React, { useState, useEffect } from 'react';
import { ThermometerIcon } from './icons/ThermometerIcon';
import { SunIcon } from './icons/SunIcon';
import { CloudSunIcon } from './icons/CloudSunIcon';
import { CloudIcon } from './icons/CloudIcon';
import { CloudRainIcon } from './icons/CloudRainIcon';
import { SnowflakeIcon } from './icons/SnowflakeIcon';

interface WeatherForecastProps {
  latitude: number;
  longitude: number;
  city: string;
}

interface WeatherData {
  current: {
    temperature: number;
    weatherCode: number;
  };
  daily: {
    time: string[];
    weatherCode: number[];
    maxTemp: number[];
    minTemp: number[];
  };
}

const getWeatherIcon = (code: number, size: string = "w-8 h-8") => {
  switch (code) {
    case 0:
      return <SunIcon className={`${size} text-yellow-500`} />;
    case 1:
    case 2:
      return <CloudSunIcon className={`${size} text-slate-500`} />;
    case 3:
        return <CloudIcon className={`${size} text-slate-500`} />;
    case 61:
    case 63:
    case 65:
    case 80:
    case 81:
    case 82:
        return <CloudRainIcon className={`${size} text-blue-500`} />;
    case 71:
    case 73:
    case 75:
    case 77:
    case 85:
    case 86:
        return <SnowflakeIcon className={`${size} text-sky-400`} />;
    default:
      return <CloudIcon className={`${size} text-slate-500`} />;
  }
};

const weatherDescriptions: { [key: number]: string } = {
  0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
  61: "Slight rain", 63: "Moderate rain", 65: "Heavy rain",
  71: "Slight snow", 73: "Moderate snow", 75: "Heavy snow",
  80: "Slight showers", 81: "Rain showers", 82: "Violent showers"
};

const WeatherForecast: React.FC<WeatherForecastProps> = ({ latitude, longitude, city }) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=4`);
        if (!response.ok) {
          throw new Error('Failed to fetch weather data');
        }
        const data = await response.json();
        setWeather({
          current: {
            temperature: Math.round(data.current.temperature_2m),
            weatherCode: data.current.weather_code
          },
          daily: {
            time: data.daily.time.slice(1, 4),
            weatherCode: data.daily.weather_code.slice(1, 4),
            maxTemp: data.daily.temperature_2m_max.slice(1, 4).map(Math.round),
            minTemp: data.daily.temperature_2m_min.slice(1, 4).map(Math.round)
          }
        });
      } catch (e) {
        setError('Could not load weather forecast.');
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [latitude, longitude]);

  if (loading) {
    return (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg text-center">
            <p className="text-sm text-slate-500 dark:text-slate-400">Loading weather...</p>
        </div>
    );
  }

  if (error || !weather) {
    return (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg text-center">
             <p className="text-sm text-red-500 dark:text-red-400">{error}</p>
        </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
            <ThermometerIcon className="w-6 h-6 mr-3 text-sky-500" />
            Weather Forecast
        </h2>
        
        <div className="flex items-center gap-4 border-b border-slate-200 dark:border-slate-700 pb-4 mb-4">
            {getWeatherIcon(weather.current.weatherCode, "w-16 h-16")}
            <div>
                <p className="text-4xl font-bold text-slate-800 dark:text-slate-200">{weather.current.temperature}°C</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">{weatherDescriptions[weather.current.weatherCode] || 'Cloudy'}</p>
            </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
            {weather.daily.time.map((time, index) => (
                <div key={time} className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                      {new Date(time).toLocaleDateString('en-US', { weekday: 'short' })}
                    </p>
                    <div className="my-2 flex justify-center">
                      {getWeatherIcon(weather.daily.weatherCode[index])}
                    </div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {weather.daily.maxTemp[index]}°
                        <span className="text-slate-500 dark:text-slate-400"> / {weather.daily.minTemp[index]}°</span>
                    </p>
                </div>
            ))}
        </div>
    </div>
  );
};

export default WeatherForecast;
