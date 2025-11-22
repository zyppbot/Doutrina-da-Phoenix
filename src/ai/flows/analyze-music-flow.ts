'use server';
/**
 * @fileOverview AI agent for analyzing user music compositions for spell creation.
 * 
 * - analyzeMusic - A function that analyzes a musical concept.
 * - AnalyzeMusicInput - The input type for the function.
 * - AnalyzeMusicOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { AnalyzeMusicInputSchema, AnalyzeMusicOutputSchema, type AnalyzeMusicInput, type AnalyzeMusicOutput } from '@/lib/music-mechanics';
import { elementalMechanics, type ElementalMechanics } from '@/components/icons/element-icons';

export { type AnalyzeMusicInput, type AnalyzeMusicOutput };

export async function analyzeMusic(input: AnalyzeMusicInput): Promise<AnalyzeMusicOutput> {
  return await analyzeMusicFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeMusicPrompt',
  input: { schema: AnalyzeMusicInputSchema },
  output: { schema: AnalyzeMusicOutputSchema },
  prompt: `You are an expert RPG system designer and a sensitive music critic. Your task is to analyze a player's musical concept for a spell and calculate its final attributes based on a detailed ruleset.

**Player's Input:**
- Instruments: {{instruments}}
- Emotion/Atmosphere: """{{emotionText}}"""
- Player Level: {{playerLevel}}
- Elements: {{elements}}

**YOUR ANALYSIS PROTOCOL (Follow this STRICTLY):**

**1. Analyze the Emotion/Atmosphere Text (Análise Emocional):**
   - Read the player's text carefully.
   - Identify the **Dominant Emotion**.
   - Identify any **Secondary Emotions**.
   - Look for **Intensity Keywords** (e.g., "devastador", "suave", "muito", "extremamente").
   - Look for **Movement/Dynamic Keywords** (e.g., "crescente", "rápido", "lento").
   - Identify the **Narrative Context** (e.g., "batalha", "celebração", "natureza").
   - Write a short, sensitive summary of your interpretation. This will be the \`emotionAnalysis\` field.

**2. Calculate Final Spell Attributes (Cálculo dos Atributos Finais):**
   - You MUST perform the calculations step-by-step as defined in the provided ruleset. Do not deviate.
   - **Forma (Form):** Determined primarily by the FIRST instrument in the list. It can be modified by emotion keywords.
   - **Dano/Cura (Damage/Healing):**
     - Start with a base of 4 points.
     - Add modifiers from ALL chosen instruments, applying proportional reduction (100% for 1st, 75% for 2nd, 50% for 3rd, 25% for 4th+).
     - Add modifiers from the DOMINANT emotion (100%) and SECONDARY emotions (50%).
     - Apply the Intensity Multiplier to the emotion modifier.
     - Calculate and add the elemental damage bonus: (Sum of element damages) / (1 + (Num Elements * 0.5)).
     - Sum everything.
     - **CRITICAL:** If no instruments are chosen (Voz/Corpo only), multiply the FINAL total by 0.5.
     - Check for automatic conversion to healing based on instruments (Harpa, Sinos) or emotions (Amor, Serenidade). Set \`isHealing\` boolean accordingly.
   - **Alcance (Range):**
     - Start with a base of 3 points.
     - Follow the same calculation logic as Dano (sum base, instruments, emotion, elements).
     - Apply the vocal/body penalty (×0.5) if applicable.
     - Clamp the final value between 0 and 6.
   - **Chance de Efeito (Effect Chance):**
     - Start with a base of 20%.
     - Sum base, instrument bonuses, emotion bonuses (with intensity), and any context/synergy bonuses.
     - **CRITICAL:** If emotion and elements are synergistic (e.g., Raiva + Fogo), add a synergy bonus.
     - Apply the vocal/body penalty (×0.5) if applicable.
     - Clamp the final value between 0 and 100.
   - **Custo de Energia (Energy Cost):**
     - Base reduction is 25%.
     - Sum base reduction with instrument and emotion modifiers (with intensity).
     - **CRITICAL:** If vocal/body, multiply the FINAL reduction percentage by 0.5.
     - Clamp the final reduction percentage between -100% and +70%.
     - Calculate base energy cost: 2 points + 0.5 for each instrument after the first.
     - Calculate final cost: BaseCost * (1 - FinalReductionPercentage).
   - **Velocidade de Conjuração (Casting Speed):**
     - Start with a base of 3 points.
     - Sum base, instrument modifiers, emotion modifiers, and dynamic movement modifiers.
     - **This attribute is NOT affected by the vocal/body penalty.**
     - The final number corresponds to an action type (0=Livre, 1=Rápida, 2=Padrão, 3=Secundária, 4=Completa, 5+=Turnos).

**3. Produce JSON Output:**
   - Fill in the \`AnalyzeMusicOutputSchema\` with your results.
   - \`instruments\`: The list of instruments.
   - \`dominantEmotion\`: The primary emotion you identified.
   - \`emotionAnalysis\`: Your short, written analysis of the player's text.
   - \`finalAttributes\`: The calculated numbers for \`form\`, \`damage\`, \`range\`, \`effectChance\`, \`energyCost\`, \`castingSpeed\`, and the \`isHealing\` boolean.

**Example Thought Process for AI:**
*Player gives "Violino" and "Tristeza profunda".*
1.  **Emotion:** Dominant is Tristeza. Intensity is "profunda" (strong, ×1.3). Analysis: "The music carries a deep, resonant sadness."
2.  **Calculations:**
    - Damage: Base(4) + Violino(+2) + Tristeza(+1 * 1.3) + Elements(...) = ...
    - Range: Base(3) + Violino(+2) + Tristeza(+1 * 1.3) + Elements(...) = ...
    - ...and so on for all attributes.
3.  **Output:** Populate the JSON with the calculated values.

Now, analyze the provided input and produce the final JSON object. Be rigorous and precise.
`,
});

const analyzeMusicFlow = ai.defineFlow(
  {
    name: 'analyzeMusicFlow',
    inputSchema: AnalyzeMusicInputSchema,
    outputSchema: AnalyzeMusicOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('AI failed to generate a response.');
    }
    return output;
  }
);
