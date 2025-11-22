
'use server';
/**
 * @fileOverview AI agent for analyzing and creating new sculpture materials.
 * 
 * - analyzeNewMaterial - A function that analyzes a material description.
 */

import { ai } from '@/ai/genkit';
import { AnalyzeNewMaterialInputSchema, AnalyzeNewMaterialOutputSchema, type AnalyzeNewMaterialInput, type AnalyzeNewMaterialOutput } from '@/lib/sculpture-mechanics';

export { type AnalyzeNewMaterialInput, type AnalyzeNewMaterialOutput };


export async function analyzeNewMaterial(input: AnalyzeNewMaterialInput): Promise<AnalyzeNewMaterialOutput> {
  return await analyzeNewMaterialFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeNewMaterialPrompt',
  input: { schema: AnalyzeNewMaterialInputSchema },
  output: { schema: AnalyzeNewMaterialOutputSchema },
  prompt: `Você é um RPG System Designer e um Geólogo Mágico especialista. Sua tarefa é analisar a descrição de um novo material de escultura e definir seus atributos de jogo de forma balanceada. Você também deve dar um nome criativo e conciso para este material.

**Material a ser Analisado:**
"""
{{description}}
"""

**Lista de Materiais Existentes (para referência de balanceamento):**
{{existingMaterials}}


**SUA ANÁLISE (Siga estritamente):**

1.  **Conceito do Material:** Interprete a descrição. Qual é a essência do material? É orgânico, metálico, místico, etéreo? É raro? É perigoso?

2.  **Nomear o Material:** Crie um nome curto, evocativo e apropriado para este material. Este será o campo 'name'.

3.  **Atribuição de Status:** Com base na sua análise e comparando com os materiais existentes para manter o balanceamento, atribua valores numéricos para cada um dos seguintes atributos. Seja CRÍTICO e CONSISTENTE com os exemplos existentes.

    *   **Qualidade (quality):** De 1 a 30. Compare com os benchmarks: Argila (5), Pedra (10), Bronze (15), Mármore (20), Ouro (25), Mithril (30).
    *   **Durabilidade (durability):** Em HP. Compare com: Argila (10), Madeira (25), Pedra (50), Bronze (70), Mármore (80), Mithril (100).
    *   **Dano (damage):** Modificador de -1 a 5. Materiais frágeis ou puros têm dano baixo (Âmbar 0, Ouro 1). Materiais afiados ou densos têm dano alto (Obsidiana 4, Mithril 5).
    *   **Alcance (range):** Modificador de -1 a 6. Materiais condutores ou místicos têm alcance maior (Cristal 3, Platina 3). Materiais densos têm alcance menor (Pedra 0).
    *   **Chance de Efeito (effectChance):** Bônus percentual. Materiais mágicos ou puros têm bônus maior (Prata 40%, Cristal 35%). Materiais brutos têm bônus menor (Argila 5%).
    *   **Redução de Custo (costReduction):** Percentual. Condutores mágicos reduzem o custo (Ouro +30%). Materiais difíceis de energizar aumentam o custo (Obsidiana -10%).
    *   **Velocidade de Ativação (castSpeed):** Modificador numérico (negativo é mais rápido). Metais preciosos são rápidos (Platina -3). Pedras densas são lentas (Pedra +1).
    *   **Modificador de Tempo de Criação (timeModifier):** Multiplicador. Materiais fáceis são rápidos (Argila 0.8). Materiais difíceis são lentos (Mármore 2.5, Mithril 5.0).

4.  **Afinidades Elementais:**
    *   **Afinidade Perfeita (perfectAffinity):** Identifique UM elemento que tenha a sinergia mais forte com o material. Defina o bônus de sinergia (geralmente entre 30 e 60). Se nenhum for óbvio, deixe em branco.
    *   **Afinidades Secundárias (secondaryAffinities):** Liste de 1 a 3 outros elementos que combinam bem, com bônus menores.
    *   **Incompatibilidades (incompatibilities):** Liste 1 ou 2 elementos que entram em conflito com o material, com uma penalidade.

**Exemplo de Raciocínio (para "Madeira petrificada por um raio"):**
*   **Conceito:** Madeira que virou pedra, infundida com energia elétrica. Híbrido de Madeira, Terra e Elétrico. Raro.
*   **Nome:** "Madeira Fulgurante"
*   **Status:**
    *   Qualidade: Melhor que madeira e pedra comum. Talvez 14.
    *   Durabilidade: É pedra. Mais dura que madeira. Talvez 65 HP.
    *   Dano: É duro como pedra. +2.
    *   Alcance: Era madeira, agora pedra. +0.
    *   Chance de Efeito: Infusão elétrica aumenta. +20%.
    *   Custo de Ativação: Material híbrido, talvez um pouco instável. +5%.
    *   Velocidade: Material denso. +1.
    *   Tempo de Criação: Já está "esculpido" pela natureza, mas é duro de refinar. 1.7.
*   **Afinidades:**
    *   Perfeita: Elétrico (infusão do raio) ou Terra (virou pedra). Vamos com Elétrico (+40%).
    *   Secundárias: Terra (+35%), Madeira (+20%).
    *   Incompatibilidades: Água (madeira apodrece, pedra pode erodir, conflito com elétrico).

Agora, analise a descrição do usuário e produza o JSON de saída com todos os campos preenchidos.
`,
});


const analyzeNewMaterialFlow = ai.defineFlow(
  {
    name: 'analyzeNewMaterialFlow',
    inputSchema: AnalyzeNewMaterialInputSchema,
    outputSchema: AnalyzeNewMaterialOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('AI failed to generate a response.');
    }
    return output;
  }
);
