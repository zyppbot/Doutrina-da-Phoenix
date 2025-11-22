
import { z } from 'zod';
import type { SculptureMaterialMap } from './sculpture-mechanics';
import type { OrigamiPaperMap } from './origami-mechanics';
import type { CulinaryStyleName, GastronomyAnalysis } from './gastronomy-mechanics';
import type { OrigamiFold, OrigamiFinalShape, OrigamiSize } from './origami-mechanics';
import type { CraftingPieceType, CraftingTechniqueMap, CraftingMaterialMap, CraftingActivationMode, CraftingAnalysis, CraftingPieceMap, CraftingPiece } from './crafting-mechanics';

export interface Character {
  name: string;
  level: number;
  despair: boolean[];
  feats: boolean[];
  attributes: Record<string, Attribute>;
  inventory: {
    gold: number;
    items: Item[];
  };
  spells: Spell[];
  dcMod: number;
  vitalityMod: number;
  energyMod: number;
  currentVitality: number;
  currentEnergy: number;
  customSculptureMaterials: SculptureMaterialMap;
  customOrigamiPapers: OrigamiPaperMap;
  customCraftingPieces: CraftingPieceMap;
  customCraftingTechniques: CraftingTechniqueMap;
  customCraftingMaterials: CraftingMaterialMap;
}

export interface Skill {
  name: string;
  value: number;
}

export interface Attribute {
  value: number;
  skills: Skill[];
}

export interface GastronomyDetails {
  style: CulinaryStyleName;
  ingredients: string;
  recipe: string;
  elements: string[];
  analysis: GastronomyAnalysis;
}

export interface CraftingDetails {
  pieceType: CraftingPieceType;
  techniques: string[];
  materials: string[];
  activationMode: CraftingActivationMode;
  elements: string[];
  analysis: CraftingAnalysis;
  durability: number;
}


export interface Item {
  id: string;
  name:string;
  description?: string;
  weight: number;
  gastronomyDetails?: GastronomyDetails;
  craftingDetails?: CraftingDetails;
}

export const ItemWeight = {
  'Muito leve': 0.5,
  'Leve': 1,
  'Relativo': 2,
  'Pesado': 3,
  'Muito pesado': 5,
} as const;

export type ItemWeightCategory = keyof typeof ItemWeight;

export interface MudraSequenceSlot {
  dominant: string | null;
  secondary: string | null;
}

export type HerbalArrangementMaterial = {
  name: string;
  proportion: number;
  position: string; // e.g., "AC1", "BC2"
};


export interface Spell {
  id: string;
  name: string;
  elements: string[];
  artisticStyles: string[];
  description: string;
  damageBonus: number;
  rangeBonus: number;
  areaBonus: number;
  effects: string[];
  castingCost: number;
  poetry?: string;
  drawingDataUri?: string;
  music?: {
    instruments: string[];
    emotionText: string;
  };
  dance?: {
    styles: string[];
    steps: string[];
    pattern: string;
  };
  martialArt?: {
    styles: string[];
    moves: string[];
  };
  sculpture?: {
    materials: string[];
    scale: string;
    drawingDataUri?: string;
  };
  prayer?: {
    tradition: string;
    prayerText: string;
    regionalFaith: string;
  };
  mudra?: {
    sequence: MudraSequenceSlot[];
  };
  herbalArrangement?: {
    materials: HerbalArrangementMaterial[];
  };
   origami?: {
    paper: string;
    size: OrigamiSize;
    folds: OrigamiFold[];
    finalShape: OrigamiFinalShape;
  };
}

export const attributeNames = [
  'Força',
  'Agilidade',
  'Vigor',
  'Sabedoria',
  'Inteligência',
  'Carisma',
  'Vontade',
  'Foco',
  'Arcanismo'
] as const;

export type AttributeName = (typeof attributeNames)[number];


export const GenerateSpellConceptInputSchema = z.object({
  spellContext: z
    .string()
    .describe('A detailed text block containing all the context for the spell to be created, including elements, artistic styles, drawing analysis, and calculated mechanics.'),
  dndSpells: z.string().describe('A JSON string of D&D spells to be used as reference and inspiration.'),
});

export type GenerateSpellConceptInput = z.infer<typeof GenerateSpellConceptInputSchema>;

export const GenerateSpellConceptOutputSchema = z.object({
  name: z.string().describe('The final, thematic name of the spell based on the provided context.'),
  description: z.string().describe('A mechanical and direct description of the spell, following the provided format examples (e.g., casting time, range, duration, effects, damage).'),
  concept: z.string().optional().describe('The core conceptual result of the elemental blend (e.g., "Carvão", "Turfa", "Trovão").'),
});

export type GenerateSpellConceptOutput = z.infer<typeof GenerateSpellConceptOutputSchema>;
