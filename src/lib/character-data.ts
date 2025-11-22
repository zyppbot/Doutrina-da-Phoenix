import type { Character } from './types';

export const initialCharacterData: Character = {
  name: '',
  level: 1,
  despair: [false, false, false, false],
  feats: [true, true, true],
  attributes: {
    'Força': { value: 0, skills: [] },
    'Agilidade': { value: 0, skills: [] },
    'Vigor': { value: 0, skills: [] },
    'Sabedoria': { value: 0, skills: [] },
    'Inteligência': { value: 0, skills: [] },
    'Carisma': { value: 0, skills: [] },
    'Vontade': { value: 0, skills: [] },
    'Foco': { value: 0, skills: [] },
    'Arcanismo': { value: 0, skills: [] },
  },
  inventory: {
    gold: 0,
    items: [],
  },
  spells: [],
  dcMod: 0,
  vitalityMod: 0,
  energyMod: 0,
  currentVitality: -1, // Will be initialized based on max
  currentEnergy: -1,   // Will be initialized based on max
  customSculptureMaterials: {},
  customOrigamiPapers: {},
  customCraftingPieces: {},
  customCraftingTechniques: {},
  customCraftingMaterials: {},
};
