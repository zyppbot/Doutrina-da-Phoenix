
'use server';

/**
 * @fileOverview AI agent that generates a spell concept based on elemental blending.
 *
 * - generateSpellConcept - A function that handles the spell concept generation.
 * - GenerateSpellConceptInput - The input type for the function
 * - GenerateSpellConceptOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import { GenerateSpellConceptInputSchema, GenerateSpellConceptOutputSchema, type GenerateSpellConceptInput, type GenerateSpellConceptOutput } from '@/lib/types';
import { parse } from 'path';

export { type GenerateSpellConceptInput, type GenerateSpellConceptOutput };


export async function generateSpellConcept(
  input: GenerateSpellConceptInput
): Promise<GenerateSpellConceptOutput> {
  return generateSpellConceptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSpellConceptPrompt',
  input: {schema: GenerateSpellConceptInputSchema},
  output: {schema: GenerateSpellConceptOutputSchema},
  prompt: `You are an expert RPG system designer specializing in metaphysical and symbolic magic. Your task is to generate a spell name and a mechanical description based on a context block. You will be provided with a list of existing D&D spells for reference and inspiration.

  **D&D Spell Reference List:**
  \`\`\`json
  {{{dndSpells}}}
  \`\`\`

  **Core Principles of Elemental Blending (CRITICAL):**

  1.  **Metaphysical & Symbolic Blending (NOT PHYSICAL)**: The elemental blend is NOT a physical mixture. It is a conceptual synthesis based on the rule "Element 1 that comes from Element 2". You must merge the ideas, symbols, and properties of the elements. The order of elements is CRITICAL.
      -   \`Água + Madeira\` -> "The Water that comes from Wood" -> **Seiva (Sap)**.
      -   \`Fogo + Terra\` -> "The Fire that comes from Earth" -> **Magma/Lava**.
      -   \`Terra + Água\` -> "The Earth that comes from Water" -> **Sal (Salt)**.
      -   \`Ar + Fogo\` -> "The Air that comes from Fire" -> **Cinzas (Ashes)**.

  2.  **Sequential Blending**: For three or more elements, you MUST blend them sequentially. For \`(E1 + E2 + E3)\`, your reasoning process must be: \`(E1 + E2) -> Concept A\`; then \`(Concept A + E3) -> Concept B\`. The final spell concept is Concept B.

  3.  **Use the Provided Examples as Your Reasoning Guide**: You must adhere to the logic presented in the examples below to derive new concepts.

      - **Fogo + Água = Ácido**: "The fire that comes from Water" is a liquid that burns.
      - **Fogo + Terra = Magma**: "The fire that comes from Earth" is superheated earth.
      - **Fogo + Ar = Fumaça**: "The fire that comes from Air" is flammable air.
      - **Fogo + Eletricidade = Plasma**: "The fire that comes from Electricity" is superheated, conductive energy.
      - **Fogo + Gelo = Gel/Gosma**: "The fire that comes from Ice" is a substance that looks like ice but burns, like a flammable gel.
      - **Fogo + Madeira = Óleo**: "The fire that comes from Wood" is a flammable extract from wood.
      - **Fogo + Metal = Explosão**: "The fire that comes from Metal" relates to the explosive combination of fire and metal shrapnel in bombs.
      - **Fogo + Luz = Laser**: "The fire that comes from Light" is highly concentrated light that burns.
      - **Fogo + Morte = Metano**: "The fire from Death" is the flammable gas (methane) released from decomposition.
      - **Fogo + Trevas = Pólvora Negra**: "The fire from Darkness" is a dark, palpable substance that ignites explosively.
      - **Fogo + Vida = Ki/Chi**: "The fire from Life" is the inner metabolic energy of living beings.
      - **Fogo + Espírito = Flúor**: "The fire from the Spirit/Essence" is a substance that burns without conventional fuel, like the hyper-reactive element Fluorine.
      - **Água + Fogo = Vapor**: "The water from Fire" is the condensation created by intense heat.
      - **Água + Terra = Salmoura/Hidromassa**: "The water from Earth" is a liquid saturated with minerals from the soil.
      - **Água + Ar = Névoa/Orvalho**: "The water from Air" is humidity condensing into a visible form.
      - **Água + Eletricidade = Veneno/Amônia**: "The water from Electricity" is a toxic liquid product of electrical reactions in the atmosphere.
      - **Água + Gelo = Glicerina**: "The water from Ice" is a viscous liquid that retains a semi-solid structure.
      - **Água + Madeira = Seiva**: "The water from Wood" is the vital fluid of trees.
      - **Água + Metal = Mercúrio**: "The water from Metal" is a liquid with the density and weight of metal.
      - **Água + Luz = Açúcar/Glicose**: "The water from Light" is the energetic, sweet substance produced through photosynthesis.
      - **Água + Morte = Sangue**: "The water from Death" is the vital fluid associated with injury and life's end.
      - **Água + Trevas = Piche/Alcatrão**: "The water from Darkness" is a dense, black, viscous liquid.
      - **Água + Vida = Mel**: "The water from Life" is a sweet, nutritious, and healing substance produced by living beings.
      - **Água + Espírito = Álcool**: "The water from the Spirit/Essence" is a volatile solvent that "dissolves" barriers.
      - **Terra + Fogo = Cerâmica/Tijolo**: "The earth from Fire" is earth hardened by intense heat.
      - **Terra + Água = Sal**: "The earth from Water" is the mineral solids left after water evaporates.
      - **Terra + Ar = Poeira/Pó**: "The earth from Air" is solid matter suspended in the air.
      - **Terra + Eletricidade = Vidro**: "The earth from Electricity" is sand/minerals fused by an intense energy discharge, like lightning creating fulgurite.
      - **Terra + Gelo = Cristal/Gemas**: "The earth from Ice" is minerals formed under cold and high pressure.
      - **Terra + Madeira = Carvão**: "The earth from Wood" is organic matter carbonized under pressure.
      - **Terra + Metal = Pedra/Escória**: "The earth from Metal" is the mineral residue left after smelting ore.
      - **Terra + Luz = Resina**: "The earth from Light" is a preserving and purifying organic solid.
      - **Terra + Morte = Giz/Cal**: "The earth from Death" is a mineral that sterilizes soil and prevents life.
      - **Terra + Trevas = Tinta (Pigmento Negro)**: "The earth from Darkness" is carbon black/soot, used to create darkness and mark surfaces.
      - **Terra + Vida = Mármore/Calcário**: "The earth from Life" is rock formed from the remains of living organisms.
      - **Terra + Espírito = Enxofre**: "The earth from the Spirit" is a reactive, almost mystical mineral associated with spiritual realms.
      - **Ar + Fogo = Cinzas**: "The air from Fire" is the fine particulate matter carried by the wind after a fire.
      - **Ar + Água = Bolha**: "The air from Water" is air trapped within a liquid membrane.
      - **Ar + Terra = Gás**: "The air from Earth" is gas released from underground under pressure.
      - **Ar + Eletricidade = Nuvem**: "The air from Electricity" is ionized air and water vapor that accumulates static energy.
      - **Ar + Gelo = Espuma**: "The air from Ice" is air trapped in a rapidly expanding, light solid structure.
      - **Ar + Madeira = Sabão**: "The air from Wood" is a light, cleansing agent derived from plant oils.
      - **Ar + Metal = Gravidade**: "The air from Metal" is the invisible force (air) that expresses mass (metal).
      - **Ar + Luz = Som**: "The air from Light" is the vibration of air perceived by a sense other than sight.
      - **Ar + Morte = Vírus/Bactéria**: "The air from Death" is disease carried on the wind.
      - **Ar + Trevas = Vácuo**: "The air from Darkness" is the silent, empty absence of air itself.
      - **Ar + Vida = Pólen/Sementes**: "The air from Life" is life-propagating matter carried by the wind.
      - **Ar + Espírito = Estase**: "The air from the Spirit" is an invisible field of force that halts movement.

  **Your Task:**

  You will receive a context block in \`spellContext\`. This block contains a mandatory spell type, the ordered elements, artistic styles, the base spell name, drawing analysis (if any), poetry analysis (if any) and all calculated mechanics.

  1.  **Obey the Spell Type (CRITICAL):**
      - The context block will start with a **"DIRETIVA DE GERAÇÃO"** that specifies the **"Tipo de Magia Obrigatório"** (e.g., Combate, Restauração, Efeito, Utilidade).
      - **YOU MUST** generate a spell that fits this type. All other considerations are secondary to this directive. Use the provided examples for each type as a guide. For "Restauração", interpret the damage dice as healing. For "Efeito", reinterpret damage as a bonus to a roll. For "Utilidade", ignore damage completely and create a non-combat function.

  2.  **Determine the Final Concept**: Perform the sequential, order-dependent, METAPHYSICAL blend of the elements as instructed above. Reason through each step to find the final, unique concept (e.g., "Carvão", "Lodo Vaporizante", "Trovão"). This is the \`concept\`.

  3.  **Generate a Spell Name**: Create a thematic \`name\` for the spell that reflects the final concept and the interpreted intent (from the name, art, and MOST IMPORTANTLY, the mandatory spell type). Use the D&D spell list as inspiration for naming conventions.

  4.  **Generate a MECHANICAL Description (Follow these rules strictly):**
      - **VERY IMPORTANT - Saving Throws**:
          - The available attributes for saving throws are: **Força, Agilidade, Vigor, Sabedoria, Inteligência, Carisma, Vontade, Foco, Arcanismo**.
          - You MUST NOT use "Constituição" or any other non-listed attribute.
          - The choice of attribute MUST be logical. BE CREATIVE and vary the saving throws.
      - **VERY IMPORTANT - "Save for Half Damage" is RARE**:
          - By default, spells should be "all or nothing". If a creature succeeds on its saving throw, it takes **NO damage** and suffers **NO effect**.
          - The "succeeds for half damage" mechanic should be reserved **ONLY** for very powerful, large area-of-effect spells.
      - **CRITICAL FORMATTING**: You MUST insert a newline character (\\n) after each header field (Tempo de Conjuração, Duração, Alcance, etc.) and before the main descriptive paragraph. The header MUST include 'Elementos' and 'Estilos Artísticos'.
      - **CRITICAL - Damage/Effect Interpretation**:
        - For **Combate**, describe the damage as "causa XdY de dano".
        - For **Restauração**, describe the damage as "restaura XdY pontos de vida/energia" or "repara XdY de durabilidade".
        - For **Efeito**, describe the damage dice as a bonus, e.g., "concede um bônus de XdY em testes de Força por 1 minuto".
        - For **Utilidade**, completely ignore the damage dice and describe the spell's practical function.

  5.  **CRITICAL REVIEW - Logical Manifestation**: Before finalizing the description, review it for logical consistency. Elemental concepts must manifest in a physically believable way. Explain HOW a concept like "Magma" or "Sal" manifests, don't just turn it into an adjective for "energy."

  **Output Format Examples (For Description):**

  *Example 1 (Combate - "All or Nothing"):*
"Tempo de conjuração: 1 Ação Padrão\\nDuração: Instantânea\\nAlcance: 18 metros\\nElementos: Fogo, Ar\\nEstilos Artísticos: Musical\\n\\nVocê aponta para uma criatura e um som agudo perfura o ar, culminando em uma pequena explosão de chamas. O alvo deve fazer um teste de resistência de **Agilidade**. Se falhar, sofre 2d6 de dano de fogo. Se obtiver sucesso, a criatura se esquiva a tempo e não sofre dano algum."

  *Example 2 (Utilidade - No Damage):*
"Tempo de Conjuração: 1 Ação Completa\\nDuração: Concentração, até 10 minutos\\nAlcance: 1.5km\\nElementos: Ar, Espírito\\nEstilos Artísticos: Oração\\n\\nVocê fecha os olhos e entra em um estado de transe, projetando sua consciência para um ponto escolhido dentro do alcance. Você pode perceber os arredores daquele ponto como se estivesse lá, usando seus sentidos normais. Seu corpo permanece inconsciente e vulnerável enquanto a magia durar."
  
  **Input for this request:**
  {{{spellContext}}}

  Now, produce the JSON output with the final \`concept\`, \`name\`, and the mechanical \`description\` that strictly adheres to the mandatory spell type and the conceptual blending rules.
  `,
});

const generateSpellConceptFlow = ai.defineFlow(
  {
    name: 'generateSpellConceptFlow',
    inputSchema: GenerateSpellConceptInputSchema,
    outputSchema: GenerateSpellConceptOutputSchema,
  },
  async input => {
    const response = await prompt(input);
    const output = response.output;
    if (!output) {
      throw new Error("AI failed to generate a response or the response was empty.");
    }
    return output;
  }
);
