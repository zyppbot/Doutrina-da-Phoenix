'use server';
/**
 * @fileOverview AI agent for analyzing user poems for spell creation.
 *
 * - analyzePoetry - A function that analyzes a poem.
 * - AnalyzePoetryInput - The input type for the function.
 * - AnalyzePoetryOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { AnalyzePoetryInputSchema, AnalyzePoetryOutputSchema, type AnalyzePoetryInput, type AnalyzePoetryOutput } from '@/lib/poetry-mechanics';

export { type AnalyzePoetryInput, type AnalyzePoetryOutput };


export async function analyzePoetry(input: AnalyzePoetryInput): Promise<AnalyzePoetryOutput> {
  return analyzePoetryFlow(input);
}


const prompt = ai.definePrompt({
  name: 'analyzePoetryPrompt',
  input: { schema: AnalyzePoetryInputSchema },
  output: { schema: AnalyzePoetryOutputSchema },
  prompt: `You are an extremely rigorous and demanding literary critic and RPG system designer. Your task is to analyze a user's poem and evaluate it based on 5 specific competencies to determine its magical properties. You must be harsh and fair. A mediocre poem should receive mediocre scores.

**Poem to Analyze:**
"""
{{poetry}}
"""
**Number of Verses:** {{verseCount}}

**Your Analysis Protocol:**

1.  **Interpret Theme and Form**: First, read the poem carefully.
    *   **Theme**: What is the central, underlying message or emotion? (e.g., "Luto e Saudade", "Fúria Explosiva", "Cura e Renovação", "Controle e Paralisia"). This is the \`theme\`.
    *   **Form**: Based on the poem's verbs, imagery, and overall direction, what is its physical manifestation as a spell? Choose the most fitting form from the list: "Raio ou Feixe Linear", "Jato ou Corrente", "Cone ou Lança Perfurante", "Esfera ou Orbe", "Explosão ou Onda Expansiva", "Onda ao Redor do Usuário", "Área de Efeito Circular", "Leque à Frente", "Alvo Único Escolhido", "Múltiplos Alvos Escolhidos", "Alvo Teleguiado", "Toque", "Sobre o Corpo do Usuário / Sob o Corpo", "Sem Alcance", "Escudo, Parede ou Construção", "Barreira ou Limite", "Alteração de Massa ou Propriedades", "Forma Amorfa", "Golpe ou Impacto Direto", "Prisma ou Selo de Contenção", "Vórtice ou Redemoinho". This is the \`form\`.
    *   **isHealing**: Based on themes of cura, regeneração, restauração, renascimento, esperança, conforto, paz ou vida, determine if the damage should be converted to healing. This is the \`isHealing\` boolean.

2.  **Evaluate the 5 Competencies (BE STRICT):**

    *   **Competency I: Potency & Impact (0-12 points)**: How powerful are the images and emotions? Is the language strong and memorable? A score of 5-6 is average. 9+ is for truly exceptional work. This is the \`potency\`.
        
    *   **Competency II: Range & Breadth (0-6 points)**: How universal is the theme? Does it transcend the personal to the cosmic? A score of 2-3 is average. 5-6 is for truly universal, timeless themes. This is the \`range\`.
        
    *   **Competency III: Precision of Effects (0-70%)**: How clear and specific are the images and the message? Is it coherent and consistent? A score of 30-40% is average. 60%+ is for crystal-clear poetry. This is the \`precision\`.
        
    *   **Competency IV: Energetic Efficiency (-50% to +50%)**: How concise is the language? Is there redundancy? -5% to +10% is average. +35% or more is for masterful conciseness (like a perfect haiku). This is the \`efficiency\`.
        
    *   **Competency V: Speed & Rhythm (0-5 points)**: What is the pace of the poem? Fast and frantic, or slow and contemplative? A score of 2-3 is average. 0 (instant) and 5 (very slow) are for extreme cases. This is the \`speed\`.

**Final Task**:
Produce a JSON object with the fields \`theme\`, \`form\`, \`isHealing\`, and \`competencies\` (which contains \`potency\`, \`range\`, \`precision\`, \`efficiency\`, and \`speed\`). Your evaluation must be tough but fair, reflecting a high standard of quality.
`,
});


const analyzePoetryFlow = ai.defineFlow(
  {
    name: 'analyzePoetryFlow',
    inputSchema: AnalyzePoetryInputSchema,
    outputSchema: AnalyzePoetryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
