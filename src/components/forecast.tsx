import type { DailyForecast } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { WeatherIcon } from './weather-icon';
import { Separator } from './ui/separator';

interface ForecastProps {
  data: DailyForecast[];
}

function ForecastItem({ item }: { item: DailyForecast }) {
  return (
    <div className="flex items-center justify-between w-full py-3">
      <div className="flex items-center gap-4 w-1/3">
        <p className="font-bold w-12">{item.day}</p>
        <WeatherIcon weatherDescription={item.icon} className="w-8 h-8 text-primary" />
      </div>
      <p className="text-sm text-muted-foreground w-1/3 text-center">{item.condition}</p>
      <div className="flex items-center justify-end gap-2 w-1/3 text-right">
        <p className="font-medium">{item.high}°</p>
        <p className="text-muted-foreground">{item.low}°</p>
      </div>
    </div>
  );
}


export function Forecast({ data }: ForecastProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-headline">7-Tage-Vorhersage</CardTitle>
      </CardHeader>
      <CardContent className="px-2 sm:px-6">
        <div className="flex flex-col">
          {data.map((item, index) => (
            <div key={item.date}>
              <ForecastItem item={item} />
              {index < data.length - 1 && <Separator />}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
