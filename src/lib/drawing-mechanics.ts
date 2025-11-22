
import { z } from 'zod';

export const drawingShapeModifiers = {
    'Círculo': {
        form: 'Esfera ou orbe flutuante',
        damage: 0,
        range: 2,
        effectChanceBonus: 25,
        energyCostReduction: 10,
        castSpeed: 1,
        theme: 'Completude, proteção, ciclos, harmonia',
    },
    'Quadrado': {
        form: 'Bloco sólido ou projeção planar',
        damage: 2,
        range: 0,
        effectChanceBonus: 5,
        energyCostReduction: 15,
        castSpeed: -1,
        theme: 'Estabilidade, estrutura, ordem, fundação',
    },
    'Triângulo': {
        form: 'Cone ou lança perfurante',
        damage: 3,
        range: 1,
        effectChanceBonus: -10,
        energyCostReduction: -5,
        castSpeed: 0,
        theme: 'Direcionamento, foco, agressão, perfuração',
    },
    'Retângulo': {
        form: 'Barreira ou parede dimensional',
        damage: 1,
        range: -1,
        effectChanceBonus: 15,
        energyCostReduction: 20,
        castSpeed: -2,
        theme: 'Extensão, bloqueio, separação, limite',
    },
    'Pentágono': {
        form: 'Prisma de cinco faces',
        damage: 2,
        range: 1,
        effectChanceBonus: 30,
        energyCostReduction: -15,
        castSpeed: 0,
        theme: 'Equilíbrio natural, humanidade, os cinco elementos clássicos',
    },
    'Pentagrama': {
        form: 'Rajada estelar multidirecional',
        damage: 4,
        range: 0,
        effectChanceBonus: 40,
        energyCostReduction: -25,
        castSpeed: -1,
        theme: 'Invocação, poder místico, proteção arcana, ritualismo',
    },
    'Hexágono': {
        form: 'Construção cristalina ou malha hexagonal',
        damage: 1,
        range: 2,
        effectChanceBonus: 20,
        energyCostReduction: 25,
        castSpeed: -1,
        theme: 'Perfeição natural, estrutura molecular, eficiência',
    },
    'Hexagrama': {
        form: 'Selo de contenção ou aprisionamento',
        damage: -1,
        range: 1,
        effectChanceBonus: 55,
        energyCostReduction: 5,
        castSpeed: -2,
        theme: 'Dualidade, equilíbrio de opostos, selamento',
    },
    'Espiral': {
        form: 'Vórtice ou redemoinho',
        damage: 2,
        range: 1,
        effectChanceBonus: 10,
        energyCostReduction: -10,
        castSpeed: 2,
        theme: 'Crescimento, evolução, absorção, movimento contínuo',
    },
    'Linha Reta': {
        form: 'Raio ou feixe linear',
        damage: 3,
        range: 3,
        effectChanceBonus: -20,
        energyCostReduction: 15,
        castSpeed: 1,
        theme: 'Precisão, velocidade, simplicidade, clareza',
    },
    'Losango': {
        form: 'Projeção angular refletida',
        damage: 1,
        range: 2,
        effectChanceBonus: 18,
        energyCostReduction: 8,
        castSpeed: 0,
        theme: 'Reflexão, duplicação, espelhamento',
    },
    'Elipse': { // Also Oval
        form: 'Onda pulsante ou campo elíptico',
        damage: 0,
        range: 1,
        effectChanceBonus: 28,
        energyCostReduction: 18,
        castSpeed: 0,
        theme: 'Movimento orbital, atração, campo gravitacional',
    },
    'Cruz': {
        form: 'Intersecção perpendicular de energias',
        damage: 2, // or transforms into healing
        range: 0,
        effectChanceBonus: 35,
        energyCostReduction: 12,
        castSpeed: -1,
        theme: 'Interseção, cura, sacrifício, equilíbrio cardinal',
    },
    'Irregular': { // Also Organic
        form: 'Manifestação caótica ou orgânica',
        damage: 0, // Placeholder, will be random
        range: 0, // Placeholder, will be random
        effectChanceBonus: 45,
        energyCostReduction: -20,
        castSpeed: 1,
        theme: 'Imprevisibilidade, natureza selvagem, caos criativo',
    },
} as const;

export type DrawingShape = keyof typeof drawingShapeModifiers;

const validShapes = Object.keys(drawingShapeModifiers) as [DrawingShape, ...DrawingShape[]];

export const AnalyzeDrawingInputSchema = z.object({
  drawingDataUri: z.string().describe("A user's drawing, as a data URI (PNG format). Expected format: 'data:image/png;base64,<encoded_data>'."),
});

export type AnalyzeDrawingInput = z.infer<typeof AnalyzeDrawingInputSchema>;

export const AnalyzeDrawingOutputSchema = z.object({
  theme: z.string().describe('The overall thematic concept of the drawing (e.g., "Espada", "Osso", "Olho", "Árvore").'),
  shapes: z.array(z.enum(validShapes)).describe('An ordered list of the geometric shapes identified in the drawing, from most to least prominent.'),
});

export type AnalyzeDrawingOutput = z.infer<typeof AnalyzeDrawingOutputSchema>;
