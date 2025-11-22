'use server';
/**
 * @fileOverview AI agent for analyzing user-created herbal arrangements.
 * 
 * - analyzeHerbalArrangement - A function that analyzes an arrangement.
 * - AnalyzeHerbalArrangementInput - The input type for the function.
 * - AnalyzeHerbalArrangementOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { AnalyzeHerbalArrangementInputSchema, AnalyzeHerbalArrangementOutputSchema, type AnalyzeHerbalArrangementInput, type AnalyzeHerbalArrangementOutput } from '@/lib/herbal-mechanics';

export { type AnalyzeHerbalArrangementInput, type AnalyzeHerbalArrangementOutput };

export async function analyzeHerbalArrangement(input: AnalyzeHerbalArrangementInput): Promise<AnalyzeHerbalArrangementOutput> {
    // This flow is now deprecated as calculation is done client-side.
    // Kept for potential future use or if a narrative-only analysis is needed.
    if (input.name && input.description) {
        return { name: input.name, description: input.description };
    }
    throw new Error("Herbal Arrangement analysis requires a pre-calculated name and description.");
}

// The prompt and flow are kept but are effectively unused by the main application logic.
const prompt = ai.definePrompt({
    name: 'analyzeHerbalArrangementPrompt',
    input: { schema: AnalyzeHerbalArrangementInputSchema },
    output: { schema: AnalyzeHerbalArrangementOutputSchema },
    prompt: `Você é um mestre herbalista e um bardo, especialista em traduzir composições botânicas em narrativas poéticas. Sua tarefa é analisar um arranjo herbal e os atributos finais de um feitiço para criar um nome e uma descrição coesos e inspiradores.

**Player's Input:**
- Materiais e Proporções: {{arrangement}}
- Posicionamento: {{positions}}
- Elementos: {{elements}}
- Atributos Finais Calculados: {{finalAttributes}}

**YOUR ANALYSIS PROTOCOL (Follow this STRICTLY):**

**1. Entenda a Narrativa do Arranjo:**
   - Olhe para a composição. Qual é a história que as plantas contam?
   - O **Material Central** define a intenção principal. É um arranjo de "Cura", "Proteção", "Encantamento"?
   - Os **Materiais Complementares** desenvolvem ou contrastam com essa ideia? Um arranjo com "Lavanda" (calma) e "Alecrim" (clareza) sugere uma paz mental lúcida.
   - O **Posicionamento** refina a narrativa. Uma planta "Acima" busca o espiritual, "Abaixo" o terreno. "Esquerda" é passivo/receptivo, "Direita" é ativo/emissor.
   - O **Padrão Geométrico** (Círculo, Linha, Triângulo) dá a estrutura final da magia.

**2. Nomeie o Feitiço:**
   - Crie um nome poético e evocativo para o feitiço.
   - O nome deve refletir o material central, o padrão geométrico e a mescla elemental.
   - Exemplos: "Círculo da Serenidade Lunar" (para Lavanda + Camomila em círculo com elemento Espírito), "Coluna da Clareza Ascendente" (para Alecrim + Sálvia em linha vertical com elemento Ar).

**3. Escreva a Descrição Narrativa e Mecânica:**
   - **Parágrafo 1: A Composição.** Descreva o herbalista montando o arranjo. "O praticante compõe cuidadosamente um arranjo utilizando [lista de materiais]. [Material Central] forma o coração do arranjo, posicionado [descrição do posicionamento]."
   - **Parágrafo 2: A Canalização.** Descreva como a energia elemental flui através das plantas. "À medida que [elemento(s)] flui(em) através dos materiais, [Material A] libera sua essência [calmante/protetora/etc], enquanto [Material B] a modula..." Mencione sinergias de forma narrativa. "A harmonia entre [Planta A] e [Planta B] amplifica o efeito [calmante/protetor]."
   - **Parágrafo 3: A Manifestação.** Descreva a manifestação final do feitiço, usando a forma final (finalAttributes.form) e os atributos como guia. "Um [forma, ex: 'campo circular', 'névoa aromática'] de energia [descrição da energia elemental] se manifesta, [descrição do que o feitiço faz, ex: 'envolvendo a área em uma aura de paz', 'liberando uma névoa que clareia a mente']."
   - **Parágrafo 4: O Efeito Oculto.** Se o feitiço aplicou um efeito elemental, descreva-o. "Entrelaçado na essência herbal, o efeito de [Nome do Efeito] aguarda para [descrição do efeito] quaisquer alvos tocados pelo arranjo."
   - **Parágrafo 5: Persistência.** Descreva a natureza persistente do arranjo físico. "O arranjo físico permanece como um foco de poder, emanando continuamente sua magia enquanto estiver intacto e cuidado."

**CRÍTICO: SEJA CONCISO E DIRETO. USE OS EXEMPLOS FORNECIDOS COMO GUIA DE ESTILO. NÃO ADICIONE INFORMAÇÕES MECÂNICAS QUE JÁ NÃO ESTEJAM NOS ATRIBUTOS FINAIS.**

Agora, analise o input fornecido e produza o JSON com o 'name' e a 'description' do feitiço.
`,
});


const analyzeHerbalArrangementFlow = ai.defineFlow(
    {
        name: 'analyzeHerbalArrangementFlow',
        inputSchema: AnalyzeHerbalArrangementInputSchema,
        outputSchema: AnalyzeHerbalArrangementOutputSchema,
    },
    async (input) => {
        const { output } = await prompt(input);
        if (!output) {
            throw new Error('AI failed to generate a response.');
        }
        return output;
    }
);
