import { z } from 'zod';

export const danceStyles = {
    "Ballet Clássico": {
        philosophy: "Perfeição técnica, leveza etérea, contar histórias através de movimento refinado, beleza idealizada, controle absoluto",
        damage: 1, range: 3, effectChance: 30, energyCost: 30, castingSpeed: 2,
        perfectAffinity: { element: 'Ar', bonus: 45 },
        secondaryAffinities: [{ element: 'Luz', bonus: 35 }, { element: 'Água', bonus: 30 }, { element: 'Gelo', bonus: 25 }],
        incompatibilities: [{ element: 'Terra', penalty: 25 }, { element: 'Morte', penalty: 30 }],
    },
    "Break Dance": {
        philosophy: "Expressão urbana, desafio, criatividade, defying gravity, impossível se torna possível, arte da rua",
        damage: 3, range: 1, effectChance: 20, energyCost: 5, castingSpeed: -1,
        perfectAffinity: { element: 'Ar', bonus: 40 },
        secondaryAffinities: [{ element: 'Fogo', bonus: 30 }, { element: 'Elétrico', bonus: 25 }, { element: 'Terra', bonus: 20 }],
        incompatibilities: [{ element: 'Vida', penalty: 10 }, { element: 'Luz', penalty: 10 }],
    },
    "Capoeira": {
        philosophy: "(como dança pura) Jogo, liberdade, comunidade, roda, ginga, malícia",
        damage: 1, range: 3, effectChance: 25, energyCost: 20, castingSpeed: -1,
        perfectAffinity: { element: 'Ar', bonus: 45 },
        secondaryAffinities: [{ element: 'Fogo', bonus: 30 }, { element: 'Vida', bonus: 25 }, { element: 'Terra', bonus: 20 }],
        incompatibilities: [{ element: 'Metal', penalty: 25 }, { element: 'Morte', penalty: 20 }],
    },
    "Dança Africana": {
        philosophy: "Conexão com a terra, celebração comunitária, ritmo como vida, movimento total do corpo, alegria contagiante",
        damage: 2, range: 2, effectChance: 25, energyCost: 20, castingSpeed: 0,
        perfectAffinity: { element: 'Terra', bonus: 40 },
        secondaryAffinities: [{ element: 'Vida', bonus: 35 }, { element: 'Fogo', bonus: 30 }, { element: 'Ar', bonus: 20 }],
        incompatibilities: [{ element: 'Morte', penalty: 15 }],
    },
    "Dança Balinesa": {
        philosophy: "Contar histórias divinas através do movimento, cada gesto tem significado sagrado, beleza como oferenda aos deuses",
        damage: 1, range: 2, effectChance: 30, energyCost: 20, castingSpeed: 1,
        perfectAffinity: { element: 'Luz', bonus: 40 },
        secondaryAffinities: [{ element: 'Espírito', bonus: 35 }, { element: 'Fogo', bonus: 25 }, { element: 'Ar', bonus: 20 }],
        incompatibilities: [{ element: 'Trevas', penalty: 25 }],
    },
    "Dança Contemporânea": {
        philosophy: "Quebra de regras, expressão emocional crua, movimento natural, exploração de gravidade, contração e release",
        damage: 2, range: 2, effectChance: 25, energyCost: 20, castingSpeed: 0,
        perfectAffinity: { element: 'Água', bonus: 40 },
        secondaryAffinities: [{ element: 'Ar', bonus: 30 }, { element: 'Espírito', bonus: 30 }, { element: 'Vida', bonus: 25 }],
        incompatibilities: [{ element: 'Metal', penalty: 20 }],
    },
    "Dança do Ventre": {
        philosophy: "Celebração do feminino divino, fertilidade, criação, sensualidade sagrada, conexão com ciclos naturais",
        damage: 0, range: 2, effectChance: 25, energyCost: 30, castingSpeed: 0,
        perfectAffinity: { element: 'Vida', bonus: 40 },
        secondaryAffinities: [{ element: 'Água', bonus: 35 }, { element: 'Fogo', bonus: 25 }, { element: 'Luz', bonus: 20 }],
        incompatibilities: [{ element: 'Morte', penalty: 35 }],
    },
    "Dança dos Xamãs": {
        philosophy: "Conexão com espíritos ancestrais, natureza e animais totêmicos, cura através do movimento sagrado",
        damage: 2, range: 2, effectChance: 35, energyCost: 25, castingSpeed: 1,
        perfectAffinity: { element: 'Espírito', bonus: 45 },
        secondaryAffinities: [{ element: 'Terra', bonus: 35 }, { element: 'Madeira', bonus: 30 }, { element: 'Vida', bonus: 25 }, { element: 'Ar', bonus: 20 }],
        incompatibilities: [{ element: 'Metal', penalty: 20 }],
    },
    "Dança Irlandesa": {
        philosophy: "Disciplina, precisão, comunidade, alegria comedida, trabalho de pés virtuoso, tronco imóvel como desafio",
        damage: 2, range: 1, effectChance: 20, energyCost: 25, castingSpeed: -2,
        perfectAffinity: { element: 'Terra', bonus: 40 },
        secondaryAffinities: [{ element: 'Ar', bonus: 25 }, { element: 'Madeira', bonus: 20 }],
        incompatibilities: [],
    },
    "Dança Moderna": {
        philosophy: "Movimento como linguagem, respiração como base, contração e release, exploração da condição humana",
        damage: 1, range: 2, effectChance: 30, energyCost: 25, castingSpeed: 1,
        perfectAffinity: { element: 'Espírito', bonus: 40 },
        secondaryAffinities: [{ element: 'Ar', bonus: 35 }, { element: 'Água', bonus: 30 }, { element: 'Vida', bonus: 25 }],
        incompatibilities: [{ element: 'Metal', penalty: 20 }],
    },
    "Dança Sufi": {
        philosophy: "União com o divino através do giro, o corpo como ponte entre céu e terra, transcendência pelo movimento circular",
        damage: 0, range: 3, effectChance: 40, energyCost: 35, castingSpeed: 2,
        perfectAffinity: { element: 'Espírito', bonus: 45 },
        secondaryAffinities: [{ element: 'Ar', bonus: 35 }, { element: 'Luz', bonus: 30 }, { element: 'Vida', bonus: 25 }],
        incompatibilities: [{ element: 'Morte', penalty: 30 }, { element: 'Trevas', penalty: 25 }],
    },
    "Flamenco": {
        philosophy: "Expressão de paixão intensa, dor e alegria entrelaçadas, orgulho, desafio, duende (espírito interior ardente)",
        damage: 3, range: 1, effectChance: 15, energyCost: 10, castingSpeed: -1,
        perfectAffinity: { element: 'Fogo', bonus: 40 },
        secondaryAffinities: [{ element: 'Terra', bonus: 30 }, { element: 'Ar', bonus: 20 }, { element: 'Espírito', bonus: 15 }],
        incompatibilities: [{ element: 'Água', penalty: 20 }, { element: 'Gelo', penalty: 30 }],
    },
    "Hip-Hop Dance": {
        philosophy: "Groove, estilo individual, battle, cypher, expressão da cultura urbana, autenticidade",
        damage: 2, range: 1, effectChance: 15, energyCost: 15, castingSpeed: -1,
        perfectAffinity: { element: 'Elétrico', bonus: 40 },
        secondaryAffinities: [{ element: 'Fogo', bonus: 30 }, { element: 'Ar', bonus: 25 }, { element: 'Terra', bonus: 20 }],
        incompatibilities: [{ element: 'Luz', penalty: 10 }],
    },
    "Hula": {
        philosophy: "Contar histórias da natureza, honrar deuses e ancestrais, fluir como as ondas, suavidade e graça, aloha (amor universal)",
        damage: 0, range: 3, effectChance: 30, energyCost: 30, castingSpeed: 1,
        perfectAffinity: { element: 'Água', bonus: 45 },
        secondaryAffinities: [{ element: 'Ar', bonus: 35 }, { element: 'Vida', bonus: 30 }, { element: 'Luz', bonus: 25 }],
        incompatibilities: [{ element: 'Fogo', penalty: 15 }],
    },
    "Jazz Dance": {
        philosophy: "Energia contagiante, isolamentos precisos, síncope rítmica, estilo e personalidade, performance extrovertida",
        damage: 2, range: 2, effectChance: 20, energyCost: 15, castingSpeed: -1,
        perfectAffinity: { element: 'Elétrico', bonus: 40 },
        secondaryAffinities: [{ element: 'Fogo', bonus: 30 }, { element: 'Ar', bonus: 25 }, { element: 'Luz', bonus: 20 }],
        incompatibilities: [{ element: 'Terra', penalty: 15 }],
    },
    "Krumping": {
        philosophy: "Liberação de energia reprimida, expressão de raiva e alegria extremas, spiritual warfare, trance através de movimento intenso",
        damage: 4, range: 1, effectChance: 10, energyCost: -10, castingSpeed: -2,
        perfectAffinity: { element: 'Fogo', bonus: 45 },
        secondaryAffinities: [{ element: 'Elétrico', bonus: 35 }, { element: 'Terra', bonus: 25 }, { element: 'Morte', bonus: 20 }],
        incompatibilities: [{ element: 'Água', penalty: 25 }, { element: 'Luz', penalty: 20 }],
    },
    "Parkour Dance": {
        philosophy: "Fluxo através do ambiente, eficiência extrema, beleza no movimento funcional, superação de obstáculos com graça",
        damage: 2, range: 3, effectChance: 15, energyCost: 25, castingSpeed: -2,
        perfectAffinity: { element: 'Ar', bonus: 45 },
        secondaryAffinities: [{ element: 'Terra', bonus: 25 }, { element: 'Madeira', bonus: 20 }],
        incompatibilities: [{ element: 'Água', penalty: 15 }],
    },
    "Pole Dance": {
        philosophy: "Força e graça combinadas, desafio à gravidade vertical, beleza em movimento impossível, controle corporal absoluto",
        damage: 1, range: 2, effectChance: 25, energyCost: 15, castingSpeed: 1,
        perfectAffinity: { element: 'Metal', bonus: 40 },
        secondaryAffinities: [{ element: 'Ar', bonus: 30 }, { element: 'Fogo', bonus: 25 }, { element: 'Água', bonus: 20 }],
        incompatibilities: [{ element: 'Terra', penalty: 20 }],
    },
    "Salsa": {
        philosophy: "Alegria contagiante, ritmo afro-caribenho, conexão festiva, improvisação social, energia comunitária",
        damage: 1, range: 2, effectChance: 20, energyCost: 25, castingSpeed: -1,
        perfectAffinity: { element: 'Fogo', bonus: 40 },
        secondaryAffinities: [{ element: 'Vida', bonus: 35 }, { element: 'Ar', bonus: 30 }, { element: 'Luz', bonus: 25 }],
        incompatibilities: [{ element: 'Morte', penalty: 30 }, { element: 'Gelo', penalty: 25 }],
    },
    "Swing": {
        philosophy: "Energia vintage, improvisação jazzy, bounce alegre, conexão lúdica, era do swing",
        damage: 2, range: 2, effectChance: 20, energyCost: 20, castingSpeed: -1,
        perfectAffinity: { element: 'Ar', bonus: 40 },
        secondaryAffinities: [{ element: 'Fogo', bonus: 30 }, { element: 'Elétrico', bonus: 25 }, { element: 'Vida', bonus: 25 }],
        incompatibilities: [{ element: 'Terra', penalty: 15 }],
    },
    "Tango Argentino": {
        philosophy: "Paixão contida, tensão e release, liderança e resposta, comunicação não-verbal profunda, abraço íntimo",
        damage: 2, range: 2, effectChance: 25, energyCost: 20, castingSpeed: 1,
        perfectAffinity: { element: 'Fogo', bonus: 40 },
        secondaryAffinities: [{ element: 'Espírito', bonus: 30 }, { element: 'Trevas', bonus: 25 }, { element: 'Vida', bonus: 20 }],
        incompatibilities: [{ element: 'Ar', penalty: 15 }],
    },
    "Twerk": {
        philosophy: "Celebração do corpo, poder feminino, ritmo afro-diaspórico, alegria e sensualidade, movimento de quadril isolado",
        damage: 2, range: 1, effectChance: 20, energyCost: 15, castingSpeed: -1,
        perfectAffinity: { element: 'Terra', bonus: 40 },
        secondaryAffinities: [{ element: 'Fogo', bonus: 35 }, { element: 'Vida', bonus: 30 }, { element: 'Água', bonus: 25 }],
        incompatibilities: [{ element: 'Ar', penalty: 20 }],
    },
    "Valsa Vienense": {
        philosophy: "Elegância aristocrática, rotação contínua, leveza etérea, romance clássico, fluxo infinito",
        damage: 0, range: 3, effectChance: 30, energyCost: 35, castingSpeed: 1,
        perfectAffinity: { element: 'Ar', bonus: 45 },
        secondaryAffinities: [{ element: 'Luz', bonus: 35 }, { element: 'Água', bonus: 30 }, { element: 'Gelo', bonus: 25 }],
        incompatibilities: [{ element: 'Terra', penalty: 25 }, { element: 'Fogo', penalty: 20 }],
    },
    "Vogue": {
        philosophy: "Moda como movimento, fierceness (atitude feroz), poses de modelo, geometric perfection, performance e drama",
        damage: 1, range: 2, effectChance: 25, energyCost: 20, castingSpeed: 0,
        perfectAffinity: { element: 'Luz', bonus: 40 },
        secondaryAffinities: [{ element: 'Ar', bonus: 30 }, { element: 'Fogo', bonus: 25 }, { element: 'Espírito', bonus: 20 }],
        incompatibilities: [{ element: 'Terra', penalty: 20 }],
    },
};

export const danceSteps = {
    "Giro/Spin": { damage: 1, range: 1, effectChance: 5, castingSpeed: 0.2 },
    "Isolamento": { damage: 0.5, range: 0.5, effectChance: 10, castingSpeed: 0 },
    "Ondulação/Wave": { damage: 0.5, range: 1.5, effectChance: 8, castingSpeed: 0 },
    "Passo Simples": { damage: 0.5, range: 0, effectChance: 2, castingSpeed: -0.1 },
    "Pisada Forte/Stomp": { damage: 1.5, range: 0, effectChance: 5, castingSpeed: -0.1 },
    "Pose/Freeze": { damage: 0, range: 1, effectChance: 15, castingSpeed: 0.5 },
    "Queda/Drop": { damage: 2, range: 0, effectChance: 8, castingSpeed: -0.2 },
    "Salto/Leap": { damage: 1.5, range: 2, effectChance: 3, castingSpeed: 0.3 },
};

export const spatialPatterns = {
    "Caótico/Improvisado": { damage: 0, range: 0, effectChance: 15, special: "Totalmente imprevisível." }, // Damage and range are random
    "Círculo Perfeito": { damage: 10, range: 2, effectChance: 20, special: "Cria zona persistente (3 turnos)." },
    "Espiral Crescente": { damage: 15, range: 2, effectChance: 25, special: "Poder acumula com cada rotação (+10% por volta)." },
    "Espiral Decrescente": { damage: 25, range: 0, effectChance: 30, special: "Concentração extrema (chance de crítico +20%)." },
    "Estrela": { damage: 10, range: 3, effectChance: 35, special: "Ataque em todas direções simultaneamente." },
    "Figura-8": { damage: 5, range: 1, effectChance: 20, special: "Ciclo infinito (pode manter feitiço ativo com custo reduzido)." },
    "Linha Reta": { damage: 20, range: 3, effectChance: 10, special: "Perfuração (ignora 25% de defesa)." },
    "Mandala Complexa": { damage: 20, range: 2, effectChance: 40, special: "Selo mágico (área afetada permanentemente por 1 hora)." },
    "Ondulação/Serpentina": { damage: 5, range: 2, effectChance: 25, special: "Contorna obstáculos." },
    "Ziguezague": { damage: 15, range: 1, effectChance: 15, special: "Múltiplos alvos (pode atingir até 3 alvos)." },
};

export const AnalyzeDanceInputSchema = z.object({
  styles: z.array(z.string()).describe('A lista de estilos de dança escolhidos pelo jogador.'),
  steps: z.array(z.string()).describe('A sequência ordenada de passos de dança executados.'),
  pattern: z.string().describe('O padrão espacial traçado pela dança.'),
  elements: z.array(z.string()).describe('A lista de elementos mágicos escolhidos.'),
  playerLevel: z.number().describe('O nível do personagem do jogador.'),
});

export type AnalyzeDanceInput = z.infer<typeof AnalyzeDanceInputSchema>;

const FinalDanceAttributesSchema = z.object({
    form: z.string(),
    damage: z.number(),
    range: z.number(),
    effectChance: z.number(),
    energyCost: z.number(),
    castingSpeed: z.number(),
    isHealing: z.boolean(),
});

export const AnalyzeDanceOutputSchema = z.object({
    danceAnalysis: z.string(),
    finalAttributes: FinalDanceAttributesSchema,
});

export type AnalyzeDanceOutput = z.infer<typeof AnalyzeDanceOutputSchema>;
export type DanceAnalysis = AnalyzeDanceOutput;

export type DanceStyleName = keyof typeof danceStyles;
export type DanceStepName = keyof typeof danceSteps;
export type SpatialPatternName = keyof typeof spatialPatterns;
