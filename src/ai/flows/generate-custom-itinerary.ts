'use server';
/**
 * @fileOverview An AI itinerary assistant that generates personalized tour itineraries for Mysore.
 *
 * - generateCustomItinerary - A function that handles the itinerary generation process.
 * - GenerateCustomItineraryInput - The input type for the generateCustomItinerary function.
 * - GenerateCustomItineraryOutput - The return type for the generateCustomItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCustomItineraryInputSchema = z.object({
  preferences: z.string().describe('General preferences for the tour, e.g., "historical sites, nature, food".'),
  timeAvailability: z.string().describe('The available time for the tour, e.g., "2 days", "half a day", "3 hours".'),
  interests: z.array(z.string()).describe('Specific interests for the tour, e.g., ["palaces", "museums", "gardens", "shopping"].'),
});
export type GenerateCustomItineraryInput = z.infer<typeof GenerateCustomItineraryInputSchema>;

const ItineraryActivitySchema = z.object({
  name: z.string().describe('The name of the attraction or activity.'),
  time: z.string().describe('The recommended time for the activity (e.g., "morning", "afternoon", "evening", "10:00 AM - 12:00 PM").'),
  description: z.string().describe('A brief description of the activity or attraction.'),
  duration: z.string().describe('The estimated duration of the activity (e.g., "2 hours", "1.5 hours").'),
  notes: z.string().optional().describe('Any special notes, tips, or recommendations for this activity.'),
});

const DailyItinerarySchema = z.object({
  day: z.number().describe('The day number of the itinerary.'),
  activities: z.array(ItineraryActivitySchema).describe('A list of activities planned for this day.'),
});

const GenerateCustomItineraryOutputSchema = z.object({
  itinerary: z.array(DailyItinerarySchema).describe('A personalized tour itinerary for Mysore, broken down by day.'),
  summary: z.string().describe('A brief summary of the generated itinerary.'),
});
export type GenerateCustomItineraryOutput = z.infer<typeof GenerateCustomItineraryOutputSchema>;

export async function generateCustomItinerary(input: GenerateCustomItineraryInput): Promise<GenerateCustomItineraryOutput> {
  return generateCustomItineraryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCustomItineraryPrompt',
  input: {schema: GenerateCustomItineraryInputSchema},
  output: {schema: GenerateCustomItineraryOutputSchema},
  prompt: `You are an expert tourism guide for Mysore, India. Your task is to create a personalized, detailed, and realistic tour itinerary based on the user's preferences, available time, and interests.\n\nThe itinerary should be structured chronologically for each day, suggesting attractions and activities with estimated durations and practical notes. Consider travel time between locations.\n\nUser Preferences: {{{preferences}}}\nTime Available: {{{timeAvailability}}}\nInterests: {{#each interests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}\n\nHere are some popular attractions and activities in Mysore you can consider: Mysore Palace, Chamundi Hills (Chamundeshwari Temple), Brindavan Gardens (KRS Dam), St. Philomena's Church, Mysore Zoo (Sri Chamarajendra Zoological Gardens), Jaganmohan Palace Art Gallery, Devaraja Market, Rail Museum, Karanji Lake (boating, bird watching).\n\nPlease provide the output in a JSON format matching the following schema, including the 'summary' field.`,
});

const generateCustomItineraryFlow = ai.defineFlow(
  {
    name: 'generateCustomItineraryFlow',
    inputSchema: GenerateCustomItineraryInputSchema,
    outputSchema: GenerateCustomItineraryOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
