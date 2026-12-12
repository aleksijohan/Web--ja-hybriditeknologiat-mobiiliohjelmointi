export type Weather = {
  name: string;
  country?: string | null;
  temp: number;
  feelsLike: number;
  humidity: number;
  wind: number;
  description: string;
};


export type WeatherResponse = {
  name: string;
  sys?: { country?: string };
  main: { temp: number; feels_like: number; humidity: number };
  wind?: { speed?: number };
  weather?: { description?: string }[];
};
