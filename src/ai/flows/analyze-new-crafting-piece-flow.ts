
'use server';
/**
 * @fileOverview AI agent for analyzing and creating new crafting pieces.
 * 
 * - analyzeNewCraftingPiece - A function that analyzes a piece description.
 */

import { ai } from '@/ai/genkit';
import { AnalyzeNewCraftingPieceInputSchema, AnalyzeNewCraftingPieceOutputSchema, type AnalyzeNewCraftingPieceInput, type AnalyzeNewCraftingPieceOutput } from '@/lib/crafting-mechanics';

export { type AnalyzeNewCraftingPieceInput, type AnalyzeNewCraftingPieceOutput };


export async function analyzeNewCraftingPiece(input: AnalyzeNewCraftingPieceInput): Promise<AnalyzeNewCraftingPieceOutput> {
  return await analyzeNewCraftingPieceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeNewCraftingPiecePrompt',
  input: { schema: AnalyzeNewCraftingPieceInputSchema },
  output: { schema: AnalyzeNewCraftingPieceOutputSchema },
  prompt: `Você é um RPG System Designer e um Mestre Artesão especialista em itens mágicos. Sua tarefa é analisar a descrição de um novo tipo de peça de artesanato e definir seus atributos de jogo de forma balanceada.

**Peça a ser Analisada:**
- Nome: {{name}}
- Descrição: """{{description}}"""

**Lista de Peças Existentes (para referência de balanceamento):**
{{existingPieces}}


**SUA ANÁLISE (Siga estritamente):**

1.  **Conceito da Peça:** Interprete a descrição. Qual é a função principal da peça? É ofensiva, defensiva, utilitária? É um acessório, uma vestimenta, uma arma?

2.  **Atribuição de Status:** Com base na sua análise e comparando com as peças existentes para manter o balanceamento, atribua valores numéricos para cada um dos seguintes atributos. Seja CRÍTICO e CONSISTENTE com os exemplos existentes.

    *   **forma (form):** Uma breve descrição da manifestação mágica da peça. Ex: "Área protetora ao redor do usuário", "Extensões dos braços/mãos", "Ligação mística com alvo".
    *   **dano (damage):** Modificador de -1 a 9. Peças utilitárias têm dano baixo (0-1). Peças ofensivas ou armas têm dano alto (4-9).
    *   **durabilidade (durability):** Modificador de 0 a 7. Peças delicadas têm 0. Armaduras e escudos têm valores altos (6-7).
    *   **alcance (range):** Modificador de 0 a 6. A maioria das peças tem alcance baixo (0-1). Peças de arremesso ou bandeiras têm alcance alto (3-6).
    *   **chanceEfeito (effectChance):** Bônus percentual de 5 a 50. Peças que focam em aplicar efeitos têm valores altos.
    *   **velocidade (speed):** Modificador numérico (negativo é mais lento). Peças rápidas de ativar (luvas) têm valores positivos. Peças complexas (armaduras) têm valores negativos.

4. **Retorno:** Preencha o JSON de saída com todos os campos calculados.

**Exemplo de Raciocínio (para "Um brinco que sussurra segredos"):**
*   **Conceito:** Peça utilitária de espionagem/informação. Acessório.
*   **Status:**
    *   forma: "Sussurros audíveis apenas pelo usuário"
    *   dano: 0 (não é ofensivo).
    *   durabilidade: 0 (frágil como uma joia).
    *   alcance: 1 (efeito sutil).
    *   chanceEfeito: 40 (função principal é o efeito).
    *   velocidade: 2 (fácil de ativar/sempre ativo).

Agora, analise a descrição do usuário e produza o JSON de saída com todos os campos preenchidos.
`,
});


const analyzeNewCraftingPieceFlow = ai.defineFlow(
  {
    name: 'analyzeNewCraftingPieceFlow',
    inputSchema: AnalyzeNewCraftingPieceInputSchema,
    outputSchema: AnalyzeNewCraftingPieceOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('AI failed to generate a response.');
    }
    return output;
  }
);
