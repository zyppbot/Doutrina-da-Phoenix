'use server';
/**
 * @fileOverview AI agent for analyzing user drawings for spell creation.
 * 
 * - analyzeDrawing - A function that analyzes a drawing.
 * - AnalyzeDrawingInput - The input type for the function.
 * - AnalyzeDrawingOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { AnalyzeDrawingInputSchema, AnalyzeDrawingOutputSchema, type AnalyzeDrawingInput, type AnalyzeDrawingOutput } from '@/lib/drawing-mechanics';

export { type AnalyzeDrawingInput, type AnalyzeDrawingOutput };

export async function analyzeDrawing(input: AnalyzeDrawingInput): Promise<AnalyzeDrawingOutput> {
  return analyzeDrawingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeDrawingPrompt',
  input: { schema: AnalyzeDrawingInputSchema },
  output: { schema: AnalyzeDrawingOutputSchema },
  prompt: `You are an expert in symbolic interpretation and geometric analysis for a magical RPG system. Your task is to analyze a user's drawing for spell creation.

  **Analysis Steps:**

  1.  **Overall Theme Recognition**: First, identify the overall subject of the drawing. What is it? An "Espada"? An "Olho"? A "Caveira"? A "Montanha"? This is the \`theme\`. Be concise and direct.

  2.  **Geometric Decomposition**: Decompose the drawing into its constituent geometric shapes. Identify all instances of the following shapes: Círculo, Quadrado, Triângulo, Retângulo, Pentágono, Pentagrama, Hexágono, Hexagrama, Espiral, Linha Reta, Losango, Elipse, Cruz, Irregular. If a shape doesn't cleanly fit into one of the categories, you MUST classify it as 'Irregular', but only as a last resort.

  3.  **Order of Prominence**: List the identified shapes in order of prominence. Start with the largest or most central shape, and end with the smallest or most ornamental ones. This ordered list is the \`shapes\` array. Prioritize as follows: Estrelas, Polígonos, Formas básicas, Formas alongadas, Linhas/Cruzes, Espirais, Formas irregulares.

  **Input for this request:**
  -   User's Drawing: {{media url=drawingDataUri}}

  **Example Analysis:**
  -   If the user draws an "Osso", your analysis should be:
      -   \`theme\`: "Osso"
      -   \`shapes\`: ["Círculo", "Círculo", "Retângulo", "Círculo", "Círculo"] (because an osso is roughly two circles at each end of a rectangle).

  Now, produce the JSON output with the \`theme\` and the ordered \`shapes\` array.
  `,
});

const analyzeDrawingFlow = ai.defineFlow(
  {
    name: 'analyzeDrawingFlow',
    inputSchema: AnalyzeDrawingInputSchema,
    outputSchema: AnalyzeDrawingOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
