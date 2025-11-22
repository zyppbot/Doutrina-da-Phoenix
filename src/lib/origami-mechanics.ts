

import { z } from 'zod';
import { elementOptions } from '@/components/icons/element-icons';

export type OrigamiPaper = {
    name: string;
    damage: number;
    range: number;
    effectChance: number;
    costReduction: number;
    castSpeed: number;
    perfectAffinity?: { element: string; bonus: number } | null;
    secondaryAffinities?: { element: string; bonus: number }[];
    incompatibilities?: { element: string; penalty: number }[];
    custom?: boolean;
};

export type OrigamiPaperMap = Record<string, OrigamiPaper>;

export const origamiPapers: OrigamiPaperMap = {
    "Washi": {
        name: "Washi",
        damage: 1, range: 1, effectChance: 15, costReduction: 10, castSpeed: 0,
        perfectAffinity: { element: 'Vida', bonus: 40 },
        secondaryAffinities: [{ element: 'Madeira', bonus: 35 }, { element: 'Água', bonus: 25 }, { element: 'Ar', bonus: 20 }],
        incompatibilities: [{ element: 'Fogo', penalty: 25 }, { element: 'Metal', penalty: 15 }],
    },
    "Kraft": {
        name: "Kraft",
        damage: 3, range: 0, effectChance: 5, costReduction: 20, castSpeed: 1,
        perfectAffinity: { element: 'Terra', bonus: 40 },
        secondaryAffinities: [{ element: 'Madeira', bonus: 30 }, { element: 'Metal', bonus: 25 }],
        incompatibilities: [{ element: 'Água', penalty: 20 }, { element: 'Ar', penalty: 15 }],
    },
    "Seda": {
        name: "Seda",
        damage: -1, range: 3, effectChance: 30, costReduction: 35, castSpeed: -1,
        perfectAffinity: { element: 'Ar', bonus: 45 },
        secondaryAffinities: [{ element: 'Espírito', bonus: 35 }, { element: 'Luz', bonus: 30 }],
        incompatibilities: [{ element: 'Terra', penalty: 30 }, { element: 'Metal', penalty: 25 }],
    },
    "Papel Manteiga": {
        name: "Papel Manteiga",
        damage: 1, range: 2, effectChance: 20, costReduction: 15, castSpeed: 0,
        perfectAffinity: { element: 'Água', bonus: 40 },
        secondaryAffinities: [{ element: 'Gelo', bonus: 35 }, { element: 'Luz', bonus: 25 }],
        incompatibilities: [{ element: 'Fogo', penalty: 15 }],
    },
    "Papel Cartão": {
        name: "Papel Cartão",
        damage: 5, range: 1, effectChance: -10, costReduction: 5, castSpeed: 2,
        perfectAffinity: { element: 'Metal', bonus: 40 },
        secondaryAffinities: [{ element: 'Terra', bonus: 30 }, { element: 'Fogo', bonus: 20 }],
        incompatibilities: [{ element: 'Água', penalty: 25 }, { element: 'Ar', penalty: 20 }],
    },
    "Papel Metalizado": {
        name: "Papel Metalizado",
        damage: 3, range: 2, effectChance: 15, costReduction: -5, castSpeed: 1,
        perfectAffinity: { element: 'Elétrico', bonus: 45 },
        secondaryAffinities: [{ element: 'Metal', bonus: 35 }, { element: 'Luz', bonus: 30 }],
        incompatibilities: [{ element: 'Água', penalty: 20 }, { element: 'Terra', penalty: 15 }],
    },
    "Papel Reciclado": {
        name: "Papel Reciclado",
        damage: 2, range: 1, effectChance: 25, costReduction: 30, castSpeed: 0, // Dano é aleatório, usando 2 como base
        perfectAffinity: null,
        secondaryAffinities: [],
        incompatibilities: [],
    },
    "Papel de Arroz": {
        name: "Papel de Arroz",
        damage: 2, range: 2, effectChance: 25, costReduction: 25, castSpeed: -1,
        perfectAffinity: { element: 'Espírito', bonus: 40 },
        secondaryAffinities: [{ element: 'Vida', bonus: 30 }, { element: 'Luz', bonus: 25 }, { element: 'Água', bonus: 20 }],
        incompatibilities: [{ element: 'Morte', penalty: 20 }, { element: 'Trevas', penalty: 15 }],
    },
    "Papel Preto": {
        name: "Papel Preto",
        damage: 3, range: 1, effectChance: 30, costReduction: 15, castSpeed: 0,
        perfectAffinity: { element: 'Trevas', bonus: 45 },
        secondaryAffinities: [{ element: 'Morte', bonus: 35 }, { element: 'Espírito', bonus: 20 }],
        incompatibilities: [{ element: 'Luz', penalty: 35 }, { element: 'Vida', penalty: 25 }],
    },
    "Papel Transparente": {
        name: "Papel Transparente",
        damage: 0, range: 3, effectChance: 35, costReduction: 20, castSpeed: 0,
        perfectAffinity: { element: 'Espírito', bonus: 45 },
        secondaryAffinities: [{ element: 'Ar', bonus: 35 }, { element: 'Luz', bonus: 30 }],
        incompatibilities: [{ element: 'Terra', penalty: 30 }, { element: 'Morte', penalty: 20 }],
    },
};

export const origamiSizes = {
    "Minúsculo": { damage: 0, cost: -30, castSpeed: -2 },
    "Pequeno": { damage: 1, cost: -15, castSpeed: -1 },
    "Médio": { damage: 2, cost: 0, castSpeed: 0 },
    "Grande": { damage: 4, cost: 20, castSpeed: 1 },
    "Enorme": { damage: 7, cost: 50, castSpeed: 2 },
};
export type OrigamiSize = keyof typeof origamiSizes;

export const origamiFolds = {
    "Dobra Vale": { damage: 0.5, range: 0, effectChance: 2, castSpeed: 0, difficulty: 1 },
    "Dobra Montanha": { damage: 0.5, range: 0.5, effectChance: 2, castSpeed: 0, difficulty: 1 },
    "Dobra de Livro": { damage: 1, range: 0, effectChance: 3, castSpeed: -0.2, difficulty: 1 },
    "Dobra Reversa Interna": { damage: 1, range: 1, effectChance: 5, castSpeed: 0.3, difficulty: 3 },
    "Dobra Reversa Externa": { damage: 1.5, range: 1, effectChance: 5, castSpeed: 0.3, difficulty: 3 },
    "Dobra Pétala": { damage: 0.5, range: 2, effectChance: 10, castSpeed: 0.5, difficulty: 4 },
    "Dobra de Pia": { damage: 2, range: -1, effectChance: 8, castSpeed: 0.6, difficulty: 5 },
    "Dobra Orelha de Coelho": { damage: 2, range: 1, effectChance: 12, castSpeed: 0.7, difficulty: 6 },
    "Dobra de Esmagamento": { damage: 3, range: 0, effectChance: 10, castSpeed: 0.8, difficulty: 6 },
    "Dobra Swivel": { damage: 2, range: 2, effectChance: 15, castSpeed: 1, difficulty: 7 },
    "Dobra Crimp": { damage: 2.5, range: 1, effectChance: 10, castSpeed: 0.9, difficulty: 7 },
    "Dobra de Fechamento": { damage: 4, range: -2, effectChance: 20, castSpeed: 1.5, difficulty: 9 },
    "Dobra de Spread Squash": { damage: 3, range: 3, effectChance: 18, castSpeed: 1.2, difficulty: 8 },
    "Dobra de Unsink": { damage: 1, range: 2, effectChance: 25, castSpeed: 1, difficulty: 8 },
    "Dobra Hybrid": { damage: 3.5, range: 2, effectChance: 22, castSpeed: 1.8, difficulty: 10 },
};
export type OrigamiFold = keyof typeof origamiFolds;

export const origamiFinalShapes = {
    "Tsuru": { damage: 2, range: 3, effectChance: 15, natureBonus: { type: 'alcance', value: 2 } },
    "Sapo": { damage: 1, range: 2, effectChance: 20, natureBonus: null },
    "Dragão": { damage: 5, range: 2, effectChance: 25, natureBonus: { type: 'alcance', value: 2 } },
    "Borboleta": { damage: 0, range: 4, effectChance: 35, natureBonus: { type: 'alcance', value: 2 } },
    "Raposa": { damage: 2, range: 1, effectChance: 30, natureBonus: null },
    "Caixa": { damage: 1, range: 0, effectChance: 15, natureBonus: { type: 'alcance', value: -1 } },
    "Estrela": { damage: 4, range: 3, effectChance: 10, natureBonus: { type: 'alcance', value: 2 } },
    "Cubo": { damage: 3, range: -1, effectChance: 5, natureBonus: { type: 'alcance', value: -1 } },
    "Pirâmide": { damage: 3, range: 2, effectChance: 12, natureBonus: null },
    "Flor": { damage: 1, range: 2, effectChance: 25, natureBonus: null },
    "Árvore": { damage: 2, range: 1, effectChance: 20, natureBonus: { type: 'alcance', value: -1 } },
    "Folha": { damage: 2, range: 3, effectChance: 15, natureBonus: null },
    "Barco": { damage: 1, range: 2, effectChance: 10, natureBonus: { type: 'alcance', value: 1 } },
    "Peixe": { damage: 2, range: 2, effectChance: 18, natureBonus: { type: 'alcance', value: 1 } },
    "Espiral": { damage: 2, range: 3, effectChance: 20, natureBonus: null },
    "Kusudama": { damage: 4, range: 1, effectChance: 30, natureBonus: null },
    "Máscara": { damage: 0, range: 1, effectChance: 40, natureBonus: null },
    "Forma Livre": { damage: 2.5, range: 2, effectChance: 35, natureBonus: null }, // Média dos valores aleatórios
};
export type OrigamiFinalShape = keyof typeof origamiFinalShapes;


// Schemas for the new material analysis flow
export const AnalyzeNewOrigamiPaperInputSchema = z.object({
  description: z.string().describe("The user's description of the new origami paper."),
  existingPapers: z.string().describe('A JSON string of existing papers to provide context and maintain balance.'),
});
export type AnalyzeNewOrigamiPaperInput = z.infer<typeof AnalyzeNewOrigamiPaperInputSchema>;

const AffinitySchema = z.object({
  element: z.enum(elementOptions as [string, ...string[]]),
  bonus: z.number(),
}).nullable();

const SecondaryAffinitiesSchema = z.array(z.object({
    element: z.enum(elementOptions as [string, ...string[]]),
    bonus: z.number(),
})).optional();

const IncompatibilitiesSchema = z.array(z.object({
    element: z.enum(elementOptions as [string, ...string[]]),
    penalty: z.number(),
})).optional();

export const AnalyzeNewOrigamiPaperOutputSchema = z.object({
  name: z.string().describe('O nome conciso e criativo do novo papel.'),
  damage: z.number().describe('O modificador de dano base, de -1 a 5.'),
  range: z.number().describe('O modificador de alcance base, de -1 a 4.'),
  effectChance: z.number().describe('O modificador de chance de efeito base em porcentagem (ex: 15 para 15%).'),
  costReduction: z.number().describe('A porcentagem de redução de custo de ativação (pode ser negativa).'),
  castSpeed: z.number().describe('O modificador de velocidade de ativação (negativo é mais rápido).'),
  perfectAffinity: AffinitySchema.describe('A afinidade elemental perfeita do papel, se houver.'),
  secondaryAffinities: SecondaryAffinitiesSchema,
  incompatibilities: IncompatibilitiesSchema,
});

export type AnalyzeNewOrigamiPaperOutput = z.infer<typeof AnalyzeNewOrigamiPaperOutputSchema> & { custom?: boolean };
