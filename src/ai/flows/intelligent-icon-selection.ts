'use server';

/**
 * @fileOverview This file defines a Genkit flow for intelligent weather icon selection.
 *
 * The flow takes a description of weather conditions as input and returns the name of the most appropriate animated weather icon.
 * @fileOverview
 * - `selectWeatherIcon` - A function that handles the weather icon selection process.
 * - `IntelligentIconSelectionInput` - The input type for the `selectWeatherIcon` function.
 * - `IntelligentIconSelectionOutput` - The return type for the `selectWeatherIcon` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentIconSelectionInputSchema = z.object({
  weatherDescription: z
    .string()
    .describe('A detailed description of the current weather conditions.'),
});
export type IntelligentIconSelectionInput = z.infer<typeof IntelligentIconSelectionInputSchema>;

const IntelligentIconSelectionOutputSchema = z.object({
  iconName: z
    .string()
    .describe(
      'The name of the most appropriate animated weather icon based on the weather description.'
    ),
  optimizationNotes: z
    .string()
    .optional()
    .describe('Any notes on how the icon selection was optimized.'),
});
export type IntelligentIconSelectionOutput = z.infer<typeof IntelligentIconSelectionOutputSchema>;

export async function selectWeatherIcon(
  input: IntelligentIconSelectionInput
): Promise<IntelligentIconSelectionOutput> {
  return intelligentIconSelectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentIconSelectionPrompt',
  input: {schema: IntelligentIconSelectionInputSchema},
  output: {schema: IntelligentIconSelectionOutputSchema},
  prompt: `You are an expert in selecting the most appropriate animated weather icons for a weather application.

  Based on the following weather description, select the name of the most suitable animated weather icon from the available icon library.

  Weather Description: {{{weatherDescription}}}

  Consider factors such as the specific weather conditions (e.g., rain, snow, fog, sun), time of day, and overall visual appeal.

  Available Icon Library: [
    "sun",
    "cloud",
    "cloud-rain",
    "cloud-snow",
    "cloud-fog",
    "cloud-lightning",
    "cloud-drizzle",
    "wind",
    "snowflake",
    "cloud-hail",
    "sun-cloud",
    "moon",
    "moon-cloud",
  ]

  Return ONLY the icon name.
  Explain the reasoning for the icon choice, and if there are similar applicable icons, explain why this one was chosen over the other.
  Include these reasoning in the "optimizationNotes" field.
  iconName:`,
});

const intelligentIconSelectionFlow = ai.defineFlow(
  {
    name: 'intelligentIconSelectionFlow',
    inputSchema: IntelligentIconSelectionInputSchema,
    outputSchema: IntelligentIconSelectionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
