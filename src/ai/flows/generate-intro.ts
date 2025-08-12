// This file is machine-generated - edit with care!

'use server';

/**
 * @fileOverview AI-powered tool to generate a personalized introduction summary based on provided keywords like skills and experience.
 *
 * - generateIntro - A function that handles the personalized introduction generation process.
 * - GenerateIntroInput - The input type for the generateIntro function.
 * - GenerateIntroOutput - The return type for the generateIntro function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateIntroInputSchema = z.object({
  keywords: z.string().describe('Keywords describing skills and experience.'),
  tone: z.string().describe('The desired tone of the introduction (e.g., formal, informal, enthusiastic).'),
  length: z.string().describe('The desired length of the introduction (e.g., short, medium, long).'),
});
export type GenerateIntroInput = z.infer<typeof GenerateIntroInputSchema>;

const GenerateIntroOutputSchema = z.object({
  introduction: z.string().describe('The generated personalized introduction summary.'),
});
export type GenerateIntroOutput = z.infer<typeof GenerateIntroOutputSchema>;

export async function generateIntro(input: GenerateIntroInput): Promise<GenerateIntroOutput> {
  return generateIntroFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateIntroPrompt',
  input: {schema: GenerateIntroInputSchema},
  output: {schema: GenerateIntroOutputSchema},
  prompt: `You are a professional resume writer. Based on the provided keywords, tone, and length, generate a personalized introduction summary for a portfolio.

Keywords: {{{keywords}}}
Tone: {{{tone}}}
Length: {{{length}}}

Introduction:`, 
});

const generateIntroFlow = ai.defineFlow(
  {
    name: 'generateIntroFlow',
    inputSchema: GenerateIntroInputSchema,
    outputSchema: GenerateIntroOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
