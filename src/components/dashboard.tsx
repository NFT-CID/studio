'use client';

import { useState, useEffect } from 'react';
import type { WeatherData } from '@/types';
import { getWeatherData } from '@/lib/weather-api';
import { useToast } from '@/hooks/use-toast';
import { DashboardHeader } from './dashboard-header';
import { CurrentWeather } from './current-weather';
import { Forecast } from './forecast';
import { WeatherDetails } from './weather-details';
import { Skeleton } from './ui/skeleton';

function DashboardSkeleton() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <Skeleton className="h-12 w-48" />
                <Skeleton className="h-10 w-64" />
            </div>
            <Skeleton className="h-48 w-full" />
            <div className="grid gap-6 lg:grid-cols-2">
                <Skeleton className="h-96 w-full" />
                <Skeleton className="h-96 w-full" />
            </div>
        </div>
    )
}

export function Dashboard() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [location, setLocation] = useState('Berlin');
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      try {
        const data = await getWeatherData(location);
        setWeatherData(data);
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Fehler",
          description: "Wetterdaten konnten nicht geladen werden.",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [location, toast]);

  const handleSearch = (newLocation: string) => {
    setLocation(newLocation);
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <DashboardHeader onSearch={handleSearch} />
      {loading || !weatherData ? (
        <DashboardSkeleton />
      ) : (
        <div className="space-y-6">
          <CurrentWeather data={weatherData.current} />
          <div className="grid gap-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <Forecast data={weatherData.forecast} />
            </div>
            <div className="lg:col-span-2">
              <WeatherDetails data={weatherData.details} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
