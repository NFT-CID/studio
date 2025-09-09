import type { WeatherData } from '@/types';

const mockData: { [key: string]: WeatherData } = {
  berlin: {
    current: {
      location: 'Berlin, Deutschland',
      temperature: 15,
      condition: 'Leicht bewölkt',
      feelsLike: 14,
      icon: 'Slightly cloudy with sun',
    },
    forecast: [
      { date: 'Heute', day: 'Mo', high: 18, low: 10, condition: 'Sonnig', precipitation: 10, icon: 'sunny' },
      { date: 'Morgen', day: 'Di', high: 20, low: 12, condition: 'Leicht bewölkt', precipitation: 15, icon: 'partly cloudy' },
      { date: '20. Mai', day: 'Mi', high: 17, low: 9, condition: 'Regenschauer', precipitation: 60, icon: 'rain showers' },
      { date: '21. Mai', day: 'Do', high: 16, low: 8, condition: 'Stark bewölkt', precipitation: 30, icon: 'heavy clouds' },
      { date: '22. Mai', day: 'Fr', high: 19, low: 11, condition: 'Gewitter', precipitation: 70, icon: 'thunderstorms' },
      { date: '23. Mai', day: 'Sa', high: 22, low: 14, condition: 'Sonnig', precipitation: 5, icon: 'sunny' },
      { date: '24. Mai', day: 'So', high: 21, low: 13, condition: 'Leichter Schneefall', precipitation: 40, icon: 'light snow' },
    ],
    details: {
      uvIndex: 5,
      humidity: 65,
      windSpeed: 10,
      sunrise: '05:30',
      sunset: '20:45',
      airPressure: 1012,
    },
  },
  münchen: {
    current: {
      location: 'München, Deutschland',
      temperature: 18,
      condition: 'Sonnig',
      feelsLike: 18,
      icon: 'clear sky and sunny',
    },
    forecast: [
      { date: 'Heute', day: 'Mo', high: 22, low: 12, condition: 'Sonnig', precipitation: 5, icon: 'sunny' },
      { date: 'Morgen', day: 'Di', high: 23, low: 14, condition: 'Sonnig', precipitation: 10, icon: 'sunny' },
      { date: '20. Mai', day: 'Mi', high: 20, low: 11, condition: 'Leichte Regenschauer', precipitation: 40, icon: 'light rain' },
      { date: '21. Mai', day: 'Do', high: 19, low: 10, condition: 'Stark bewölkt', precipitation: 20, icon: 'heavy clouds' },
      { date: '22. Mai', day: 'Fr', high: 21, low: 13, condition: 'Leicht bewölkt', precipitation: 15, icon: 'partly cloudy' },
      { date: '23. Mai', day: 'Sa', high: 24, low: 15, condition: 'Sonnig', precipitation: 5, icon: 'sunny' },
      { date: '24. Mai', day: 'So', high: 23, low: 14, condition: 'Leicht bewölkt', precipitation: 10, icon: 'partly cloudy' },
    ],
    details: {
      uvIndex: 7,
      humidity: 55,
      windSpeed: 5,
      sunrise: '05:45',
      sunset: '20:30',
      airPressure: 1015,
    },
  },
  hamburg: {
    current: {
      location: 'Hamburg, Deutschland',
      temperature: 12,
      condition: 'Windig und regnerisch',
      feelsLike: 10,
      icon: 'windy with rain',
    },
    forecast: [
        { date: 'Heute', day: 'Mo', high: 14, low: 8, condition: 'Regen', precipitation: 80, icon: 'rain' },
        { date: 'Morgen', day: 'Di', high: 15, low: 9, condition: 'Regenschauer', precipitation: 70, icon: 'rain showers' },
        { date: '20. Mai', day: 'Mi', high: 16, low: 10, condition: 'Stark bewölkt', precipitation: 40, icon: 'heavy clouds' },
        { date: '21. Mai', day: 'Do', high: 15, low: 9, condition: 'Leichter Nebel', precipitation: 20, icon: 'light fog' },
        { date: '22. Mai', day: 'Fr', high: 17, low: 11, condition: 'Leicht bewölkt', precipitation: 25, icon: 'partly cloudy' },
        { date: '23. Mai', day: 'Sa', high: 18, low: 12, condition: 'Leicht bewölkt', precipitation: 20, icon: 'partly cloudy' },
        { date: '24. Mai', day: 'So', high: 16, low: 10, condition: 'Regenschauer', precipitation: 60, icon: 'rain showers' },
    ],
    details: {
        uvIndex: 3,
        humidity: 80,
        windSpeed: 25,
        sunrise: '05:15',
        sunset: '21:15',
        airPressure: 1005,
    },
  },
};

export const getWeatherData = (location: string): Promise<WeatherData> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const locationKey = location.toLowerCase();
      const data = mockData[locationKey] || mockData.berlin;
      resolve(data);
    }, 500);
  });
};
