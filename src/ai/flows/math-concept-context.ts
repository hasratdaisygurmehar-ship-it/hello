'use server';
/**
 * @fileOverview This file implements a Genkit flow for providing brief explanations
 * or historical context for mathematical concepts.
 *
 * - mathConceptContext - A function that handles the request for mathematical concept context.
 * - MathConceptContextInput - The input type for the mathConceptContext function.
 * - MathConceptContextOutput - The return type for the mathConceptContext function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MathConceptContextInputSchema = z.object({
  concept: z
    .string()
    .describe(
      'The mathematical concept or operation for which to provide context (e.g., "Pythagorean theorem", "integral", "prime numbers").'
    ),
});
export type MathConceptContextInput = z.infer<typeof MathConceptContextInputSchema>;

const MathConceptContextOutputSchema = z.object({
  explanation: z
    .string()
    .describe('A brief explanation or historical context of the mathematical concept.'),
});
export type MathConceptContextOutput = z.infer<typeof MathConceptContextOutputSchema>;

export async function mathConceptContext(
  input: MathConceptContextInput
): Promise<MathConceptContextOutput> {
  return mathConceptContextFlow(input);
}

const mathConceptContextPrompt = ai.definePrompt({
  name: 'mathConceptContextPrompt',
  input: {schema: MathConceptContextInputSchema},
  output: {schema: MathConceptContextOutputSchema},
  prompt: `Provide a concise and informative explanation or historical context for the following mathematical concept or operation.

Mathematical Concept: {{{concept}}}

Explanation: `,
});

const mathConceptContextFlow = ai.defineFlow(
  {
    name: 'mathConceptContextFlow',
    inputSchema: MathConceptContextInputSchema,
    outputSchema: MathConceptContextOutputSchema,
  },
  async input => {
    const {output} = await mathConceptContextPrompt(input);
    return output!;
  }
);
