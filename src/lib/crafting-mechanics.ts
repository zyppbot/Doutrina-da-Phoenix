import { z } from 'zod';

export type CraftingPiece = {
    forma: string;
    dano: number;
    alcance: number;
    chanceEfeito: number;
    velocidade: number;
    durabilidade: number;
    custom?: boolean;
};

export type CraftingPieceMap = Record<string, CraftingPiece>;

export type CraftingTechnique = {
    nome: string;
    dano: number;
    durabilidade: number;
    alcance: number;
    chanceEfeito: number;
    custo: number;
    velocidade: number;
    custom?: boolean;
};
export type CraftingTechniqueMap = Record<string, CraftingTechnique>;

export type CraftingMaterial = {
    durabilidade: number;
    dano?: number;
    alcance?: number;
    chanceEfeito?: number;
    custom?: boolean;
    name: string;
};
export type CraftingMaterialMap = Record<string, CraftingMaterial>;


export const craftingPieceTypes: CraftingPieceMap = {
    // Vestíveis Principais
    "Capa/Manto": { forma: "Área protetora ao redor do usuário", dano: 0, alcance: 1, chanceEfeito: 15, velocidade: 1, durabilidade: 0 },
    "Túnica/Vestido": { forma: "Sobre o corpo do usuário (aura envolvente)", dano: 1, alcance: 0, chanceEfeito: 20, velocidade: 0, durabilidade: 0 },
    "Colete": { forma: "Proteção concentrada no centro", dano: 2, alcance: 0, chanceEfeito: 10, velocidade: 1, durabilidade: 2 },
    "Camisa/Blusa": { forma: "Sobre tronco e braços", dano: 0, alcance: 1, chanceEfeito: 15, velocidade: 0, durabilidade: 0 },
    "Armadura Completa de Tecido/Couro": { forma: "Cobertura total do corpo", dano: 2, alcance: 0, chanceEfeito: 10, velocidade: -2, durabilidade: 6 },
    "Conjunto Ritual Completo": { forma: "Múltiplas peças harmônicas", dano: 1, alcance: 1, chanceEfeito: 40, velocidade: -3, durabilidade: 0 },
    // Acessórios
    "Luvas/Manoplas": { forma: "Extensões dos braços/mãos", dano: 3, alcance: 0, chanceEfeito: 25, velocidade: 2, durabilidade: 0 },
    "Botas/Sapatos": { forma: "Extensões dos pés/pernas", dano: 2, alcance: 1, chanceEfeito: 15, velocidade: 0, durabilidade: 0 },
    "Cinto/Faixa": { forma: "Anel ao redor do corpo", dano: 1, alcance: 0, chanceEfeito: 20, velocidade: 1, durabilidade: 0 },
    "Braceletes/Pulseiras": { forma: "Anéis nos pulsos", dano: 1, alcance: 1, chanceEfeito: 30, velocidade: 3, durabilidade: 0 },
    "Chapéu/Capuz": { forma: "Sobre a cabeça", dano: 0, alcance: 1, chanceEfeito: 15, velocidade: 1, durabilidade: 0 },
    "Máscara/Véu": { forma: "Sobre o rosto", dano: 0, alcance: 0, chanceEfeito: 25, velocidade: 2, durabilidade: 0 },
    "Cachecol/Echarpe": { forma: "Envolve pescoço", dano: 0, alcance: 2, chanceEfeito: 15, velocidade: 1, durabilidade: 0 },
    // Itens Utilitários
    "Bolsa/Mochila": { forma: "Container dimensional", dano: 0, alcance: 0, chanceEfeito: 10, velocidade: 0, durabilidade: 0 },
    "Bandeira/Estandarte": { forma: "Área ao redor da bandeira", dano: 1, alcance: 3, chanceEfeito: 30, velocidade: -1, durabilidade: 0 },
    "Tapeçaria/Tapete": { forma: "Área planar", dano: 0, alcance: 2, chanceEfeito: 25, velocidade: -2, durabilidade: 0 },
    "Rede/Corda": { forma: "Linear ou grade", dano: 1, alcance: 2, chanceEfeito: 35, velocidade: 1, durabilidade: 0 },
    "Boneco/Efígie (Vodu)": { forma: "Ligação mística com alvo", dano: 3, alcance: 6, chanceEfeito: 50, velocidade: 0, durabilidade: 0 },
    // Itens Bélicos
    "Adaga": { forma: "Arma de Perfuração", dano: 4, alcance: 0, chanceEfeito: 10, velocidade: 1, durabilidade: 2 },
    "Faca": { forma: "Arma de Corte", dano: 3, alcance: 0, chanceEfeito: 15, velocidade: 1, durabilidade: 1 },
    "Facão": { forma: "Arma de Corte Pesada", dano: 5, alcance: 0, chanceEfeito: 5, velocidade: 0, durabilidade: 3 },
    "Espada": { forma: "Arma de Lâmina Versátil", dano: 6, alcance: 1, chanceEfeito: 10, velocidade: 0, durabilidade: 4 },
    "Naginata": { forma: "Arma de Haste com Lâmina", dano: 7, alcance: 2, chanceEfeito: 10, velocidade: -1, durabilidade: 4 },
    "Machado": { forma: "Arma de Impacto Cortante", dano: 8, alcance: 0, chanceEfeito: 5, velocidade: -1, durabilidade: 5 },
    "Martelo": { forma: "Arma de Esmagamento", dano: 9, alcance: 0, chanceEfeito: 5, velocidade: -2, durabilidade: 6 },
    "Katana": { forma: "Lâmina de Corte Preciso", dano: 7, alcance: 1, chanceEfeito: 20, velocidade: 0, durabilidade: 3 },
    "Bastão": { forma: "Arma de Impacto Contundente", dano: 4, alcance: 1, chanceEfeito: 15, velocidade: 0, durabilidade: 3 },
    "Nunchaku": { forma: "Arma de Corrente Rápida", dano: 5, alcance: 1, chanceEfeito: 20, velocidade: 2, durabilidade: 2 },
    "Arco": { forma: "Arma de Projétil", dano: 6, alcance: 5, chanceEfeito: 10, velocidade: -1, durabilidade: 2 },
    "Besta": { forma: "Arma de Projétil de Alta Potência", dano: 8, alcance: 6, chanceEfeito: 5, velocidade: -2, durabilidade: 3 },
    "Maça": { forma: "Arma de Esmagamento Pontiaguda", dano: 7, alcance: 0, chanceEfeito: 10, velocidade: -1, durabilidade: 5 },
    "Balaclava": { forma: "Sobre o rosto", dano: 0, alcance: 0, chanceEfeito: 25, velocidade: 2, durabilidade: 0 },
    "Dardo": { forma: "Projétil de Arremesso", dano: 3, alcance: 3, chanceEfeito: 20, velocidade: 2, durabilidade: 1 },
    "Lança": { forma: "Arma de Haste Perfurante", dano: 6, alcance: 2, chanceEfeito: 10, velocidade: -1, durabilidade: 3 },
    "Foice": { forma: "Arma de Corte Curva", dano: 5, alcance: 1, chanceEfeito: 15, velocidade: 0, durabilidade: 2 },
    "Kusarigama": { forma: "Corrente com Foice e Peso", dano: 6, alcance: 3, chanceEfeito: 25, velocidade: 0, durabilidade: 3 },
    "Mangual": { forma: "Arma de Corrente com Ponta", dano: 7, alcance: 1, chanceEfeito: 15, velocidade: -1, durabilidade: 4 },
    "Escudo": { forma: "Proteção de Defesa", dano: 2, alcance: 0, chanceEfeito: 5, velocidade: 0, durabilidade: 7 },
};
export type CraftingPieceType = keyof typeof craftingPieceTypes;

export const craftingTechniques: CraftingTechniqueMap = {
    "Bordado": { nome: "Bordado", dano: 2, durabilidade: 1, alcance: 0, chanceEfeito: 35, custo: 5, velocidade: 0 },
    "Costura Manual": { nome: "Costura Manual", dano: 0, durabilidade: 2, alcance: 0, chanceEfeito: 15, custo: 10, velocidade: 0 },
    "Crochê": { nome: "Crochê", dano: 1, durabilidade: 2, alcance: 1, chanceEfeito: 20, custo: 20, velocidade: 0 },
    "Feltro": { nome: "Feltro", dano: 1, durabilidade: 4, alcance: 0, chanceEfeito: 15, custo: 10, velocidade: -2 },
    "Patchwork e Quilting": { nome: "Patchwork e Quilting", dano: 1, durabilidade: 3, alcance: 1, chanceEfeito: 25, custo: 25, velocidade: 0 },
    "Renda e Filet": { nome: "Renda e Filet", dano: -1, durabilidade: 0, alcance: 3, chanceEfeito: 40, custo: 30, velocidade: 2 },
    "Tecelagem": { nome: "Tecelagem", dano: 1, durabilidade: 3, alcance: 0, chanceEfeito: 10, custo: 5, velocidade: -1 },
    "Tinturaria e Estamparia": { nome: "Tinturaria e Estamparia", dano: 0, durabilidade: 0, alcance: 2, chanceEfeito: 30, custo: 15, velocidade: 1 },
    "Trabalho em Couro": { nome: "Trabalho em Couro", dano: 3, durabilidade: 5, alcance: 0, chanceEfeito: 10, custo: 0, velocidade: -1 },
    "Tricô": { nome: "Tricô", dano: 0, durabilidade: 1, alcance: 1, chanceEfeito: 25, custo: 15, velocidade: 1 },
};

export const craftingMaterials: CraftingMaterialMap = {
    "Algodão": { name: "Algodão", durabilidade: 1 },
    "Linho": { name: "Linho", durabilidade: 2, alcance: 1 },
    "Cânhamo": { name: "Cânhamo", durabilidade: 3 },
    "Bambu": { name: "Bambu", durabilidade: 1, chanceEfeito: 10 },
    "Lã (Ovelha)": { name: "Lã (Ovelha)", durabilidade: 2 },
    "Seda": { name: "Seda", durabilidade: 0, chanceEfeito: 25, alcance: 1 },
    "Alpaca": { name: "Alpaca", durabilidade: 3 },
    "Caxemira": { name: "Caxemira", durabilidade: -1, chanceEfeito: 30 },
    "Couro Bovino": { name: "Couro Bovino", durabilidade: 5, dano: 1 },
    "Couro de Cabra": { name: "Couro de Cabra", durabilidade: 3 },
    "Camurça": { name: "Camurça", durabilidade: 2 },
    "Poliéster": { name: "Poliéster", durabilidade: 2, chanceEfeito: -10 },
    "Nylon": { name: "Nylon", durabilidade: 3, chanceEfeito: -10 },
    "Pelo de Unicórnio": { name: "Pelo de Unicórnio", durabilidade: 1, chanceEfeito: 50 },
    "Seda de Aranha Gigante": { name: "Seda de Aranha Gigante", durabilidade: 6, dano: 1 },
    "Escamas de Dragão (tecidas)": { name: "Escamas de Dragão (tecidas)", durabilidade: 8, dano: 5 },
    "Penas de Fênix": { name: "Penas de Fênix", durabilidade: 1, dano: 1 },
    "Algodão das Nuvens": { name: "Algodão das Nuvens", durabilidade: 0, alcance: 3 },
    "Lã do Carneiro Dourado": { name: "Lã do Carneiro Dourado", durabilidade: 2, chanceEfeito: 40 },
};

export const craftingDecorations = {
    "Fios de Ouro": { chanceEfeito: 20 },
    "Fios de Prata": { chanceEfeito: 15 },
    "Fios de Cobre": { chanceEfeito: 10 },
    "Fios de Mithril": { durabilidade: 4, chanceEfeito: 10 },
    "Diamante": { durabilidade: 3, chanceEfeito: 25 },
    "Rubi": { dano: 2 },
    "Safira": { chanceEfeito: 20 },
    "Esmeralda": { chanceEfeito: 15 },
    "Ônix": { chanceEfeito: 10 },
    "Quartzo": { chanceEfeito: 15 },
    "Miçangas": { chanceEfeito: 5 },
    "Lantejoulas": { chanceEfeito: 5, alcance: 1 },
    "Pérolas": { chanceEfeito: 10 },
    "Ossos/Dentes": { dano: 2 },
    "Penas": { alcance: 1 },
};
export type CraftingDecoration = keyof typeof craftingDecorations;

export const craftingActivationModes = [
    "Passivo",
    "Ativo",
    "Reativo",
    "Carga",
] as const;
export type CraftingActivationMode = (typeof craftingActivationModes)[number];

const FinalCraftingAttributesSchema = z.object({
    dano: z.number(),
    durabilidade: z.number(),
    alcance: z.number(),
    chanceDeEfeito: z.number(),
    reducaoDeCusto: z.number(),
    velocidade: z.number(),
    isHealing: z.boolean(),
});

export const AnalyzeCraftingInputSchema = z.object({
  pieceType: z.string(),
  techniques: z.array(z.string()),
  materials: z.array(z.string()),
  activationMode: z.string(),
  binding: z.string(),
  elements: z.array(z.string()),
  playerLevel: z.number(),
  calculatedAttributes: FinalCraftingAttributesSchema,
});
export type AnalyzeCraftingInput = z.infer<typeof AnalyzeCraftingInputSchema>;

export const AnalyzeCraftingOutputSchema = z.object({
    finalAttributes: FinalCraftingAttributesSchema,
    fullDescription: z.string(),
});
export type AnalyzeCraftingOutput = z.infer<typeof AnalyzeCraftingOutputSchema>;
export type CraftingAnalysis = AnalyzeCraftingOutput;


// Schemas for the new crafting piece analysis flow
export const AnalyzeNewCraftingPieceInputSchema = z.object({
  name: z.string().describe("The user's name for the new crafting piece."),
  description: z.string().describe("The user's description of the new piece."),
  existingPieces: z.string().describe('A JSON string of existing pieces to provide context and maintain balance.'),
});
export type AnalyzeNewCraftingPieceInput = z.infer<typeof AnalyzeNewCraftingPieceInputSchema>;

export const AnalyzeNewCraftingPieceOutputSchema = z.object({
  forma: z.string(),
  dano: z.number(),
  durabilidade: z.number(),
  alcance: z.number(),
  chanceEfeito: z.number(),
  velocidade: z.number(),
});
export type AnalyzeNewCraftingPieceOutput = z.infer<typeof AnalyzeNewCraftingPieceOutputSchema>;

// Schemas for the new crafting technique analysis flow
export const AnalyzeNewCraftingTechniqueInputSchema = z.object({
  name: z.string().describe("The user's name for the new crafting technique."),
  description: z.string().describe("The user's description of the new technique."),
  existingTechniques: z.string().describe('A JSON string of existing techniques to provide context and maintain balance.'),
});
export type AnalyzeNewCraftingTechniqueInput = z.infer<typeof AnalyzeNewCraftingTechniqueInputSchema>;

export const AnalyzeNewCraftingTechniqueOutputSchema = z.object({
  dano: z.number(),
  durabilidade: z.number(),
  alcance: z.number(),
  chanceEfeito: z.number(),
  custo: z.number(),
  velocidade: z.number(),
});
export type AnalyzeNewCraftingTechniqueOutput = z.infer<typeof AnalyzeNewCraftingTechniqueOutputSchema>;

// Schemas for the new crafting material analysis flow
export const AnalyzeNewCraftingMaterialInputSchema = z.object({
  name: z.string().describe("The user's name for the new crafting material."),
  description: z.string().describe("The user's description of the new material."),
  existingMaterials: z.string().describe('A JSON string of existing materials to provide context and maintain balance.'),
});
export type AnalyzeNewCraftingMaterialInput = z.infer<typeof AnalyzeNewCraftingMaterialInputSchema>;

export const AnalyzeNewCraftingMaterialOutputSchema = z.object({
  name: z.string(),
  durabilidade: z.number(),
  dano: z.number().optional(),
  alcance: z.number().optional(),
  chanceEfeito: z.number().optional(),
});
export type AnalyzeNewCraftingMaterialOutput = z.infer<typeof AnalyzeNewCraftingMaterialOutputSchema>;
