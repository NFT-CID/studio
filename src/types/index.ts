export interface WeatherData {
  current: CurrentWeather;
  forecast: DailyForecast[];
  details: WeatherDetails;
}

export interface CurrentWeather {
  location: string;
  temperature: number;
  condition: string;
  feelsLike: number;
  icon: string;
}

export interface DailyForecast {
  date: string;
  day: string;
  high: number;
  low: number;
  condition: string;
  precipitation: number;
  icon: string;
}

export interface WeatherDetails {
  uvIndex: number;
  humidity: number;
  windSpeed: number;
  sunrise: string;
  sunset: string;
  airPressure: number;
}
