import type { Weather, WeatherResponse } from '../types/weatherTypes';

export function toWeather(data: WeatherResponse): Weather {
  return {
    name: data.name,
    country: data.sys?.country ?? null,
    temp: data.main.temp,
    feelsLike: data.main.feels_like,
    humidity: data.main.humidity,
    wind: data.wind?.speed ?? 0,
    description: data.weather?.[0]?.description ?? '',
  };
}