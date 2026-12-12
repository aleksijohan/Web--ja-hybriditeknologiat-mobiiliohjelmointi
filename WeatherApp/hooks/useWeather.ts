
import { useEffect, useState } from 'react';
import Constants from 'expo-constants';
import { toWeather } from '../utils/toWeather';
import type { Weather, WeatherResponse } from '../types/weatherTypes';

export function useWeather(initialQuery: string = 'Oulu') {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [query, setQuery] = useState<string>(initialQuery);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    async function fetchWeather(): Promise<void> {
      try {
        const baseUrl: unknown = Constants.expoConfig?.extra?.API_BASE_URL;
        if (typeof baseUrl !== 'string' || !baseUrl.trim()) {
          throw new Error('API_BASE_URL is missing from the app configuration');
        }
        
        const apiKey = process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY;
        if (!apiKey) {
          throw new Error('EXPO_PUBLIC_OPENWEATHER_API_KEY is missing from .env');
        }

        const url =
          `${baseUrl}/weather?q=${encodeURIComponent(query.trim())}` +
          `&units=metric&appid=${apiKey}`;
        const res = await fetch(url, { signal: controller.signal });
        if (res.status === 404) {
          if (!controller.signal.aborted) setWeather(null);
          return;
        }
        if (!res.ok) {
          throw new Error(
            `Network response was not ok: ${res.status} ${res.statusText}`);
        }
        const data: WeatherResponse = await res.json();
        if (!controller.signal.aborted) setWeather(toWeather(data));
      } catch (err) {
        if (controller.signal.aborted) return;
        console.error('Failed to fetch weather:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch weather');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    const timer = setTimeout(() => {
      fetchWeather();
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return { weather, query, setQuery, loading, error };
}
