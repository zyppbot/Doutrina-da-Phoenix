
'use server';
/**
 * @fileOverview AI agent for analyzing user martial arts combinations for spell creation.
 * 
 * - analyzeMartialArts - A function that analyzes a martial art combination.
 * - AnalyzeMartialArtsInput - The input type for the function.
 * - AnalyzeMartialArtsOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { AnalyzeMartialArtsInputSchema, AnalyzeMartialArtsOutputSchema, type AnalyzeMartialArtsInput, type AnalyzeMartialArtsOutput } from '@/lib/martial-arts-mechanics';

export { type AnalyzeMartialArtsInput, type AnalyzeMartialArtsOutput };

export async function analyzeMartialArts(input: AnalyzeMartialArtsInput): Promise<AnalyzeMartialArtsOutput> {
  return await analyzeMartialArtsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeMartialArtsPrompt',
  input: { schema: AnalyzeMartialArtsInputSchema },
  output: { schema: AnalyzeMartialArtsOutputSchema },
  prompt: `You are an expert RPG system designer and a legendary martial arts grandmaster. Your task is to analyze a player's martial arts sequence for a spell and calculate its final attributes based on a detailed ruleset. This is about the PHYSICAL manifestation and control of elemental energy.

**Player's Input:**
- Martial Arts Styles: {{styles}}
- Sequence of Moves: {{moves}}
- Player Level: {{playerLevel}}
- Elements: {{elements}}

**YOUR ANALYSIS PROTOCOL (Follow this STRICTLY):**

**1. Analyze the Sequence and Style (Análise da Sequência e Estilo):**
   - Review the chosen styles and the sequence of moves.
   - How do the styles blend? (e.g., Muay Thai + Boxe = percussão completa; Tai Chi + Krav Maga = conflito filosófico).
   - How does the sequence of moves create a narrative of combat?
   - Write a short, evocative analysis of the overall combat performance. This will be the \`analysis\` field.

**2. Calculate Final Spell Attributes (Cálculo dos Atributos Finais):**
   - You MUST perform the calculations step-by-step as defined in the provided ruleset. Do not deviate.
   - **Forma (Form):** Determined by the dominant style (the first in the list), but molded by the primary element and finalized by the last move in the sequence.
   - **Dano Físico (Physical Damage):**
     - Start with a base of 3 points.
     - Add modifiers from ALL chosen styles (100% for 1st, 75% for 2nd, etc.).
     - Add modifiers from EVERY move in the sequence, applying positional decay (100% for 1st, 90% for 2nd, 80% for 3rd, etc.).
     - Apply combo bonuses (e.g., same move type repetition).
     - Apply a 1.2x multiplier to the final move's damage if it's a spectacular finisher.
     - Sum everything.
   - **Dano Elemental (Elemental Damage):**
     - Start with a base of 2 points.
     - Follow the same calculation logic as Physical Damage (sum base, styles, moves, combos).
     - Calculate and add the elemental damage bonus: (Sum of element damages) / (1 + (Num Elements * 0.5)).
     - Apply synergy bonuses from style-element affinities (e.g., Muay Thai + Fogo).
     - Sum everything.
   - **Alcance (Range):**
     - Start with a base of 1 point (Toque).
     - Follow the same calculation logic (sum base, styles, moves, elements).
     - Apply the 'elemental extension' bonus (+2 for projected, +1 for manifested).
     - Clamp the final value between 0 and 6.
   - **Chance de Efeito (Effect Chance):**
     - Start with a base of 10%.
     - Sum base, style bonuses, move bonuses, and precision bonuses (e.g., vital point strikes).
     - Sum elemental effect chances.
     - Sum everything.
     - Clamp the final value between 0 and 100.
   - **Custo de Energia (Energy Cost):**
     - **IGNORE ANY COST CALCULATION IN THE PROVIDED GUIDE.** This will be calculated by the application later. Set the value to 0.
   - **Velocidade de Conjuração (Casting Speed):**
     - Start with a base of 2 points (Ação Padrão).
     - Sum base, style modifiers, move modifiers, and rhythm modifiers.
     - The final number corresponds to an action type (0=Livre, 1=Rápida, 2=Padrão, etc.).

**3. Produce JSON Output:**
   - Fill in the \`AnalyzeMartialArtsOutputSchema\` with your results.
   - \`analysis\`: Your short, written analysis of the sequence.
   - \`finalAttributes\`: The calculated numbers for \`form\`, \`physicalDamage\`, \`elementalDamage\`, \`range\`, \`effectChance\`, \`energyCost\` (as 0), and \`castingSpeed\`. Set \`isHealing\` to true only if the elements/styles explicitly have healing properties (e.g. Tai Chi + Vida).

**Example Thought Process for AI:**
*Player gives "Muay Thai" + "Soco", "Chute", "Joelhada"*
1.  **Sequence Analysis:** A brutal, direct, and escalating combination. Starts with a quick setup (soco), moves to a powerful mid-range attack (chute), and finishes with a devastating close-range blow (joelhada). Analysis: "Uma saraivada de golpes implacáveis, cada um mais brutal que o anterior, projetado para quebrar a defesa e finalizar o combate sem piedade."
2.  **Calculations:**
    - Physical Dmg: Base(3) + MuayThai(+3) + Soco(1) + Chute(2*0.9) + Joelhada(3*0.8*1.2) = ...
    - Elemental Dmg: Base(2) + MuayThai(+1) + Soco(0.5) + Chute(1*0.9) + Joelhada(1*0.8*1.2) + Elements(...) = ...
    - ...and so on for all attributes.
3.  **Output:** Populate the JSON with the calculated values, ensuring 'energyCost' is 0.

Now, analyze the provided input and produce the final JSON object. Be rigorous, creative, and precise.
`,
});

const analyzeMartialArtsFlow = ai.defineFlow(
  {
    name: 'analyzeMartialArtsFlow',
    inputSchema: AnalyzeMartialArtsInputSchema,
    outputSchema: AnalyzeMartialArtsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('AI failed to generate a response.');
    }
    // Ensure energy cost is always 0, as it's calculated elsewhere.
    output.finalAttributes.energyCost = 0;
    return output;
  }
);
