'use server';
/**
 * @fileOverview An AI agent for removing the background from an image.
 *
 * - removeImageBackground - A function that handles the AI background removal process.
 * - AIBackgroundRemovalInput - The input type for the removeImageBackground function.
 * - AIBackgroundRemovalOutput - The return type for the removeImageBackground function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIBackgroundRemovalInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AIBackgroundRemovalInput = z.infer<typeof AIBackgroundRemovalInputSchema>;

const AIBackgroundRemovalOutputSchema = z.object({
  processedImageDataUri: z
    .string()
    .describe(
      "The processed image with the background removed, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AIBackgroundRemovalOutput = z.infer<typeof AIBackgroundRemovalOutputSchema>;

export async function removeImageBackground(
  input: AIBackgroundRemovalInput
): Promise<AIBackgroundRemovalOutput> {
  return aiBackgroundRemovalFlow(input);
}

const aiBackgroundRemovalFlow = ai.defineFlow(
  {
    name: 'aiBackgroundRemovalFlow',
    inputSchema: AIBackgroundRemovalInputSchema,
    outputSchema: AIBackgroundRemovalOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image',
      prompt: [
        {media: {url: input.photoDataUri}},
        {text: 'Remove the background from this image. Only provide the processed image as output, no additional text.'},
      ],
      config: {
        responseModalities: ['IMAGE'],
      },
    });

    if (!media || !media.url) {
      throw new Error('Failed to generate image with background removed.');
    }

    return {
      processedImageDataUri: media.url,
    };
  }
);
