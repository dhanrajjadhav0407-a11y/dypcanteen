'use server';
/**
 * @fileOverview An AI agent for generating engaging and mouth-watering descriptions for menu items.
 *
 * - generateMenuItemDescription - A function that handles the menu item description generation process.
 * - AdminMenuItemDescriptionGeneratorInput - The input type for the generateMenuItemDescription function.
 * - AdminMenuItemDescriptionGeneratorOutput - The return type for the generateMenuItemDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdminMenuItemDescriptionGeneratorInputSchema = z.object({
  itemName: z.string().describe('The name of the menu item.'),
  keyIngredients: z
    .array(z.string())
    .optional()
    .describe('Optional list of key ingredients.'),
});
export type AdminMenuItemDescriptionGeneratorInput = z.infer<
  typeof AdminMenuItemDescriptionGeneratorInputSchema
>;

const AdminMenuItemDescriptionGeneratorOutputSchema = z.object({
  description: z
    .string()
    .describe('An engaging and mouth-watering description for the menu item.'),
});
export type AdminMenuItemDescriptionGeneratorOutput = z.infer<
  typeof AdminMenuItemDescriptionGeneratorOutputSchema
>;

export async function generateMenuItemDescription(
  input: AdminMenuItemDescriptionGeneratorInput
): Promise<AdminMenuItemDescriptionGeneratorOutput> {
  return adminMenuItemDescriptionGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adminMenuItemDescriptionGeneratorPrompt',
  input: {schema: AdminMenuItemDescriptionGeneratorInputSchema},
  output: {schema: AdminMenuItemDescriptionGeneratorOutputSchema},
  prompt: `You are a professional food marketer and copywriter. Your goal is to create short, engaging, and mouth-watering descriptions for a canteen menu.
Focus on enticing customers and highlighting the delicious aspects of the dish.

Generate a description for the following menu item:
Name: {{{itemName}}}
{{#if keyIngredients}}
Key Ingredients: {{{keyIngredients}}}
{{/if}}

The description should be 1-2 sentences long.`,
});

const adminMenuItemDescriptionGeneratorFlow = ai.defineFlow(
  {
    name: 'adminMenuItemDescriptionGeneratorFlow',
    inputSchema: AdminMenuItemDescriptionGeneratorInputSchema,
    outputSchema: AdminMenuItemDescriptionGeneratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
