
'use server';
/**
 * @fileOverview AI agent for analyzing and creating new crafting techniques.
 * 
 * - analyzeNewCraftingTechnique - A function that analyzes a technique description.
 */

import { ai } from '@/ai/genkit';
import { AnalyzeNewCraftingTechniqueInputSchema, AnalyzeNewCraftingTechniqueOutputSchema, type AnalyzeNewCraftingTechniqueInput, type AnalyzeNewCraftingTechniqueOutput } from '@/lib/crafting-mechanics';

export { type AnalyzeNewCraftingTechniqueInput, type AnalyzeNewCraftingTechniqueOutput };


export async function analyzeNewCraftingTechnique(input: AnalyzeNewCraftingTechniqueInput): Promise<AnalyzeNewCraftingTechniqueOutput> {
  return await analyzeNewCraftingTechniqueFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeNewCraftingTechniquePrompt',
  input: { schema: AnalyzeNewCraftingTechniqueInputSchema },
  output: { schema: AnalyzeNewCraftingTechniqueOutputSchema },
  prompt: `Você é um RPG System Designer e um Mestre Artesão especialista. Sua tarefa é analisar a descrição de uma nova técnica de artesanato e definir seus atributos de jogo de forma balanceada. Você também deve dar um nome criativo e conciso para esta técnica.

**Técnica a ser Analisada:**
- Nome: {{name}}
- Descrição: """{{description}}"""

**Lista de Técnicas Existentes (para referência de balanceamento):**
{{existingTechniques}}


**SUA ANÁLISE (Siga estritamente):**

1.  **Conceito da Técnica:** Interprete a descrição. Qual é a filosofia ou função principal da técnica? É sobre precisão (Costura), estrutura (Tecelagem), decoração (Bordado), ou durabilidade (Trabalho em Couro)?

2.  **Atribuição de Status:** Com base na sua análise e comparando com as técnicas existentes para manter o balanceamento, atribua valores numéricos para cada um dos seguintes atributos. Seja CRÍTICO e CONSISTENTE com os exemplos existentes.

    *   **dano (damage):** Modificador de -1 a 3. Técnicas delicadas (Renda) têm dano negativo, técnicas robustas (Couro, Bordado) têm dano positivo.
    *   **durabilidade (durability):** Modificador de 0 a 5. Técnicas frágeis (Renda) têm 0, técnicas que criam estrutura (Feltro, Couro) têm valores altos.
    *   **alcance (range):** Modificador de 0 a 3. Técnicas que criam peças leves ou vazadas (Renda) têm alcance maior.
    *   **chanceEfeito (effectChance):** Bônus percentual de 10 a 40. Técnicas focadas em decoração e simbolismo (Bordado, Renda) têm bônus alto. Técnicas estruturais (Tecelagem, Couro) têm bônus baixo.
    *   **custo (cost):** Percentual de REDUÇÃO de custo, de 0 a 30. Técnicas delicadas e eficientes (Renda, Crochê) reduzem mais o custo. Técnicas brutas (Couro) reduzem menos.
    *   **velocidade (speed):** Modificador numérico (negativo é mais lento). Técnicas que produzem peças densas ou complexas (Feltro) são lentas. Técnicas que produzem peças leves (Renda) são rápidas.

4. **Retorno:** Preencha o JSON de saída com todos os campos calculados.

**Exemplo de Raciocínio (para "Uma técnica de atar nós para criar armaduras flexíveis"):**
*   **Conceito:** Técnica baseada em nós, como Macramê, focada em defesa e flexibilidade.
*   **Nome:** "Nós de Macramê Defensivo"
*   **Status:**
    *   dano: 0 (não é ofensivo).
    *   durabilidade: 3 (nós são resistentes, mas não como couro).
    *   alcance: 1 (peças são flexíveis).
    *   chanceEfeito: 20 (padrões de nós podem ter simbolismo).
    *   custo: 15 (trabalho manual, mas eficiente).
    *   velocidade: 0 (balanceado).

Agora, analise a descrição do usuário e produza o JSON de saída com todos os campos preenchidos.
`,
});


const analyzeNewCraftingTechniqueFlow = ai.defineFlow(
  {
    name: 'analyzeNewCraftingTechniqueFlow',
    inputSchema: AnalyzeNewCraftingTechniqueInputSchema,
    outputSchema: AnalyzeNewCraftingTechniqueOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('AI failed to generate a response.');
    }
    return output;
  }
);
