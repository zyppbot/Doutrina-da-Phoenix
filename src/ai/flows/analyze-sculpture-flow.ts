
'use server';
/**
 * @fileOverview AI agent for analyzing user sculptures for spell creation.
 * 
 * - analyzeSculpture - A function that analyzes a sculpture.
 * - AnalyzeSculptureInput - The input type for the function.
 * - AnalyzeSculptureOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { AnalyzeSculptureInputSchema, AnalyzeSculptureOutputSchema, type AnalyzeSculptureInput, type AnalyzeSculptureOutput } from '@/lib/sculpture-mechanics';

export { type AnalyzeSculptureInput, type AnalyzeSculptureOutput };

export async function analyzeSculpture(input: AnalyzeSculptureInput): Promise<AnalyzeSculptureOutput> {
  return await analyzeSculptureFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSculpturePrompt',
  input: { schema: AnalyzeSculptureInputSchema },
  output: { schema: AnalyzeSculptureOutputSchema },
  prompt: `Você é um mestre artesão e crítico de arte mística. Sua tarefa é analisar o DESENHO de uma escultura e determinar seus modificadores de atributos com base na FORMA.

**Input para esta request:**
-   Desenho do Usuário: {{media url=drawingDataUri}}

**SEU PROTOCOLO DE ANÁLISE (Siga ESTRITAMENTE):**

1.  **Análise da Forma (Baseado no Desenho):**
    *   Primeiro, identifique a forma dominante da escultura. É angular e agressiva (como uma lâmina ou pirâmide)? É redonda e defensiva (como uma esfera ou escudo)? É complexa e orgânica (como uma árvore ou animal)?
    *   **Formas Agressivas/Pontiagudas (Triângulos, Lâminas, Espinhos):** Concedem bônus de 'dano' e 'alcance', mas penalidade na 'chance de efeito'. Defina um bônus de +2 de dano, +1 de alcance, -5% de chance de efeito.
    *   **Formas Defensivas/Arredondadas (Círculos, Esferas, Escudos, Coração):** Concedem bônus na 'chance de efeito', mas penalidade no 'dano'. Defina um bônus de -1 de dano e +10% de chance de efeito. O alcance não é afetado.
    *   **Formas Complexas/Orgânicas (Animais, Pessoas, Árvores):** Concedem um bônus balanceado. Defina +0.5 para dano e alcance, e +5% para chance de efeito.
    *   Com base nisso, defina os modificadores base da forma nos campos 'shapeModifiers'. Seja técnico e direto.

2.  **Análise Textual:**
    *   Escreva uma análise curta e objetiva (1-2 frases) explicando COMO a forma do desenho se traduz nos modificadores que você escolheu.
    *   Exemplo: "A forma piramidal do desenho foca a energia, resultando em maior dano e alcance, mas com menor controle, o que diminui a chance de aplicar efeitos secundários."
    *   Exemplo para um Coração: "A forma arredondada e acolhedora do coração prioriza a aplicação de efeitos sobre o dano bruto, ideal para magias de suporte ou controle."

3.  **Produzir JSON Output:**
    *   Preencha o schema 'AnalyzeSculptureOutputSchema' com os valores calculados para 'shapeModifiers' e a sua 'analysisText'.

Agora, analise o input fornecido e produza o objeto JSON. Seja técnico e direto.
`,
});


const analyzeSculptureFlow = ai.defineFlow(
  {
    name: 'analyzeSculptureFlow',
    inputSchema: AnalyzeSculptureInputSchema,
    outputSchema: AnalyzeSculptureOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    
    if (!output) {
      throw new Error('AI failed to generate a response.');
    }

    return output;
  }
);
