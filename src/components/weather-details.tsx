import type { WeatherDetails as WeatherDetailsType } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sun, Wind, Droplets, Sunrise, Sunset, Gauge } from 'lucide-react';

interface WeatherDetailsProps {
  data: WeatherDetailsType;
}

function DetailItem({ icon, title, value, unit }: { icon: React.ReactNode; title: string; value: string | number; unit?: string }) {
  return (
    <Card className="bg-primary/5">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          {icon} {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold">{value} <span className="text-lg font-normal">{unit}</span></p>
      </CardContent>
    </Card>
  );
}

export function WeatherDetails({ data }: WeatherDetailsProps) {
  return (
    <Card>
        <CardHeader>
            <CardTitle className="text-xl font-headline">Wetterdetails</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            <DetailItem icon={<Sun className="w-4 h-4" />} title="UV-Index" value={data.uvIndex} />
            <DetailItem icon={<Droplets className="w-4 h-4" />} title="Luftfeuchtigkeit" value={data.humidity} unit="%" />
            <DetailItem icon={<Wind className="w-4 h-4" />} title="Wind" value={data.windSpeed} unit="km/h" />
            <DetailItem icon={<Gauge className="w-4 h-4" />} title="Luftdruck" value={data.airPressure} unit="hPa" />
            <DetailItem icon={<Sunrise className="w-4 h-4" />} title="Sonnenaufgang" value={data.sunrise} />
            <DetailItem icon={<Sunset className="w-4 h-4" />} title="Sonnenuntergang" value={data.sunset} />
        </CardContent>
    </Card>
  );
}
