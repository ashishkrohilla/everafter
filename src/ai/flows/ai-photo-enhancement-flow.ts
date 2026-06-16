'use server';
/**
 * @fileOverview An AI agent for enhancing event photos.
 *
 * - enhancePhoto - A function that handles the photo enhancement process.
 * - AIPhotoEnhancementInput - The input type for the enhancePhoto function.
 * - AIPhotoEnhancementOutput - The return type for the enhancePhoto function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIPhotoEnhancementInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of an event, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AIPhotoEnhancementInput = z.infer<typeof AIPhotoEnhancementInputSchema>;

const AIPhotoEnhancementOutputSchema = z.object({
  enhancedPhotoDataUri: z
    .string()
    .describe(
      "The enhanced photo, as a data URI that includes brightness, contrast, and sharpness optimization. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AIPhotoEnhancementOutput = z.infer<typeof AIPhotoEnhancementOutputSchema>;

export async function enhancePhoto(input: AIPhotoEnhancementInput): Promise<AIPhotoEnhancementOutput> {
  return aiPhotoEnhancementFlow(input);
}

const aiPhotoEnhancementPrompt = ai.definePrompt({
  name: 'aiPhotoEnhancementPrompt',
  input: { schema: AIPhotoEnhancementInputSchema },
  output: { schema: AIPhotoEnhancementOutputSchema },
  model: 'googleai/gemini-2.5-flash-image',
  config: {
    responseModalities: ['TEXT', 'IMAGE'],
  },
  prompt: [
    { media: { url: '{{{photoDataUri}}}' } },
    { text: 'Enhance this photo by optimizing its brightness, contrast, and sharpness to meet a high-quality visual standard. Return only the enhanced image.' },
  ],
});

const aiPhotoEnhancementFlow = ai.defineFlow(
  {
    name: 'aiPhotoEnhancementFlow',
    inputSchema: AIPhotoEnhancementInputSchema,
    outputSchema: AIPhotoEnhancementOutputSchema,
  },
  async (input) => {
    const { media } = await aiPhotoEnhancementPrompt(input);

    if (!media || media.length === 0 || !media[0].url) {
      throw new Error('Failed to generate enhanced image.');
    }

    return {
      enhancedPhotoDataUri: media[0].url,
    };
  }
);
