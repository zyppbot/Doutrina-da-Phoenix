
import { z } from 'zod';

export const spiritualTraditions = {
    "Caminho da Chama Interior": {
        philosophy: "O verdadeiro poder vem de dentro; mortificação do corpo libera o espírito.",
        damage: 0, range: 1, effectChance: 50, energyCost: 40, castingSpeed: 3,
        perfectAffinities: [{ element: 'Espírito', bonus: 65 }, { element: 'Vida', bonus: 50 }],
        secondaryAffinities: [{ element: 'Fogo', bonus: 35 }, { element: 'Luz', bonus: 30 }],
        incompatibilities: [{ element: 'Morte', penalty: 60 }, { element: 'Trevas', penalty: 50 }]
    },
    "Caminho da Lua": {
        philosophy: "A lua governa marés, emoções, sonhos e o mundo espiritual; reflexão ao invés de emissão.",
        damage: 0, range: 3, effectChance: 40, energyCost: 30, castingSpeed: 1,
        perfectAffinities: [{ element: 'Água', bonus: 50 }, { element: 'Espírito', bonus: 45 }],
        secondaryAffinities: [{ element: 'Trevas', bonus: 25 }, { element: 'Gelo', bonus: 20 }],
        incompatibilities: [{ element: 'Fogo', penalty: 40 }, { element: 'Metal', penalty: 30 }]
    },
    "Caminho da Serpente": {
        philosophy: "Serpentes são guardiãs da terra e seus segredos; veneno é medicina; metamorfose é sagrada.",
        damage: 3, range: 1, effectChance: 60, energyCost: 15, castingSpeed: 0,
        perfectAffinities: [{ element: 'Morte', bonus: 60 }, { element: 'Madeira', bonus: 50 }],
        secondaryAffinities: [{ element: 'Terra', bonus: 40 }, { element: 'Água', bonus: 35 }],
        incompatibilities: [{ element: 'Luz', penalty: 45 }, { element: 'Fogo', penalty: 40 }]
    },
    "Caminho das Estrelas": {
        philosophy: "Estrelas são olhos dos deuses; destino está escrito nos céus; astrologia é verdade.",
        damage: 2, range: 3, effectChance: 45, energyCost: 20, castingSpeed: 1,
        perfectAffinities: [{ element: 'Luz', bonus: 55 }, { element: 'Espírito', bonus: 50 }],
        secondaryAffinities: [{ element: 'Ar', bonus: 35 }, { element: 'Fogo', bonus: 30 }],
        incompatibilities: [{ element: 'Terra', penalty: 40 }, { element: 'Trevas', penalty: 35 }]
    },
    "Caminho das Montanhas": {
        philosophy: "Montanhas são ossos do mundo, imutáveis e eternas; força através da imobilidade.",
        damage: 3, range: 0, effectChance: 15, energyCost: 20, castingSpeed: 2,
        perfectAffinities: [{ element: 'Terra', bonus: 55 }, { element: 'Metal', bonus: 45 }],
        secondaryAffinities: [{ element: 'Madeira', bonus: 30 }, { element: 'Gelo', bonus: 25 }],
        incompatibilities: [{ element: 'Ar', penalty: 45 }, { element: 'Elétrico', penalty: 35 }]
    },
    "Caminho do Dragão Celestial": {
        philosophy: "Dragões são manifestações do divino; o imperador é dragão terreno; hierarquia cósmica.",
        damage: 4, range: 1, effectChance: 20, energyCost: 10, castingSpeed: -1,
        perfectAffinities: [], // Universal affinity
        secondaryAffinities: [],
        incompatibilities: []
    },
    "Caminho do Equilíbrio": {
        philosophy: "Todas as coisas existem em pares opostos; harmonia vem do equilíbrio, não da vitória.",
        damage: 2, range: 2, effectChance: 35, energyCost: 30, castingSpeed: 0,
        perfectAffinities: [], // Special case handled in logic
        secondaryAffinities: [],
        incompatibilities: []
    },
    "Caminho do Sol": {
        philosophy: "O sol é fonte de toda vida, luz que afasta trevas, ciclo eterno de morte e renascimento.",
        damage: 2, range: 2, effectChance: 20, energyCost: 15, castingSpeed: 0,
        perfectAffinities: [{ element: 'Luz', bonus: 50 }, { element: 'Fogo', bonus: 40 }],
        secondaryAffinities: [{ element: 'Vida', bonus: 30 }, { element: 'Ar', bonus: 20 }],
        incompatibilities: [{ element: 'Trevas', penalty: 50 }, { element: 'Morte', penalty: 40 }]
    },
    "Caminho do Vento": {
        philosophy: "O vento é o hálito do mundo, liberdade absoluta, mudança constante.",
        damage: 1, range: 4, effectChance: 25, energyCost: 35, castingSpeed: -2,
        perfectAffinities: [{ element: 'Ar', bonus: 60 }, { element: 'Elétrico', bonus: 40 }],
        secondaryAffinities: [{ element: 'Espírito', bonus: 30 }, { element: 'Luz', bonus: 20 }],
        incompatibilities: [{ element: 'Terra', penalty: 50 }, { element: 'Metal', penalty: 40 }]
    },
    "Caminho dos Ancestrais": {
        philosophy: "Os mortos não partem, mas vigiam e protegem; honra aos antepassados traz poder.",
        damage: 1, range: 2, effectChance: 30, energyCost: 25, castingSpeed: 1,
        perfectAffinities: [{ element: 'Espírito', bonus: 55 }, { element: 'Trevas', bonus: 40 }],
        secondaryAffinities: [{ element: 'Morte', bonus: 35 }, { element: 'Vida', bonus: 25 }],
        incompatibilities: []
    },
};

export const prayerTypes = {
    "Bênção": { damage: -2, range: 2, effectChance: 30, energyCost: 25, castingSpeed: 1, isHealing: true },
    "Consagração": { damage: 0, range: -1, effectChance: 35, energyCost: 30, castingSpeed: 3, isHealing: false },
    "Exorcismo": { damage: 5, range: 0, effectChance: 40, energyCost: -15, castingSpeed: -1, isHealing: false },
    "Invocação": { damage: 3, range: 1, effectChance: 15, energyCost: -10, castingSpeed: 1, isHealing: false },
    "Maldição": { damage: 4, range: 3, effectChance: 50, energyCost: -20, castingSpeed: 2, isHealing: false },
    "Pacto": { damage: 0, range: 1, effectChance: 60, energyCost: 0, castingSpeed: 4, isHealing: false }, // Special cost
    "Revelação": { damage: -3, range: 4, effectChance: 40, energyCost: 20, castingSpeed: 2, isHealing: false },
    "Súplica": { damage: 1, range: 2, effectChance: 25, energyCost: 20, castingSpeed: 2, isHealing: false }, // 60% chance to heal
};

export const regionalFaithLevels = {
    "Fé Absoluta": { range: "91-100%", multiplier: 3.0 },
    "Fé Comum": { range: "31-50%", multiplier: 1.0 },
    "Fé Dominante": { range: "71-90%", multiplier: 2.0 },
    "Fé Inexistente": { range: "0-5%", multiplier: 0.1 },
    "Fé Majoritária": { range: "51-70%", multiplier: 1.5 },
    "Fé Minoritária": { range: "6-15%", multiplier: 0.3 },
    "Fé Presente": { range: "16-30%", multiplier: 0.6 },
};

export type SpiritualTraditionName = keyof typeof spiritualTraditions;
export type RegionalFaithLevelName = keyof typeof regionalFaithLevels;
export type PrayerTypeName = keyof typeof prayerTypes;


export const AnalyzePrayerInputSchema = z.object({
  prayerText: z.string().describe('O texto da oração escrito pelo jogador.'),
});

export type AnalyzePrayerInput = z.infer<typeof AnalyzePrayerInputSchema>;

export const AnalyzePrayerOutputSchema = z.object({
    prayerType: z.string().describe('O tipo de oração que a IA inferiu do texto (e.g., "Invocação", "Súplica").'),
});

export type AnalyzePrayerOutput = z.infer<typeof AnalyzePrayerOutputSchema>;
export type PrayerAnalysis = AnalyzePrayerOutput;
