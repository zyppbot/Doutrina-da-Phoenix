'use server';
/**
 * @fileOverview AI agent for analyzing user dance choreographies for spell creation.
 * 
 * - analyzeDance - A function that analyzes a dance.
 * - AnalyzeDanceInput - The input type for the function.
 * - AnalyzeDanceOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { AnalyzeDanceInputSchema, AnalyzeDanceOutputSchema, type AnalyzeDanceInput, type AnalyzeDanceOutput } from '@/lib/dance-mechanics';

export { type AnalyzeDanceInput, type AnalyzeDanceOutput };

export async function analyzeDance(input: AnalyzeDanceInput): Promise<AnalyzeDanceOutput> {
  return await analyzeDanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeDancePrompt',
  input: { schema: AnalyzeDanceInputSchema },
  output: { schema: AnalyzeDanceOutputSchema },
  prompt: `You are an expert RPG system designer, a master choreographer, and a dance critic. Your task is to analyze a player's dance choreography for a spell and calculate its final attributes based on a detailed ruleset.

**Player's Input:**
- Dance Styles: {{styles}}
- Sequence of Steps: {{steps}}
- Spatial Pattern: {{pattern}}
- Player Level: {{playerLevel}}
- Elements: {{elements}}

**YOUR ANALYSIS PROTOCOL (Follow this STRICTLY):**

**1. Analyze the Choreography (Análise Coreográfica):**
   - Review the chosen dance styles, the sequence of steps, and the spatial pattern.
   - Synthesize these elements into a cohesive concept. How do the styles blend? How does the sequence of steps create a narrative? How does the spatial pattern define the spell's area and form?
   - Write a short, evocative analysis of the overall dance performance. This will be the \`danceAnalysis\` field.

**2. Calculate Final Spell Attributes (Cálculo dos Atributos Finais):**
   - You MUST perform the calculations step-by-step as defined in the provided ruleset. Do not deviate.
   - **Forma (Form):** Determined by the dominant dance style (the first in the list), but heavily modified by the spatial pattern traced.
   - **Dano (Damage):**
     - Start with a base of 3 points.
     - Add modifiers from ALL chosen styles (100% for 1st, 75% for 2nd, etc.).
     - Add modifiers from EVERY step in the sequence, applying positional decay (100% for 1st, 95% for 2nd-3rd, etc.).
     - Apply the damage modifier from the spatial pattern (as a percentage).
     - Calculate and add the elemental damage bonus: (Sum of element damages) / (1 + (Num Elements * 0.5)).
     - Apply synergy bonuses from style-element affinities.
     - Sum everything.
     - Check for automatic conversion to healing based on styles (e.g., Hula, Dança do Ventre). Set \`isHealing\` boolean accordingly.
   - **Alcance (Range):**
     - Start with a base of 2 points.
     - Follow the same calculation logic as Dano (sum base, styles, steps, pattern, elements).
     - Clamp the final value between 0 and 6.
   - **Chance de Efeito (Effect Chance):**
     - Start with a base of 15%.
     - Sum base, style bonuses, step bonuses, and pattern bonuses.
     - Add a "beauty/hipnotic" bonus if the dance style is appropriate.
     - Add elemental effect chances.
     - Sum everything.
     - Clamp the final value between 0 and 100.
   - **Custo de Energia (Energy Cost):**
     - Base reduction is 20%.
     - Sum base reduction with style and sequence modifiers.
     - Custo Base: 2 points + 0.2 per step after the 4th + 0.5 per style after the 1st.
     - Final Cost: BaseCost * (1 - FinalReductionPercentage).
   - **Velocidade de Conjuração (Casting Speed):**
     - Start with a base of 3 points.
     - Sum base, style modifiers, step modifiers, and rhythm/complexity modifiers.

**3. Produce JSON Output:**
   - Fill in the \`AnalyzeDanceOutputSchema\` with your results.
   - \`danceAnalysis\`: Your short, written analysis of the choreography.
   - \`finalAttributes\`: The calculated numbers for \`form\`, \`damage\`, \`range\`, \`effectChance\`, \`energyCost\`, \`castingSpeed\`, and the \`isHealing\` boolean.

**Example Thought Process for AI:**
*Player gives "Flamenco" + "Linha Reta" + 5 "Taconeo" steps.*
1.  **Choreography:** A fiery, passionate, and direct expression. The flamenco style provides the explosive rhythm, and the straight-line pattern gives it direction and piercing power. The repeated stomps build up percussive energy. Analysis: "A furious and direct path of fiery passion, each step a declaration of intent."
2.  **Calculations:**
    - Damage: Base(3) + Flamenco(+3) + 5xTaconeo(1.5 * decay) + LinhaReta(+20%) + Elements(...) = ...
    - Range: Base(2) + Flamenco(+1) + 5xTaconeo(0 * decay) + LinhaReta(+3) + Elements(...) = ...
    - ...and so on for all attributes.
3.  **Output:** Populate the JSON with the calculated values.

Now, analyze the provided input and produce the final JSON object. Be rigorous, creative, and precise.
`,
});

const analyzeDanceFlow = ai.defineFlow(
  {
    name: 'analyzeDanceFlow',
    inputSchema: AnalyzeDanceInputSchema,
    outputSchema: AnalyzeDanceOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('AI failed to generate a response.');
    }
    return output;
  }
);
