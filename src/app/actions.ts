// @/app/actions.ts
'use server';

import { selectWeatherIcon } from '@/ai/flows/intelligent-icon-selection';

export async function getIconForWeather(weatherDescription: string): Promise<string> {
  try {
    if (!weatherDescription) {
      return 'cloud';
    }
    const result = await selectWeatherIcon({ weatherDescription });
    return result.iconName;
  } catch (error) {
    console.error('Error selecting icon:', error);
    // Return a default icon in case of an error
    return 'cloud';
  }
}
