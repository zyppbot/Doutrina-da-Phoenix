
'use server';
/**
 * @fileOverview AI agent for analyzing and creating new crafting materials.
 * 
 * - analyzeNewCraftingMaterial - A function that analyzes a material description.
 */

import { ai } from '@/ai/genkit';
import { AnalyzeNewCraftingMaterialInputSchema, AnalyzeNewCraftingMaterialOutputSchema, type AnalyzeNewCraftingMaterialInput, type AnalyzeNewCraftingMaterialOutput } from '@/lib/crafting-mechanics';

export { type AnalyzeNewCraftingMaterialInput, type AnalyzeNewCraftingMaterialOutput };


export async function analyzeNewCraftingMaterial(input: AnalyzeNewCraftingMaterialInput): Promise<AnalyzeNewCraftingMaterialOutput> {
  return await analyzeNewCraftingMaterialFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeNewCraftingMaterialPrompt',
  input: { schema: AnalyzeNewCraftingMaterialInputSchema },
  output: { schema: AnalyzeNewCraftingMaterialOutputSchema },
  prompt: `Você é um RPG System Designer e um Mestre em Têxteis Mágicos. Sua tarefa é analisar a descrição de um novo material de artesanato e definir seus atributos de jogo de forma balanceada. Você também deve dar um nome criativo para este material.

**Material a ser Analisado:**
- Nome: {{name}}
- Descrição: """{{description}}"""

**Lista de Materiais Existentes (para referência de balanceamento):**
{{existingMaterials}}


**SUA ANÁLISE (Siga estritamente):**

1.  **Conceito do Material:** Interprete a descrição. Qual é a essência do material? É uma fibra vegetal, animal, sintética ou mágica? Qual sua principal característica (resistência, leveza, condução mágica)?

2.  **Atribuição de Status:** Com base na sua análise e comparando com os materiais existentes para manter o balanceamento, atribua valores numéricos para cada um dos seguintes atributos. Seja CRÍTICO e CONSISTENTE com os exemplos.

    *   **durabilidade (durability):** Modificador de 0 a 8. Algodão é 1, Seda é 0, Couro é 5, Escamas de Dragão é 8.
    *   **dano (damage):** Modificador de 0 a 5. A maioria dos tecidos tem 0, materiais duros como Couro tem +1, Escamas tem +5.
    *   **alcance (range):** Modificador de 0 a 3. Materiais leves como Seda (+1) ou Algodão das Nuvens (+3) aumentam o alcance.
    *   **chanceEfeito (effectChance):** Bônus percentual de -10 a 50. Materiais mundanos como Poliéster podem ser negativos, enquanto materiais mágicos como Pelo de Unicórnio (+50%) são muito altos.

4. **Retorno:** Preencha o JSON de saída com todos os campos calculados.

**Exemplo de Raciocínio (para "Fibra de casca de árvore ancestral que brilha com a luz da lua"):**
*   **Conceito:** Fibra vegetal mágica, resistente como madeira, com propriedades de luz.
*   **Nome:** "Fibra de Casca Lunar"
*   **Status:**
    *   durabilidade: 4 (É como madeira, mais que Linho, menos que Couro).
    *   dano: 1 (É rígido).
    *   alcance: 1 (É uma fibra leve).
    *   chanceEfeito: 25 (Tem propriedades mágicas (luz da lua), similar à Seda).

Agora, analise a descrição do usuário e produza o JSON de saída com todos os campos preenchidos.
`,
});


const analyzeNewCraftingMaterialFlow = ai.defineFlow(
  {
    name: 'analyzeNewCraftingMaterialFlow',
    inputSchema: AnalyzeNewCraftingMaterialInputSchema,
    outputSchema: AnalyzeNewCraftingMaterialOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('AI failed to generate a response.');
    }
    return output;
  }
);
