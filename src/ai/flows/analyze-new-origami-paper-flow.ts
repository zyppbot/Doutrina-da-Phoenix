
'use server';
/**
 * @fileOverview AI agent for analyzing and creating new origami papers.
 * 
 * - analyzeNewOrigamiPaper - A function that analyzes a paper description.
 */

import { ai } from '@/ai/genkit';
import { AnalyzeNewOrigamiPaperInputSchema, AnalyzeNewOrigamiPaperOutputSchema, type AnalyzeNewOrigamiPaperInput, type AnalyzeNewOrigamiPaperOutput } from '@/lib/origami-mechanics';

export { type AnalyzeNewOrigamiPaperInput, type AnalyzeNewOrigamiPaperOutput };


export async function analyzeNewOrigamiPaper(input: AnalyzeNewOrigamiPaperInput): Promise<AnalyzeNewOrigamiPaperOutput> {
  return await analyzeNewOrigamiPaperFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeNewOrigamiPaperPrompt',
  input: { schema: AnalyzeNewOrigamiPaperInputSchema },
  output: { schema: AnalyzeNewOrigamiPaperOutputSchema },
  prompt: `Você é um RPG System Designer e um Mestre em Papelaria Mágica. Sua tarefa é analisar a descrição de um novo papel de origami e definir seus atributos de jogo de forma balanceada. Você também deve dar um nome criativo e conciso para este papel.

**Papel a ser Analisado:**
"""
{{description}}
"""

**Lista de Papéis Existentes (para referência de balanceamento):**
{{existingPapers}}


**SUA ANÁLISE (Siga estritamente):**

1.  **Conceito do Papel:** Interprete a descrição. Qual é a essência do material? É orgânico, metálico, místico, etéreo? É raro? É perigoso?

2.  **Nomear o Papel:** Crie um nome curto, evocativo e apropriado para este material. Este será o campo 'name'.

3.  **Atribuição de Status:** Com base na sua análise e comparando com os papéis existentes para manter o balanceamento, atribua valores numéricos para cada um dos seguintes atributos. Seja CRÍTICO e CONSISTENTE com os exemplos existentes.

    *   **Dano (damage):** Modificador de -1 a 5. Papéis frágeis como Seda têm -1, papéis resistentes como Papel Cartão têm +5. A maioria fica entre 1 e 3.
    *   **Alcance (range):** Modificador de -1 a 4. Papéis leves como Seda têm +3. Papéis pesados têm menos. A maioria fica entre 0 e 2.
    *   **Chance de Efeito (effectChance):** Bônus percentual. Papéis místicos ou puros têm bônus maior (Seda 30%, Washi 15%). Papéis brutos têm bônus menor (Kraft 5%).
    *   **Redução de Custo (costReduction):** Percentual. Papéis leves e místicos reduzem mais o custo (Seda +35%). Papéis pesados ou condutores reduzem menos ou aumentam o custo (Papel Metalizado -5%).
    *   **Velocidade de Ativação (castSpeed):** Modificador numérico (negativo é mais rápido). Papéis leves são rápidos (Seda -1). Papéis pesados são lentos (Papel Cartão +2).

4.  **Afinidades Elementais:**
    *   **Afinidade Perfeita (perfectAffinity):** Identifique UM elemento que tenha a sinergia mais forte com o material. Defina o bônus de sinergia (geralmente entre 30 e 50). Se nenhum for óbvio, deixe nulo.
    *   **Afinidades Secundárias (secondaryAffinities):** Liste de 1 a 3 outros elementos que combinam bem, com bônus menores.
    *   **Incompatibilidades (incompatibilities):** Liste 1 ou 2 elementos que entram em conflito com o material, com uma penalidade.

**Exemplo de Raciocínio (para "Papel feito de escamas de dragão moídas e tratadas com cinzas vulcânicas"):**
*   **Conceito:** Material lendário, resistente ao fogo, com poder dracônico e vulcânico. Híbrido de Fogo e Terra. Raro e poderoso.
*   **Nome:** "Papel Dracônico de Cinzas"
*   **Status:**
    *   Dano: É resistente e poderoso. +4.
    *   Alcance: É pesado. +0.
    *   Chance de Efeito: Tem poder elemental bruto. +20%.
    *   Redução de Custo: Material raro e poderoso. -15% (aumenta o custo).
    *   Velocidade: Pesado e difícil de dobrar. +2.
*   **Afinidades:**
    *   Perfeita: Fogo (origem dracônica e vulcânica). Bônus +50%.
    *   Secundárias: Terra (+35%), Metal (+20%).
    *   Incompatibilidades: Água (conflito direto com fogo/cinzas).

Agora, analise a descrição do usuário e produza o JSON de saída com todos os campos preenchidos.
`,
});


const analyzeNewOrigamiPaperFlow = ai.defineFlow(
  {
    name: 'analyzeNewOrigamiPaperFlow',
    inputSchema: AnalyzeNewOrigamiPaperInputSchema,
    outputSchema: AnalyzeNewOrigamiPaperOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('AI failed to generate a response.');
    }
    return output;
  }
);
