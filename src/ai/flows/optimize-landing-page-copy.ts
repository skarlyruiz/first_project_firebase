'use server';

/**
 * @fileOverview Optimizes landing page copy using AI to improve conversion rates.
 *
 * - optimizeLandingPageCopy - A function that optimizes the landing page copy.
 * - OptimizeLandingPageCopyInput - The input type for the optimizeLandingPageCopy function.
 * - OptimizeLandingPageCopyOutput - The return type for the optimizeLandingPageCopy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeLandingPageCopyInputSchema = z.object({
  headline: z
    .string()
    .describe('The current headline of the landing page.'),
  subheadline: z
    .string()
    .describe('The current subheadline of the landing page.'),
  callToAction: z
    .string()
    .describe('The current call to action text on the landing page.'),
  engagementData: z
    .string()
    .describe(
      'A summary of engagement data, including A/B testing results and conversion rates.'
    ),
});
export type OptimizeLandingPageCopyInput = z.infer<
  typeof OptimizeLandingPageCopyInputSchema
>;

const OptimizeLandingPageCopyOutputSchema = z.object({
  optimizedHeadline: z
    .string()
    .describe('The optimized headline for the landing page.'),
  optimizedSubheadline: z
    .string()
    .describe('The optimized subheadline for the landing page.'),
  optimizedCallToAction: z
    .string()
    .describe('The optimized call to action text for the landing page.'),
});
export type OptimizeLandingPageCopyOutput = z.infer<
  typeof OptimizeLandingPageCopyOutputSchema
>;

export async function optimizeLandingPageCopy(
  input: OptimizeLandingPageCopyInput
): Promise<OptimizeLandingPageCopyOutput> {
  return optimizeLandingPageCopyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeLandingPageCopyPrompt',
  input: {schema: OptimizeLandingPageCopyInputSchema},
  output: {schema: OptimizeLandingPageCopyOutputSchema},
  prompt: `You are an expert marketer specializing in optimizing landing page copy for enterprise businesses.

  Based on the following engagement data, suggest improvements to the headline, subheadline, and call to action to improve conversion rates.

  Engagement Data: {{{engagementData}}}

  Current Headline: {{{headline}}}
  Current Subheadline: {{{subheadline}}}
  Current Call to Action: {{{callToAction}}}

  Provide optimized versions of the headline, subheadline, and call to action that are more compelling and likely to increase conversions.
  The headline should capture attention and convey the value proposition clearly.
  The subheadline should expand on the headline and provide more detail about the benefits.
  The call to action should be clear, concise, and encourage users to take the desired action.
  `,
});

const optimizeLandingPageCopyFlow = ai.defineFlow(
  {
    name: 'optimizeLandingPageCopyFlow',
    inputSchema: OptimizeLandingPageCopyInputSchema,
    outputSchema: OptimizeLandingPageCopyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
