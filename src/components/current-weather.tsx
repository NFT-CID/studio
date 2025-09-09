import type { CurrentWeather as CurrentWeatherType } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { WeatherIcon } from './weather-icon';

interface CurrentWeatherProps {
  data: CurrentWeatherType;
}

export function CurrentWeather({ data }: CurrentWeatherProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-xl font-headline">{data.location}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <WeatherIcon weatherDescription={data.icon} className="w-24 h-24 text-accent" />
          <div>
            <p className="text-6xl font-bold font-headline">{data.temperature}°</p>
            <p className="text-muted-foreground">{data.condition}</p>
          </div>
        </div>
        <p className="text-muted-foreground">
          Gefühlt wie {data.feelsLike}°
        </p>
      </CardContent>
    </Card>
  );
}
