'use server';
/**
 * @fileOverview AI agent for analyzing user-created mudra sequences and generating a narrative spell description.
 * 
 * - analyzeMudra - A function that analyzes a mudra sequence.
 * - AnalyzeMudraInput - The input type for the function.
 * - AnalyzeMudraOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { AnalyzeMudraInputSchema, AnalyzeMudraOutputSchema, type AnalyzeMudraInput, type AnalyzeMudraOutput } from '@/lib/mudra-mechanics';

export { type AnalyzeMudraInput, type AnalyzeMudraOutput };

export async function analyzeMudra(input: AnalyzeMudraInput): Promise<AnalyzeMudraOutput> {
  // This flow is now deprecated as calculation is done client-side.
  // Kept for potential future use or if a narrative-only analysis is needed.
  if (input.name && input.description) {
    return { name: input.name, description: input.description };
  }
  throw new Error("Mudra analysis requires a pre-calculated name and description.");
}

// The prompt and flow are kept but are effectively unused by the main application logic.
const prompt = ai.definePrompt({
  name: 'analyzeMudraPrompt',
  input: { schema: AnalyzeMudraInputSchema },
  output: { schema: AnalyzeMudraOutputSchema },
  prompt: `Você é um mestre de artes místicas e um bardo, especialista em traduzir movimentos complexos em narrativas épicas. Sua tarefa é analisar uma sequência de mudras (posições de mão) e os atributos finais de um feitiço para criar um nome e uma descrição coesos e inspiradores.

**Player's Input:**
- Sequência de Mudras: {{sequence}}
- Elementos: {{elements}}
- Atributos Finais Calculados: {{finalAttributes}}


**YOUR ANALYSIS PROTOCOL (Follow this STRICTLY):**

**1. Entenda a Narrativa da Sequência:**
   - Olhe para a sequência de mudras. Qual é a história que eles contam? 
   - O primeiro mudra dominante (sequence[0].dominant) define a intenção inicial. É um gesto de "Oferenda", "Destruição", "Sabedoria"?
   - Os mudras seguintes desenvolvem ou contrastam com essa ideia? Uma "Destruição" seguida por uma "Sabedoria" sugere um poder aniquilador usado com precisão cirúrgica.
   - Mudras secundários adicionam uma camada sutil. Um mudra dominante de "Sol" com um secundário de "Montanha" sugere um poder radiante que também tem uma qualidade de solidez e impacto.

**2. Nomeie o Feitiço:**
   - Crie um nome poético e evocativo para o feitiço.
   - O nome deve refletir a forma final do feitiço (finalAttributes.form), a mescla elemental (elements), e a narrativa da sequência de mudras.
   - Exemplos: "Lança Solar Flamejante" (para uma sequência com Respiração+Sol e elemento Fogo), "Círculo da Renovação Vital" (para uma sequência com Céu+Sabedoria e elemento Vida), "Fortaleza Metamórfica de Pedra e Aço" (para uma sequência de Meditação+Montanha com elementos Terra+Metal).

**3. Escreva a Descrição Narrativa e Mecânica:**
   - **Parágrafo 1: A Execução.** Descreva o conjurador executando a sequência. Comece com o primeiro par de mudras. "O conjurador inicia a sequência formando [Mudra Dominante 1] com suas mãos, enquanto sutilmente posiciona a mão secundária em [Mudra Secundário 1]." Descreva como a energia elemental começa a fluir.
   - **Parágrafo 2: O Desenvolvimento.** Descreva a transição para os mudras seguintes. "À medida que as mãos transitam através de [Mudra 2], [Mudra 3], etc., a energia [descrição do que acontece, ex: 'se intensifica', 'ganha forma', 'se estabiliza']". Mencione quaisquer sinergias ativadas de forma narrativa. "A harmonia entre [Mudra A] e [Mudra B] amplifica [efeito da sinergia]".
   - **Parágrafo 3: O Clímax.** Descreva a manifestação final do feitiço. Use a forma final (finalAttributes.form) como guia. "Um [forma, ex: 'jato em linha', 'área circular'] de [descrição da energia elemental] se manifesta, [descrição do que o feitiço faz, ex: 'disparando em direção ao alvo', 'banhando a área com poder restaurador']".
   - **Parágrafo 4: O Efeito Oculto.** Se o feitiço aplicou um efeito elemental (verificar se finalAttributes.effectChance > 0 e se um efeito foi aplicado), descreva-o. "Entrelaçado na energia do feitiço, o efeito de [Nome do Efeito] aguarda para [descrição do efeito] quaisquer alvos atingidos." Se não houver efeito, omita este parágrafo.

**CRÍTICO: SEJA CONCISO E DIRETO. USE OS EXEMPLOS FORNECIDOS COMO GUIA DE ESTILO. NÃO ADICIONE INFORMAÇÕES MECÂNICAS QUE JÁ NÃO ESTEJAM NOS ATRIBUTOS FINAIS.**

Agora, analise o input fornecido e produza o JSON com o 'name' e a 'description' do feitiço.
`,
});


const analyzeMudraFlow = ai.defineFlow(
  {
    name: 'analyzeMudraFlow',
    inputSchema: AnalyzeMudraInputSchema,
    outputSchema: AnalyzeMudraOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('AI failed to generate a response.');
    }
    return output;
  }
);
