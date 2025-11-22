
import { z } from 'zod';
import { elementOptions } from '@/components/icons/element-icons';

// Define a type for the material object for cleaner code
export type SculptureMaterial = {
    name: string;
    quality: number;
    durability: number;
    damage: number;
    range: number;
    effectChance: number;
    costReduction: number;
    castSpeed: number;
    timeModifier: number;
    perfectAffinity?: { element: string; bonus: number };
    secondaryAffinities?: { element: string; bonus: number }[];
    incompatibilities?: { element: string; penalty: number }[];
    custom?: boolean; // Flag for custom materials
};

// Define a type for the entire materials record
export type SculptureMaterialMap = Record<string, SculptureMaterial>;

export const sculptureMaterials: SculptureMaterialMap = {
    "Âmbar": { name: "Âmbar", quality: 14, durability: 20, damage: 0, range: 2, effectChance: 35, costReduction: 20, castSpeed: 0, timeModifier: 1.2, perfectAffinity: { element: "Vida", bonus: 45 }, secondaryAffinities: [{ element: "Luz", bonus: 35 }, { element: "Madeira", bonus: 30 }, { element: "Espírito", bonus: 25 }], incompatibilities: [{ element: "Morte", penalty: 30 }, { element: "Fogo", penalty: 25 }] },
    "Argila": { name: "Argila", quality: 5, durability: 10, damage: 0, range: 0, effectChance: 5, costReduction: 15, castSpeed: -1, timeModifier: 0.8, perfectAffinity: { element: "Terra", bonus: 30 }, secondaryAffinities: [{ element: "Água", bonus: 20 }, { element: "Fogo", bonus: 15 }], incompatibilities: [{ element: "Metal", penalty: 20 }, { element: "Gelo", penalty: 15 }] },
    "Bronze": { name: "Bronze", quality: 15, durability: 70, damage: 3, range: 1, effectChance: 15, costReduction: 5, castSpeed: 0, timeModifier: 2.0, perfectAffinity: { element: "Metal", bonus: 40 }, secondaryAffinities: [{ element: "Fogo", bonus: 30 }, { element: "Terra", bonus: 20 }], incompatibilities: [{ element: "Água", penalty: 10 }] },
    "Coral": { name: "Coral", quality: 11, durability: 30, damage: 1, range: 2, effectChance: 20, costReduction: 10, castSpeed: 0, timeModifier: 1.3, perfectAffinity: { element: "Água", bonus: 45 }, secondaryAffinities: [{ element: "Vida", bonus: 35 }, { element: "Madeira", bonus: 25 }], incompatibilities: [{ element: "Fogo", penalty: 25 }, { element: "Morte", penalty: 20 }] },
    "Cristal": { name: "Cristal", quality: 16, durability: 30, damage: 1, range: 3, effectChance: 35, costReduction: 20, castSpeed: -1, timeModifier: 1.3, perfectAffinity: { element: "Luz", bonus: 45 }, secondaryAffinities: [{ element: "Espírito", bonus: 40 }, { element: "Ar", bonus: 30 }, { element: "Água", bonus: 25 }], incompatibilities: [{ element: "Terra", penalty: 15 }, { element: "Morte", penalty: 20 }] },
    "Cristal de Alma": { name: "Cristal de Alma", quality: 27, durability: 50, damage: 3, range: 6, effectChance: 65, costReduction: 45, castSpeed: -3, timeModifier: 4.0, perfectAffinity: { element: "Espírito", bonus: 65 }, secondaryAffinities: [{ element: "Luz", bonus: 50 }, { element: "Vida", bonus: 45 }, { element: "Morte", bonus: 45 }] },
    "Gelo Eterno": { name: "Gelo Eterno", quality: 17, durability: 45, damage: 3, range: 1, effectChance: 40, costReduction: 15, castSpeed: -1, timeModifier: 1.5, perfectAffinity: { element: "Gelo", bonus: 55 }, secondaryAffinities: [{ element: "Água", bonus: 40 }, { element: "Ar", bonus: 25 }], incompatibilities: [{ element: "Fogo", penalty: 50 }] },
    "Jade": { name: "Jade", quality: 19, durability: 60, damage: 2, range: 2, effectChance: 30, costReduction: 15, castSpeed: 0, timeModifier: 2.0, perfectAffinity: { element: "Vida", bonus: 45 }, secondaryAffinities: [{ element: "Água", bonus: 35 }, { element: "Madeira", bonus: 30 }, { element: "Espírito", bonus: 35 }], incompatibilities: [{ element: "Morte", penalty: 35 }] },
    "Madeira Comum": { name: "Madeira Comum", quality: 8, durability: 25, damage: 1, range: 1, effectChance: 10, costReduction: 10, castSpeed: 0, timeModifier: 1.0, perfectAffinity: { element: "Madeira", bonus: 40 }, secondaryAffinities: [{ element: "Terra", bonus: 25 }, { element: "Vida", bonus: 25 }, { element: "Ar", bonus: 15 }], incompatibilities: [{ element: "Fogo", penalty: 30 }, { element: "Metal", penalty: 15 }] },
    "Madeira de Árvore-Mundo": { name: "Madeira de Árvore-Mundo", quality: 28, durability: 90, damage: 2, range: 5, effectChance: 55, costReduction: 40, castSpeed: -2, timeModifier: 3.0, perfectAffinity: { element: "Vida", bonus: 60 }, secondaryAffinities: [{ element: "Madeira", bonus: 55 }, { element: "Luz", bonus: 45 }, { element: "Espírito", bonus: 50 }], incompatibilities: [{ element: "Morte", penalty: 50 }, { element: "Trevas", penalty: 40 }] },
    "Madeira Exótica": { name: "Madeira Exótica", quality: 18, durability: 45, damage: 3, range: 1, effectChance: 20, costReduction: 10, castSpeed: 0, timeModifier: 1.5 },
    "Madeira Nobre": { name: "Madeira Nobre", quality: 12, durability: 35, damage: 2, range: 1, effectChance: 15, costReduction: 10, castSpeed: 0, timeModifier: 1.2 },
    "Mármore": { name: "Mármore", quality: 20, durability: 80, damage: 2, range: 2, effectChance: 25, costReduction: 0, castSpeed: 0, timeModifier: 2.5, perfectAffinity: { element: "Terra", bonus: 40 }, secondaryAffinities: [{ element: "Luz", bonus: 35 }, { element: "Espírito", bonus: 25 }], incompatibilities: [{ element: "Fogo", penalty: 15 }] },
    "Mithril": { name: "Mithril", quality: 30, durability: 100, damage: 5, range: 4, effectChance: 60, costReduction: 50, castSpeed: -4, timeModifier: 5.0 },
    "Obsidiana": { name: "Obsidiana", quality: 18, durability: 40, damage: 4, range: 1, effectChance: 30, costReduction: -10, castSpeed: -1, timeModifier: 1.8, perfectAffinity: { element: "Fogo", bonus: 40 }, secondaryAffinities: [{ element: "Trevas", bonus: 35 }, { element: "Morte", bonus: 30 }, { element: "Terra", bonus: 20 }], incompatibilities: [{ element: "Vida", penalty: 25 }, { element: "Luz", penalty: 20 }] },
    "Osso": { name: "Osso", quality: 6, durability: 25, damage: 2, range: 0, effectChance: 25, costReduction: 10, castSpeed: 0, timeModifier: 1.0, perfectAffinity: { element: "Morte", bonus: 50 }, secondaryAffinities: [{ element: "Trevas", bonus: 35 }, { element: "Espírito", bonus: 30 }], incompatibilities: [{ element: "Vida", penalty: 40 }, { element: "Luz", penalty: 35 }] },
    "Ouro": { name: "Ouro", quality: 25, durability: 40, damage: 1, range: 3, effectChance: 45, costReduction: 30, castSpeed: -2, timeModifier: 3.0, perfectAffinity: { element: "Luz", bonus: 50 }, secondaryAffinities: [{ element: "Fogo", bonus: 40 }, { element: "Vida", bonus: 35 }, { element: "Espírito", bonus: 40 }] },
    "Pedra Comum": { name: "Pedra Comum", quality: 10, durability: 50, damage: 2, range: 0, effectChance: 5, costReduction: 5, castSpeed: 1, timeModifier: 1.5, perfectAffinity: { element: "Terra", bonus: 35 }, secondaryAffinities: [{ element: "Metal", bonus: 20 }], incompatibilities: [{ element: "Ar", penalty: 20 }, { element: "Vida", penalty: 15 }] },
    "Platina": { name: "Platina", quality: 28, durability: 65, damage: 3, range: 3, effectChance: 50, costReduction: 35, castSpeed: -3, timeModifier: 4.0, perfectAffinity: { element: "Espírito", bonus: 50 }, secondaryAffinities: [{ element: "Luz", bonus: 45 }, { element: "Vida", bonus: 40 }] },
    "Prata": { name: "Prata", quality: 22, durability: 50, damage: 2, range: 2, effectChance: 40, costReduction: 25, castSpeed: -2, timeModifier: 2.5, perfectAffinity: { element: "Luz", bonus: 45 }, secondaryAffinities: [{ element: "Espírito", bonus: 40 }, { element: "Vida", bonus: 30 }, { element: "Água", bonus: 25 }], incompatibilities: [{ element: "Trevas", penalty: 30 }, { element: "Morte", penalty: 35 }] },
};

export type SculptureMaterialName = keyof typeof sculptureMaterials;

export const sculptureScales = {
    "Grande": { power: 2.3, creationCost: 2.0, creationTime: 2.5, durabilityMod: 30, portability: 'Baixa' },
    "Média": { power: 1.6, creationCost: 1.0, creationTime: 1.0, durabilityMod: 0, portability: 'Média' },
    "Miniatura": { power: 0.5, creationCost: 0.3, creationTime: 0.4, durabilityMod: -20, portability: 'Perfeita' },
    "Monumental": { power: 3.1, creationCost: 5.0, creationTime: 6.0, durabilityMod: 80, portability: 'Impossível' },
    "Pequena": { power: 0.9, creationCost: 0.7, creationTime: 0.7, durabilityMod: -10, portability: 'Alta' },
};

export type SculptureScaleName = keyof typeof sculptureScales;

export const AnalyzeSculptureInputSchema = z.object({
  drawingDataUri: z.string().describe("A user's drawing of the sculpture, as a data URI."),
});

export type AnalyzeSculptureInput = z.infer<typeof AnalyzeSculptureInputSchema>;

export const AnalyzeSculptureOutputSchema = z.object({
  analysisText: z.string().describe("A brief, objective analysis of how the sculpture's form translates to the chosen modifiers."),
  shapeModifiers: z.object({
    damage: z.number().describe('The damage modifier derived from the sculpture\'s shape.'),
    range: z.number().describe('The range modifier derived from the sculpture\'s shape.'),
    effectChance: z.number().describe('The effect chance modifier derived from the sculpture\'s shape.'),
  }),
});

export type AnalyzeSculptureOutput = z.infer<typeof AnalyzeSculptureOutputSchema>;
export type SculptureAnalysis = AnalyzeSculptureOutput;

// Schemas for the new material analysis flow
export const AnalyzeNewMaterialInputSchema = z.object({
  description: z.string().describe("The user's description of the new material (e.g., 'Madeira petrificada por um raio', 'Aço forjado nas chamas de um dragão')."),
  existingMaterials: z.string().describe('A JSON string of existing materials to provide context and maintain balance.'),
});
export type AnalyzeNewMaterialInput = z.infer<typeof AnalyzeNewMaterialInputSchema>;

const AffinitySchema = z.object({
  element: z.enum(elementOptions as [string, ...string[]]),
  bonus: z.number(),
});

const IncompatibilitySchema = z.object({
    element: z.enum(elementOptions as [string, ...string[]]),
    penalty: z.number(),
});

export const AnalyzeNewMaterialOutputSchema = z.object({
  name: z.string().describe('O nome conciso e criativo do novo material.'),
  quality: z.number().describe('A pontuação de qualidade base do material, de 1 a 30. Seja crítico. Um material comum como Argila é 5, Mithril é 30.'),
  durability: z.number().describe('A durabilidade base do material em HP. Argila é 10, Aço é 70, Mithril é 100.'),
  damage: z.number().describe('O modificador de dano base, de -1 a 5. A maioria fica entre 0 e 3.'),
  range: z.number().describe('O modificador de alcance base, de -1 a 6. A maioria fica entre 0 e 3.'),
  effectChance: z.number().describe('O modificador de chance de efeito base em porcentagem (ex: 15 para 15%).'),
  costReduction: z.number().describe('A porcentagem de redução de custo de ativação (pode ser negativa).'),
  castSpeed: z.number().describe('O modificador de velocidade de ativação (negativo é mais rápido).'),
  timeModifier: z.number().describe('O multiplicador de tempo de criação. Argila é 0.8, Mármore é 2.5, Mithril é 5.0.'),
  perfectAffinity: AffinitySchema.optional().describe('A afinidade elemental perfeita do material, se houver.'),
  secondaryAffinities: z.array(AffinitySchema).optional().describe('Uma lista de afinidades secundárias.'),
  incompatibilities: z.array(IncompatibilitySchema).optional().describe('Uma lista de incompatibilidades elementais.'),
});

export type AnalyzeNewMaterialOutput = z.infer<typeof AnalyzeNewMaterialOutputSchema> & { custom?: boolean };
