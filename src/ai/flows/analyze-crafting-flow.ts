
'use server';
/**
 * @fileOverview AI agent for analyzing crafted items for spell creation.
 * 
 * - analyzeCrafting - A function that analyzes a crafted item.
 * - AnalyzeCraftingInput - The input type for the function.
 * - AnalyzeCraftingOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { AnalyzeCraftingInputSchema, AnalyzeCraftingOutputSchema, type AnalyzeCraftingInput, type AnalyzeCraftingOutput } from '@/lib/crafting-mechanics';

export { type AnalyzeCraftingInput, type AnalyzeCraftingOutput };

export async function analyzeCrafting(input: AnalyzeCraftingInput): Promise<AnalyzeCraftingOutput> {
  return await analyzeCraftingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeCraftingPrompt',
  input: { schema: AnalyzeCraftingInputSchema },
  output: { schema: AnalyzeCraftingOutputSchema },
  prompt: `Você é um Mestre Artesão e um Historiador de Itens Mágicos. Sua tarefa é analisar a concepção de uma peça de artesanato e gerar uma descrição narrativa e detalhada, além de calcular os atributos finais do item.

**Player's Input:**
- Tipo de Peça: {{pieceType}}
- Técnica(s): {{techniques}}
- Material(is): {{materials}}
- Modo de Ativação: {{activationMode}}
- Vínculo: {{binding}}
- Elementos: {{elements}}
- Nível do Criador: {{playerLevel}}
- Atributos Calculados (Base): {{calculatedAttributes}}

**SEU PROTOCOLO DE ANÁLISE (Siga ESTRITAMENTE):**

**1. Geração da Descrição Completa (fullDescription):**
   - **Estrutura Obrigatória:** Siga o formato: Nome da Peça, Aparência Física, Construção, Propriedades Mágicas, Modo de Ativação, Funcionalidade, Durabilidade, Estatísticas, Vínculo. Use "**" para os títulos.
   - **Nome da Peça:** Crie um nome evocativo que combine o material principal, o elemento principal e a função. Ex: "Manoplas de Couro do Fogo Cauterizador", "Manto de Lã da Montanha Inabalável".
   - **Aparência Física:** Descreva a peça em detalhes. Como ela se parece? Quais são os materiais, cores, texturas e decorações? Seja vívido.
   - **Construção:** Descreva como a peça foi feita. Mencione as técnicas (costura, tecelagem), a qualidade da execução (excepcional, boa, média) e detalhes especiais (costuras reforçadas, bordados complexos).
   - **Propriedades Mágicas:** Descreva como os elementos se manifestam na peça. Como a energia flui? O que acontece visual ou sensorialmente quando o poder é ativado?
   - **Modo de Ativação:** Explique claramente como o poder da peça é ativado (Passivo, Ativo, Reativo, Carga).
   - **Funcionalidade:** Descreva o uso prático da peça, tanto mágico quanto mundano. É confortável? Atrapalha o movimento? Tem bolsos?
   - **Durabilidade:** Descreva a resistência da peça com base nos seus pontos de durabilidade (PD) calculados.
   - **Estatísticas:** Liste os atributos finais calculados de forma clara e concisa (Dano/Cura, Alcance, Chance de Efeito, Durabilidade, Custo, Velocidade, Cargas).
   - **Vínculo:** Especifique se a peça é Vinculada ao criador ou Universal.

**2. Cálculo dos Atributos Finais (Apenas para checagem e refinamento):**
   - Você receberá os atributos já calculados. Sua função aqui é **refinar e contextualizar**.
   - **Dano/Cura:** O dano do artesanato é geralmente baixo ou reflete um efeito (ex: dano de fogo de luvas). Se o tema for curativo, o dano se torna cura.
   - **Durabilidade:** Confirme se a durabilidade (PD) reflete a combinação de materiais e técnicas.
   - **Alcance:** Geralmente é "Toque" ou "Pessoal", a menos que a peça dispare projéteis ou crie auras.
   - **Chance de Efeito:** Deve ser alta, pois é um ponto forte do artesanato.
   - **Custo e Velocidade:** Custo de criação é único. A velocidade de ativação depende do modo e da peça.

**Exemplo de Raciocínio (para Luvas de Couro com Fogo):**
1.  **Análise:** Luvas de couro (dano + durabilidade) com bordado (chance de efeito). Fogo + Vida = "Fogo que cura/cauteriza". Modo Ativo.
2.  **Nome:** "Manoplas do Fogo Cauterizador".
3.  **Descrição:**
    *   **Aparência:** Couro escuro, bordados de chamas, rubis incrustados.
    *   **Construção:** Costura manual reforçada, bordado detalhado.
    *   **Propriedades Mágicas:** Chamas douradas dançam nos dedos, cauterizam feridas ao tocar.
    *   **Modo de Ativação:** Ativado por comando mental, permanece ativo.
    *   **Funcionalidade:** Protege as mãos, permite socar com fogo.
    *   **Durabilidade:** Muito resistente (15 PD).
    *   **Estatísticas:** Listar os valores calculados.
    *   **Vínculo:** Vinculado ao criador.

Agora, analise o input fornecido e produza o JSON com os 'finalAttributes' e a 'fullDescription' detalhada.
`,
});

const analyzeCraftingFlow = ai.defineFlow(
  {
    name: 'analyzeCraftingFlow',
    inputSchema: AnalyzeCraftingInputSchema,
    outputSchema: AnalyzeCraftingOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('AI failed to generate a response.');
    }
    return output;
  }
);
