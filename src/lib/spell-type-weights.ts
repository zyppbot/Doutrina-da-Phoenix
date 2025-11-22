export type SpellType = 'Combate' | 'Restauração' | 'Efeito' | 'Utilidade';

type ElementWeights = {
    combate: number;
    restauracao: number;
    efeito: number;
    utilidade: number;
};

export const elementWeights: Record<string, ElementWeights> = {
    'Fogo': { combate: 3, restauracao: 0, efeito: 1, utilidade: -1 },
    'Água': { combate: -1, restauracao: 2, efeito: 1, utilidade: 0 },
    'Ar': { combate: 1, restauracao: 2, efeito: 1, utilidade: 2 },
    'Terra': { combate: 1, restauracao: -1, efeito: -2, utilidade: 2 },
    'Elétrico': { combate: 2, restauracao: -2, efeito: 2, utilidade: 1 },
    'Gelo': { combate: 0, restauracao: 0, efeito: 3, utilidade: 2 },
    'Madeira': { combate: 2, restauracao: 2, efeito: -4, utilidade: 1 },
    'Metal': { combate: 1, restauracao: -1, efeito: -2, utilidade: 3 },
    'Luz': { combate: 0, restauracao: 2, efeito: 2, utilidade: -1 },
    'Morte': { combate: 2, restauracao: -5, efeito: 3, utilidade: -1 },
    'Trevas': { combate: 2, restauracao: 1, efeito: 4, utilidade: -2 },
    'Vida': { combate: -3, restauracao: 4, efeito: 3, utilidade: 2 },
    'Espírito': { combate: 0, restauracao: 1, efeito: 5, utilidade: 1 },
};

export const artisticStyleWeights: Record<string, ElementWeights> = {
    'Arranjo Herbal': { combate: -4, restauracao: 1, efeito: 2, utilidade: 3 },
    'Arte Marcial': { combate: 6, restauracao: 0, efeito: 2, utilidade: -5 },
    'Artesanato': { combate: 3, restauracao: 2, efeito: 1, utilidade: 3 },
    'Dança': { combate: 2, restauracao: 1, efeito: 4, utilidade: -4 },
    'Desenho': { combate: -1, restauracao: 1, efeito: 3, utilidade: 2 },
    'Escultura': { combate: -3, restauracao: 2, efeito: 5, utilidade: 1 },
    'Gastronomia': { combate: -6, restauracao: 4, efeito: 6, utilidade: -3 },
    'Mudra': { combate: 4, restauracao: -3, efeito: 1, utilidade: 2 },
    'Música': { combate: -2, restauracao: 2, efeito: 3, utilidade: -1 },
    'Oração': { combate: 3, restauracao: 4, efeito: 5, utilidade: -7 },
    'Origami': { combate: -5, restauracao: -5, efeito: 3, utilidade: 6 },
    'Poesia': { combate: 1, restauracao: 2, efeito: 1, utilidade: -3 },
};
