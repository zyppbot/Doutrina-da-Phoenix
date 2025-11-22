
'use server';
/**
 * @fileOverview AI agent for analyzing prayers for spell creation.
 * 
 * - analyzePrayer - A function that analyzes a prayer.
 * - AnalyzePrayerInput - The input type for the function.
 * - AnalyzePrayerOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { AnalyzePrayerInputSchema, AnalyzePrayerOutputSchema, type AnalyzePrayerInput, type AnalyzePrayerOutput } from '@/lib/prayer-mechanics';

export { type AnalyzePrayerInput, type AnalyzePrayerOutput };

export async function analyzePrayer(input: AnalyzePrayerInput): Promise<AnalyzePrayerOutput> {
  return await analyzePrayerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzePrayerPrompt',
  input: { schema: AnalyzePrayerInputSchema },
  output: { schema: AnalyzePrayerOutputSchema },
  prompt: `Você é um Teólogo especialista. Sua tarefa é analisar uma oração ESCRITA pelo jogador e inferir qual o **Tipo de Oração** ela representa.

**Oração Escrita:**
"""
{{prayerText}}
"""

**Contexto dos Tipos de Oração:**
- **Invocação**: Pedido direto e autoritário. Usa verbos no imperativo ("Faça!", "Derrame!"). Tom de comando.
- **Súplica**: Pedido humilde, reconhecendo a superioridade divina. Tom de submissão ("Peço humildemente", "Indigno que sou").
- **Exorcismo**: Comando de banimento contra algo impuro. Agressivo e direto ("Eu te ordeno!", "Saia!").
- **Bênção**: Desejo de conceder graça ou proteção a outro. Tom benevolente ("Que [X] te abençoe").
- **Maldição**: Invocação de punição. Tom de vingança e condenação ("Que sejas amaldiçoado").
- **Consagração**: Santificação de um lugar ou objeto. Tom ritualístico e permanente ("Eu consagro este...").
- **Revelação**: Pedido por conhecimento oculto. Tom inquisitivo ("Revele-me", "Mostre-me").
- **Pacto**: Acordo formal com troca. Tom contratual ("Ofereço X em troca de Y").

**SUA TAREFA:**
1. Leia a oração do jogador.
2. Compare o tom, os verbos e a intenção do texto com o contexto dos tipos de oração fornecido.
3. Determine o **Tipo de Oração** mais apropriado (Invocação, Súplica, Exorcismo, Bênção, Maldição, Consagração, Revelação ou Pacto).
4. Retorne APENAS o nome do tipo de oração que você inferiu.

Se a oração for sobre cura mas não se encaixar perfeitamente em "Bênção", você pode classificá-la como "Súplica", pois súplicas podem ter um efeito de cura.

Agora, analise a oração e produza o JSON de saída com o 'prayerType' inferido.
`,
});

const analyzePrayerFlow = ai.defineFlow(
  {
    name: 'analyzePrayerFlow',
    inputSchema: AnalyzePrayerInputSchema,
    outputSchema: AnalyzePrayerOutputSchema,
  },
  async (input) => {
    // The sole purpose of this flow now is to determine the prayer type.
    // All other calculations are done on the client for instant feedback.
    const { output } = await prompt(input);
    if (!output || !output.prayerType) {
      throw new Error('AI failed to determine the prayer type.');
    }
    return {
      prayerType: output.prayerType,
    };
  }
);
