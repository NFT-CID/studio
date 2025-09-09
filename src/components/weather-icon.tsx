'use client';

import type { ElementType } from 'react';
import { useEffect, useState } from 'react';
import {
  Sun, Cloud, CloudRain, CloudSnow, CloudFog, CloudLightning,
  CloudDrizzle, Wind, Snowflake, CloudHail, Moon, Thermometer,
  CloudSun, CloudMoon
} from 'lucide-react';
import { getIconForWeather } from '@/app/actions';
import { Skeleton } from './ui/skeleton';
import { cn } from '@/lib/utils';

type WeatherIconProps = {
  weatherDescription: string;
  className?: string;
};

const iconComponents: { [key: string]: ElementType } = {
  sun: Sun,
  'sun-cloud': CloudSun,
  cloud: Cloud,
  'cloud-rain': CloudRain,
  'cloud-snow': CloudSnow,
  'cloud-fog': CloudFog,
  'cloud-lightning': CloudLightning,
  'cloud-drizzle': CloudDrizzle,
  wind: Wind,
  snowflake: Snowflake,
  'cloud-hail': CloudHail,
  moon: Moon,
  'moon-cloud': CloudMoon,
  default: Thermometer,
};

const animationClasses: { [key: string]: string } = {
  sun: 'animate-spin-slow',
  'sun-cloud': 'animate-float',
  cloud: 'animate-float',
  'cloud-rain': 'animate-float',
  'cloud-snow': 'animate-float',
  'cloud-fog': 'animate-float',
  'cloud-lightning': 'animate-float',
  'cloud-drizzle': 'animate-float',
  wind: '',
  snowflake: 'animate-spin-slow',
  'cloud-hail': 'animate-float',
  moon: '',
  'moon-cloud': 'animate-float',
};

export function WeatherIcon({ weatherDescription, className }: WeatherIconProps) {
  const [iconName, setIconName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function fetchIcon() {
      if (weatherDescription) {
        if(isMounted) {
            setIconName(null);
            setError(null);
        }
        try {
          const name = await getIconForWeather(weatherDescription);
          if (isMounted) {
            setIconName(name);
          }
        } catch (e) {
          if (isMounted) {
            setError('Failed to load icon.');
            setIconName('default');
          }
        }
      }
    }
    fetchIcon();

    return () => {
        isMounted = false;
    }
  }, [weatherDescription]);

  if (!iconName) {
    return <Skeleton className={cn('h-16 w-16 rounded-full', className)} />;
  }

  const IconComponent = iconComponents[iconName] || iconComponents.default;
  const animationClass = animationClasses[iconName] || '';

  return <IconComponent className={cn(animationClass, className)} aria-label={weatherDescription} />;
}
