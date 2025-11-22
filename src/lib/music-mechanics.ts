import { z } from 'zod';

export const musicInstruments = {
    'Alaúde/Bandolim': { family: 'Cordas', form: 'Múltiplos alvos escolhidos', damage: 1, range: 2, effectChance: 20, energyCost: 20, castingSpeed: -1 },
    'Assobio': { family: 'Voz e Corpo', form: 'Raio fino e preciso', damage: 0, range: 3, effectChance: 30, energyCost: 35, castingSpeed: -3 },
    'Batida de Pés': { family: 'Voz e Corpo', form: 'Ondas pelo solo', damage: 2, range: 0, effectChance: 5, energyCost: 0, castingSpeed: -1 },
    'Beatbox': { family: 'Voz e Corpo', form: 'Rajadas percussivas', damage: 2, range: 1, effectChance: 10, energyCost: 10, castingSpeed: -1 },
    'Canto Gutural': { family: 'Voz e Corpo', form: 'Múltiplas ondas harmônicas simultâneas', damage: 2, range: 2, effectChance: 20, energyCost: 5, castingSpeed: 1 },
    'Címbalos': { family: 'Percussão', form: 'Explosão instantânea', damage: 5, range: 0, effectChance: -15, energyCost: -25, castingSpeed: -3 },
    'Clarinete': { family: 'Sopros (Madeiras)', form: 'Cone sonoro expansivo', damage: 1, range: 2, effectChance: 20, energyCost: 15, castingSpeed: 0 },
    'Contrabaixo': { family: 'Cordas', form: 'Pulso que se propaga pelo solo', damage: 2, range: 0, effectChance: 5, energyCost: 5, castingSpeed: 0 },
    'Cravo': { family: 'Teclados', form: 'Teia de energia', damage: 1, range: 3, effectChance: 30, energyCost: 25, castingSpeed: -2 },
    'Didgeridoo': { family: 'Sopros Étnicos', form: 'Túnel sonoro', damage: 1, range: 2, effectChance: 30, energyCost: 20, castingSpeed: 2 },
    'Fagote': { family: 'Sopros (Madeiras)', form: 'Onda gravitacional', damage: 1, range: 1, effectChance: 15, energyCost: 10, castingSpeed: 0 },
    'Flauta': { family: 'Sopros (Madeiras)', form: 'Jato linear de ar', damage: 0, range: 4, effectChance: 25, energyCost: 25, castingSpeed: -2 },
    'Flauta de Pã': { family: 'Sopros (Madeiras)', form: 'Múltiplas correntes paralelas', damage: 0, range: 3, effectChance: 35, energyCost: 30, castingSpeed: -1 },
    'Flauta Nativa Americana': { family: 'Sopros Étnicos', form: 'Corrente de ar ancestral', damage: 0, range: 3, effectChance: 40, energyCost: 25, castingSpeed: -1 },
    'Gaita de Foles': { family: 'Sopros Étnicos', form: 'Enxame sonoro', damage: 3, range: 1, effectChance: 5, energyCost: -15, castingSpeed: 1 },
    'Gongo': { family: 'Percussão', form: 'Reverberação expandente', damage: 3, range: 4, effectChance: 15, energyCost: -30, castingSpeed: 2 },
    'Guitarra': { family: 'Cordas', form: 'Explosão sonora', damage: 3, range: 1, effectChance: 10, energyCost: -5, castingSpeed: 2 },
    'Harpa': { family: 'Cordas', form: 'Cascata de múltiplos projéteis', damage: 0, range: 3, effectChance: 30, energyCost: 15, castingSpeed: 0 },
    'Koto': { family: 'Cordas Étnicas', form: 'Jardim de sons', damage: 1, range: 2, effectChance: 30, energyCost: 25, castingSpeed: 0 },
    'Oboé': { family: 'Sopros (Madeiras)', form: 'Perfuração sonora', damage: 2, range: 3, effectChance: 30, energyCost: -10, castingSpeed: 1 },
    'Ocarina': { family: 'Sopros Étnicos', form: 'Esferas flutuantes melódicas', damage: 0, range: 4, effectChance: 35, energyCost: 30, castingSpeed: -2 },
    'Órgão de Tubos': { family: 'Teclados', form: 'Coluna de poder', damage: 4, range: 3, effectChance: 25, energyCost: -35, castingSpeed: 3 },
    'Oud': { family: 'Cordas Étnicas', form: 'Ondas do deserto', damage: 2, range: 2, effectChance: 20, energyCost: 10, castingSpeed: 0 },
    'Palmas': { family: 'Voz e Corpo', form: 'Pulso de impacto', damage: 1, range: 0, effectChance: 5, energyCost: 5, castingSpeed: -2 },
    'Piano': { family: 'Teclados', form: 'Cascata harmônica', damage: 2, range: 2, effectChance: 20, energyCost: 15, castingSpeed: 1 },
    'Saxofone': { family: 'Sopros (Madeiras)', form: 'Explosão de múltiplas ondas', damage: 2, range: 2, effectChance: 15, energyCost: -15, castingSpeed: 1 },
    'Sinos (Carrilhão)': { family: 'Percussão', form: 'Múltiplas esferas flutuantes', damage: 0, range: 3, effectChance: 40, energyCost: 25, castingSpeed: -1 },
    'Sintetizador': { family: 'Teclados', form: 'Amorfa', damage: 2, range: 2, effectChance: 15, energyCost: 10, castingSpeed: 0 },
    'Sitar': { family: 'Cordas Étnicas', form: 'Onda serpentina', damage: 1, range: 3, effectChance: 35, energyCost: 20, castingSpeed: 1 },
    'Tambor Xamânico': { family: 'Percussão', form: 'Vórtice espiritual', damage: 1, range: 2, effectChance: 35, energyCost: 15, castingSpeed: 0 },
    'Tambores (Geral)': { family: 'Percussão', form: 'Pulso rítmico', damage: 2, range: 1, effectChance: 10, energyCost: 10, castingSpeed: -1 },
    'Trombone': { family: 'Sopros (Metais)', form: 'Parede de som deslizante', damage: 2, range: 0, effectChance: 10, energyCost: 5, castingSpeed: 0 },
    'Trompa': { family: 'Sopros (Metais)', form: 'Área circular envolvente', damage: 1, range: 2, effectChance: 25, energyCost: 15, castingSpeed: 0 },
    'Trompete': { family: 'Sopros (Metais)', form: 'Lança sonora', damage: 4, range: 1, effectChance: 5, energyCost: -20, castingSpeed: 2 },
    'Tuba': { family: 'Sopros (Metais)', form: 'Onda de choque', damage: 3, range: -1, effectChance: 5, energyCost: -10, castingSpeed: 1 },
    'Violino': { family: 'Cordas', form: 'Raio ondulante', damage: 2, range: 2, effectChance: 15, energyCost: 5, castingSpeed: 1 },
    'Violoncelo': { family: 'Cordas', form: 'Onda profunda', damage: 1, range: 1, effectChance: 25, energyCost: 10, castingSpeed: -1 },
    'Voz (Canto)': { family: 'Voz e Corpo', form: 'Cone vocal', damage: 1, range: 2, effectChance: 25, energyCost: 15, castingSpeed: 0 },
    'Xilofone/Marimba': { family: 'Percussão', form: 'Chuva de projéteis', damage: 1, range: 3, effectChance: 25, energyCost: 20, castingSpeed: 0 },
};

export type InstrumentName = keyof typeof musicInstruments;

export const AnalyzeMusicInputSchema = z.object({
  instruments: z.array(z.string()).describe('A lista de instrumentos musicais escolhidos pelo jogador.'),
  emotionText: z.string().describe('O texto descritivo do jogador sobre a emoção/atmosfera da música.'),
  playerLevel: z.number().describe('O nível do personagem do jogador.'),
  elements: z.array(z.string()).describe('A lista de elementos mágicos escolhidos.'),
});

export type AnalyzeMusicInput = z.infer<typeof AnalyzeMusicInputSchema>;

const FinalAttributesSchema = z.object({
    form: z.string(),
    damage: z.number(),
    range: z.number(),
    effectChance: z.number(),
    energyCost: z.number(),
    castingSpeed: z.number(),
    isHealing: z.boolean(),
});

export const AnalyzeMusicOutputSchema = z.object({
    instruments: z.array(z.string()),
    dominantEmotion: z.string(),
    emotionAnalysis: z.string(),
    finalAttributes: FinalAttributesSchema,
});

export type AnalyzeMusicOutput = z
.infer<typeof AnalyzeMusicOutputSchema>;

export type MusicAnalysis = AnalyzeMusicOutput;
