'use server';
/**
 * @fileOverview An AI agent that recommends photobooth packages based on event details.
 *
 * - recommendPhotoboothPackage - A function that handles the package recommendation process.
 * - RecommendPhotoboothPackageInput - The input type for the recommendPhotoboothPackage function.
 * - RecommendPhotoboothPackageOutput - The return type for the recommendPhotoboothPackage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendPhotoboothPackageInputSchema = z.object({
  eventType: z
    .string()
    .describe(
      'The type of event (e.g., Wedding, Engagement, Birthday, Corporate Event, College Fest, School Event, Festival, Product Launch, Private Celebration, Brand Activation).'
    ),
  guestCount: z.number().describe('The estimated number of guests for the event.').int().positive(),
  budget: z.number().describe('The user\u0027s maximum budget for the photobooth package.').positive(),
});
export type RecommendPhotoboothPackageInput = z.infer<
  typeof RecommendPhotoboothPackageInputSchema
>;

const RecommendedPackageSchema = z.object({
  packageName: z.string().describe('The name of the recommended package.'),
  description: z.string().describe('A brief description of the package and its features.'),
  priceEstimate: z
    .number()
    .describe(
      'An estimated price for the recommended package, which should be within the user\u0027s budget if possible.'
    ),
  reasoning: z
    .string()
    .describe(
      'The detailed reasoning explaining why this package is recommended based on the event type, guest count, and budget.'
    ),
});

const RecommendPhotoboothPackageOutputSchema = z.object({
  recommendations: z.array(RecommendedPackageSchema).describe('A list of recommended photobooth packages.'),
});
export type RecommendPhotoboothPackageOutput = z.infer<
  typeof RecommendPhotoboothPackageOutputSchema
>;

export async function recommendPhotoboothPackage(
  input: RecommendPhotoboothPackageInput
): Promise<RecommendPhotoboothPackageOutput> {
  return recommendPhotoboothPackageFlow(input);
}

const packageRecommendationPrompt = ai.definePrompt({
  name: 'packageRecommendationPrompt',
  input: {schema: RecommendPhotoboothPackageInputSchema},
  output: {schema: RecommendPhotoboothPackageOutputSchema},
  prompt: `You are an expert event planner specializing in luxury photobooth experiences for EverAfter Photobooth.
Your task is to recommend optimal photobooth packages based on the user's event details.

Consider the following information:
Event Type: {{{eventType}}}
Guest Count: {{{guestCount}}}
Budget: {{{budget}}}

Available packages typically include:
- **Silver Package**: Basic setup, standard props, 2 hours, digital photos only.
- **Gold Package**: Enhanced setup, premium props, 3 hours, digital photos and instant prints, custom backdrop.
- **Platinum Package**: Luxury setup, bespoke props, 4 hours, unlimited digital and print photos, photo album, GIF/Boomerang, live gallery, red carpet experience, dedicated attendant.

Provide a list of 1-3 package recommendations that best fit the criteria. For each recommendation, provide the package name, a concise description, an estimated price within the given budget (if applicable, otherwise indicate the closest option), and a clear reasoning for why it's suitable.

Ensure your recommendations are tailored to the luxury and premium feel of EverAfter Photobooth services. If the budget is very restrictive, suggest the best possible option that aligns with quality.
`,
});

const recommendPhotoboothPackageFlow = ai.defineFlow(
  {
    name: 'recommendPhotoboothPackageFlow',
    inputSchema: RecommendPhotoboothPackageInputSchema,
    outputSchema: RecommendPhotoboothPackageOutputSchema,
  },
  async input => {
    const {output} = await packageRecommendationPrompt(input);
    return output!;
  }
);
