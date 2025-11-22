import { z } from 'zod';
import type { MudraSequenceSlot } from './types';


export const mudras = {
    "Oferenda": {
        form: "Leque à frente do corpo do usuário",
        damage: -1, range: 0, effectChance: 35, energyCost: -10, castingSpeed: 0,
        context: "Reverência, oferecimento, abertura espiritual, devoção"
    },
    "Sabedoria": {
        form: "Sob o corpo do usuário",
        damage: 1, range: -2, effectChance: 35, energyCost: 15, castingSpeed: -1,
        context: "Conhecimento, iluminação, conexão com o divino, clareza mental",
        transformsToHealing: true
    },
    "Consciência": {
        form: "Altera a massa de um corpo/objeto",
        damage: -1, range: 1, effectChance: 20, energyCost: -35, castingSpeed: 0,
        context: "Meditação profunda, transformação, alteração da realidade física"
    },
    "Meditação": {
        form: "Escudo, parede ou construção",
        damage: 1, range: -1, effectChance: -17, energyCost: 12, castingSpeed: -2,
        context: "Proteção, ensinamento, estabelecimento de limites, estrutura"
    },
    "Respiração": {
        form: "Jato em linha",
        damage: 2, range: 1, effectChance: 45, energyCost: -23, castingSpeed: 2,
        context: "Força vital, energia pura, fluxo contínuo, vitalidade"
    },
    "Céu": {
        form: "Área de efeito circular",
        damage: 1, range: 2, effectChance: -23, energyCost: -29, castingSpeed: 0,
        context: "Expansão, éter, o vazio criativo, infinitude"
    },
    "Sol": {
        form: "Sobre um alvo escolhido pelo conjurador",
        damage: 3, range: 0, effectChance: 8, energyCost: -10, castingSpeed: -1,
        context: "Poder radiante, autoridade, foco absoluto, dominação"
    },
    "Montanha": {
        form: "Golpe em alvo único",
        damage: 1, range: -2, effectChance: 33, energyCost: 27, castingSpeed: -1,
        context: "Estabilidade, fundação terrestre, dualidade terra-vida",
        chanceToHeal: 50
    },
    "Rio": {
        form: "Explosão",
        damage: 1, range: 2, effectChance: -55, energyCost: -7, castingSpeed: 2,
        context: "Fluidez, adaptação, transformação constante, dualidade água",
        chanceToInvert: 75
    },
    "Éter": {
        form: "Amorfo",
        damage: 1, range: 1, effectChance: 56, energyCost: -39, castingSpeed: 1,
        context: "Vazio, potencial puro, maleabilidade absoluta, inversão",
        alwaysInverts: true
    },
    "Paciência": {
        form: "Alvo único, teleguiado",
        damage: -4, range: 2, effectChance: 78, energyCost: 4, castingSpeed: -2,
        context: "Persistência, rastreamento, inevitabilidade, liberação gradual"
    },
    "Clareza": {
        form: "Sob múltiplos alvos escolhidos pelo usuário",
        damage: 2, range: 2, effectChance: -17, energyCost: 8, castingSpeed: -1,
        context: "Iluminação suprema, escolha consciente, multifocalização"
    },
    "Destruição": {
        form: "Onda ao redor do usuário",
        damage: 9, range: -1, effectChance: -68, energyCost: -13, castingSpeed: 0,
        context: "Aniquilação, transformação violenta, poder destrutivo absoluto"
    },
    "Lótus": {
        form: "Toque",
        damage: -1, range: -4, effectChance: 73, energyCost: 5, castingSpeed: 2,
        context: "Pureza, despertar, iluminação através do contato, conexão íntima"
    }
};

export type MudraName = keyof typeof mudras;

export const mudraSynergies: Record<string, { partner: MudraName, effect: string, bonus: any }> = {
    "Sabedoria": { partner: "Oferenda", effect: "Aumenta cura em +25%", bonus: { healing: 1.25 }},
    "Meditação": { partner: "Montanha", effect: "Aumenta resistência da construção em +30%", bonus: { durability: 1.3 }},
    "Respiração": { partner: "Sol", effect: "Aumenta velocidade do projétil em +1 conjuração", bonus: { speed: -1 }},
    "Céu": { partner: "Clareza", effect: "Aumenta área de efeito em +1 passo de alcance", bonus: { area: 1 }},
    "Destruição": { partner: "ANY_POSITIVE_DAMAGE", effect: "Adiciona +2 pontos de dano", bonus: { damage: 2 }},
    "Paciência": { partner: "Lótus", effect: "Aumenta chance de efeito em +15%", bonus: { effectChance: 15 }},
    "Éter": { partner: "Rio", effect: "Permite escolher ativamente se inverte ou não o tipo (dano/cura)", bonus: { choiceInvert: true }},
    "Consciência": { partner: "ANY_FORM_MUDRA", effect: "Permite alterar gradualmente a forma durante a conjuração", bonus: { morphingForm: true }},
};

export const mudraFamilies = {
    "Cura": { members: ["Sabedoria", "Oferenda", "Lótus", "Montanha"], bonus: { healing: 1 }, effect: "+1 ponto de cura adicional" },
    "Ataque": { members: ["Destruição", "Sol", "Respiração"], bonus: { damage: 1 }, effect: "+1 ponto de dano adicional" },
    "Defesa": { members: ["Meditação", "Montanha", "Consciência"], bonus: { duration: 1.5 }, effect: "Construções duram +50% mais" },
    "Área": { members: ["Céu", "Clareza", "Destruição"], bonus: { range: 1 }, effect: "+1 passo de alcance adicional" },
    "Precisão": { members: ["Paciência", "Lótus", "Sol"], bonus: { effectChance: 10 }, effect: "+10% chance de efeito adicional" },
};

export const oppositeMudras: [MudraName, MudraName][] = [
    ["Destruição", "Sabedoria"],
    ["Sol", "Lótus"],
    ["Céu", "Montanha"],
    ["Respiração", "Meditação"],
];

const FinalMudraAttributesSchema = z.object({
  damage: z.number(),
  range: z.number(),
  effectChance: z.number(),
  energyCost: z.number(),
  castingSpeed: z.number(),
  form: z.string(),
  isHealing: z.boolean(),
});

export const AnalyzeMudraInputSchema = z.object({
  sequence: z.array(z.object({
    dominant: z.string().nullable(),
    secondary: z.string().nullable()
  })).describe('A sequência de mudras, com posições dominantes e secundárias.'),
  elements: z.array(z.string()).describe('A lista de elementos mágicos escolhidos.'),
  playerLevel: z.number().describe('O nível do personagem do jogador.'),
  finalAttributes: FinalMudraAttributesSchema,
  name: z.string().optional(),
  description: z.string().optional(),
});


export type AnalyzeMudraInput = z.infer<typeof AnalyzeMudraInputSchema>;

export const AnalyzeMudraOutputSchema = z.object({
    name: z.string().describe("O nome do feitiço, baseado na sequência de mudras e elementos."),
    description: z.string().describe("A descrição narrativa e mecânica do feitiço."),
});

export type AnalyzeMudraOutput = z.infer<typeof AnalyzeMudraOutputSchema>;
