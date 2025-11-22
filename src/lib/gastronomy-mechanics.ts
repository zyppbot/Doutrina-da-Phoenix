import { z } from 'zod';
import type { OrigamiPaper } from './origami-mechanics';

export type OrigamiPaperMap = Record<string, OrigamiPaper>;


export const culinaryStyles = {
    "Alta Gastronomia": { philosophy: "Perfeição técnica, apresentação artística.", damage: 2, healing: 2, effectChance: 40, energyCost: 30, prepTime: 25, durationMod: 1.2, perfectAffinity: "Luz" },
    "Alquimia Culinária": { philosophy: "Transformação através da ciência, inovação.", damage: 0, healing: 0, effectChance: 50, energyCost: 20, prepTime: 20, durationMod: 1.0, perfectAffinity: "Espírito" }, // Dano/cura aleatório
    "Cozinha de Campanha": { philosophy: "Praticidade, durabilidade, energia rápida.", damage: 3, healing: 1, effectChance: 20, energyCost: 55, prepTime: -10, durationMod: 0.8, perfectAffinity: "Fogo" },
    "Cozinha Elemental": { philosophy: "Maestria absoluta de um único elemento.", damage: 5, healing: 5, effectChance: 70, energyCost: 60, prepTime: 10, durationMod: 1.3, perfectAffinity: "Único" },
    "Cozinha Exótica (Fugu & Afins)": { philosophy: "O limite entre iguaria e perigo, conhecimento preciso.", damage: 6, healing: 0, effectChance: 45, energyCost: 35, prepTime: 15, durationMod: 2.0, perfectAffinity: "Morte" },
    "Cozinha Medicinal": { philosophy: "Alimento como remédio, equilíbrio dos humores.", damage: -2, healing: 4, effectChance: 35, energyCost: 50, prepTime: 15, durationMod: 1.5, perfectAffinity: "Vida" },
    "Cozinha Ritual": { philosophy: "Alimento como oferenda, comunhão espiritual.", damage: 1, healing: 1, effectChance: 60, energyCost: 45, prepTime: 30, durationMod: 2.0, perfectAffinity: "Espírito" }, // +5 se alinhado
    "Cozinha Rústica": { philosophy: "Simplicidade, ingredientes locais, sabedoria.", damage: 0, healing: 1, effectChance: 15, energyCost: 70, prepTime: -5, durationMod: 1.1, perfectAffinity: "Terra" },
};

export type CulinaryStyleName = keyof typeof culinaryStyles;

export const AnalyzeGastronomyInputSchema = z.object({
  culinaryStyle: z.string().describe("O estilo culinário principal da receita."),
  ingredients: z.string().describe("A lista de ingredientes utilizados na receita."),
  recipe: z.string().describe("O passo a passo da receita, incluindo as técnicas de preparo."),
  elements: z.array(z.string()).describe('A lista de elementos mágicos escolhidos.'),
  playerLevel: z.number().describe('O nível do personagem do jogador.'),
});

export type AnalyzeGastronomyInput = z.infer<typeof AnalyzeGastronomyInputSchema>;

const FinalGastronomyAttributesSchema = z.object({
    damage: z.number().describe("O total de pontos de dano calculados."),
    healing: z.number().describe("O total de pontos de cura calculados."),
    effectChance: z.number().describe("A chance final de aplicar um efeito elemental."),
    duration: z.number().describe("A duração final dos efeitos em horas."),
    portions: z.number().describe("O número de porções que a receita produz."),
    conservation: z.number().describe("O tempo em horas que o prato mantém sua magia."),
});

export const AnalyzeGastronomyOutputSchema = z.object({
    finalAttributes: FinalGastronomyAttributesSchema.describe("Os atributos numéricos finais calculados para o prato."),
    fullDescription: z.string().describe("A descrição completa e detalhada do prato, incluindo nome, aparência, aroma, sabor, textura e efeitos mágicos."),
});

export type AnalyzeGastronomyOutput = z.infer<typeof AnalyzeGastronomyOutputSchema>;
export type GastronomyAnalysis = AnalyzeGastronomyOutput;
