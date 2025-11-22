
'use server';

import { generateSpellConcept, type GenerateSpellConceptInput, type GenerateSpellConceptOutput } from '@/ai/flows/generate-spell-concept';
import { analyzeDrawing, type AnalyzeDrawingInput, type AnalyzeDrawingOutput } from '@/ai/flows/analyze-drawing-flow';
import { analyzePoetry, type AnalyzePoetryInput, type AnalyzePoetryOutput } from '@/ai/flows/analyze-poetry-flow';
import { analyzeMusic, type AnalyzeMusicInput, type AnalyzeMusicOutput } from '@/ai/flows/analyze-music-flow';
import { analyzeDance, type AnalyzeDanceInput, type AnalyzeDanceOutput } from '@/ai/flows/analyze-dance-flow';
import { analyzeMartialArts, type AnalyzeMartialArtsInput, type AnalyzeMartialArtsOutput } from '@/ai/flows/analyze-martial-arts-flow';
import { analyzeSculpture, type AnalyzeSculptureInput, type AnalyzeSculptureOutput } from '@/ai/flows/analyze-sculpture-flow';
import { analyzeNewMaterial, type AnalyzeNewMaterialInput, type AnalyzeNewMaterialOutput } from '@/ai/flows/analyze-new-material-flow';
import { analyzePrayer, type AnalyzePrayerInput, type AnalyzePrayerOutput } from '@/ai/flows/analyze-prayer-flow';
import { analyzeMudra, type AnalyzeMudraInput, type AnalyzeMudraOutput } from '@/ai/flows/analyze-mudra-flow';
import { analyzeHerbalArrangement, type AnalyzeHerbalArrangementInput, type AnalyzeHerbalArrangementOutput } from '@/ai/flows/analyze-herbal-arrangement-flow';
import { analyzeGastronomy, type AnalyzeGastronomyInput, type AnalyzeGastronomyOutput } from '@/ai/flows/analyze-gastronomy-flow';
import { analyzeNewOrigamiPaper, type AnalyzeNewOrigamiPaperInput, type AnalyzeNewOrigamiPaperOutput } from '@/ai/flows/analyze-new-origami-paper-flow';
import { analyzeCrafting, type AnalyzeCraftingInput, type AnalyzeCraftingOutput } from '@/ai/flows/analyze-crafting-flow';
import { analyzeNewCraftingPiece, type AnalyzeNewCraftingPieceInput, type AnalyzeNewCraftingPieceOutput } from '@/ai/flows/analyze-new-crafting-piece-flow';
import { analyzeNewCraftingTechnique, type AnalyzeNewCraftingTechniqueInput, type AnalyzeNewCraftingTechniqueOutput } from '@/ai/flows/analyze-new-crafting-technique-flow';
import { analyzeNewCraftingMaterial, type AnalyzeNewCraftingMaterialInput, type AnalyzeNewCraftingMaterialOutput } from '@/ai/flows/analyze-new-crafting-material-flow';


function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === 'object' && error !== null && 'message' in error && typeof (error as any).message === 'string') {
    return (error as any).message;
  }
  if (typeof error === 'string') {
    return error;
  }
  return 'An unknown error occurred.';
}

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function withRetry<T>(
  action: () => Promise<{ success: true; data: T } | { success: false; error: string }>,
  retries = 3,
  delay = 1000
): Promise<{ success: true; data: T } | { success: false; error: string }> {
  let lastError: { success: false; error: string } = { success: false, error: 'An unknown error occurred during retry loop.' };

  for (let i = 0; i < retries; i++) {
    const result = await action();
    if (result.success) {
      return result;
    }

    lastError = result;
    const isOverloaded = result.error.includes('503') || result.error.includes('overloaded');

    if (isOverloaded) {
      console.log(`Attempt ${i + 1} failed due to overload. Retrying in ${delay / 1000}s...`);
      await sleep(delay);
      delay *= 2; // Exponential backoff
    } else {
      // Don't retry on non-transient errors
      return lastError;
    }
  }

  console.error("All retry attempts failed.");
  lastError.error = `O serviço de IA está sobrecarregado. Todas as ${retries} tentativas falharam. Por favor, tente novamente mais tarde. (Erro final: ${lastError.error})`;
  return lastError;
}


export async function createSpellConceptAction(
  input: GenerateSpellConceptInput
): Promise<{ success: true; data: GenerateSpellConceptOutput } | { success: false; error: string }> {
  return withRetry(async () => {
      try {
        const result = await generateSpellConcept(input);
        if (!result.description || !result.name) {
          return { success: false, error: 'A IA falhou em gerar um conceito completo. A descrição ou o nome estão faltando.' };
        }
        return { success: true, data: result };
      } catch (error) {
        console.error('Error generating spell concept:', error);
        return { success: false, error: `Ocorreu um erro ao gerar o conceito da magia: ${getErrorMessage(error)}` };
      }
  });
}

export async function analyzeDrawingAction(
  input: AnalyzeDrawingInput
): Promise<{ success: true; data: AnalyzeDrawingOutput } | { success: false; error: string }> {
    return withRetry(async () => {
      try {
        const result = await analyzeDrawing(input);
         if (!result || !result.theme || !result.shapes) {
          return { success: false, error: 'A resposta da IA está incompleta ou malformada. Faltam os campos "theme" ou "shapes".' };
        }
        return { success: true, data: result };
      } catch (error) {
        console.error('Error analyzing drawing:', error);
        return { success: false, error: `Ocorreu um erro ao analisar o desenho: ${getErrorMessage(error)}` };
      }
  });
}

export async function analyzePoetryAction(
  input: AnalyzePoetryInput
): Promise<{ success: true; data: AnalyzePoetryOutput } | { success: false; error: string }> {
  return withRetry(async () => {
      try {
        const result = await analyzePoetry(input);
         if (!result || !result.theme || !result.form || !result.competencies) {
          return { success: false, error: 'A resposta da IA está incompleta ou malformada. Faltam campos essenciais como "theme", "form" ou "competencies".' };
        }
        return { success: true, data: result };
      } catch (error) {
        console.error('Error analyzing poetry:', error);
        return { success: false, error: `Ocorreu um erro ao analisar o poema: ${getErrorMessage(error)}` };
      }
  });
}

export async function analyzeMusicAction(
  input: AnalyzeMusicInput
): Promise<{ success: true; data: AnalyzeMusicOutput } | { success: false; error: string }> {
  return withRetry(async () => {
      try {
        const result = await analyzeMusic(input);
         if (!result) {
          return { success: false, error: 'A resposta da IA está incompleta ou malformada.' };
        }
        return { success: true, data: result };
      } catch (error) {
        console.error('Error analyzing music:', error);
        return { success: false, error: `Ocorreu um erro ao analisar a música: ${getErrorMessage(error)}` };
      }
  });
}

export async function analyzeDanceAction(
  input: AnalyzeDanceInput
): Promise<{ success: true; data: AnalyzeDanceOutput } | { success: false; error: string }> {
  return withRetry(async () => {
      try {
        const result = await analyzeDance(input);
         if (!result) {
          return { success: false, error: 'A resposta da IA está incompleta ou malformada.' };
        }
        return { success: true, data: result };
      } catch (error) {
        console.error('Error analyzing dance:', error);
        return { success: false, error: `Ocorreu um erro ao analisar a dança: ${getErrorMessage(error)}` };
      }
  });
}

export async function analyzeMartialArtsAction(
  input: AnalyzeMartialArtsInput
): Promise<{ success: true; data: AnalyzeMartialArtsOutput } | { success: false; error: string }> {
  return withRetry(async () => {
      try {
        const result = await analyzeMartialArts(input);
         if (!result) {
          return { success: false, error: 'A resposta da IA está incompleta ou malformada.' };
        }
        return { success: true, data: result };
      } catch (error) {
        console.error('Error analyzing martial arts:', error);
        return { success: false, error: `Ocorreu um erro ao analisar a arte marcial: ${getErrorMessage(error)}` };
      }
  });
}

export async function analyzeSculptureAction(
  input: AnalyzeSculptureInput
): Promise<{ success: true; data: AnalyzeSculptureOutput } | { success: false; error: string }> {
  return withRetry(async () => {
      try {
        const result = await analyzeSculpture(input);
        if (!result || !result.shapeModifiers) {
          return { success: false, error: 'A resposta da IA está incompleta ou malformada.' };
        }
        return { success: true, data: result };
      } catch (error) {
        console.error('Error analyzing sculpture:', error);
        return { success: false, error: `Ocorreu um erro ao analisar a escultura: ${getErrorMessage(error)}` };
      }
  });
}

export async function analyzeNewMaterialAction(
  input: AnalyzeNewMaterialInput
): Promise<{ success: true; data: AnalyzeNewMaterialOutput } | { success: false; error: string }> {
  return withRetry(async () => {
      try {
        const result = await analyzeNewMaterial(input);
        if (!result) {
          return { success: false, error: 'A IA não conseguiu analisar o material.' };
        }
        // Basic validation to ensure the AI returned something sensible
        if (typeof result.quality !== 'number' || typeof result.durability !== 'number' || !result.name) {
           return { success: false, error: 'A resposta da IA está incompleta ou malformada.' };
        }
        return { success: true, data: result };
      } catch (error) {
        console.error('Error analyzing new material:', error);
        return { success: false, error: `Ocorreu um erro ao analisar o novo material: ${getErrorMessage(error)}` };
      }
  });
}

export async function analyzePrayerAction(
  input: AnalyzePrayerInput
): Promise<{ success: true; data: AnalyzePrayerOutput } | { success: false; error: string }> {
  return withRetry(async () => {
      try {
        const result = await analyzePrayer(input);
         if (!result || !result.prayerType) {
          return { success: false, error: 'A resposta da IA está incompleta ou malformada.' };
        }
        return { success: true, data: result };
      } catch (error) {
        console.error('Error analyzing prayer:', error);
        return { success: false, error: `Ocorreu um erro ao analisar a oração: ${getErrorMessage(error)}` };
      }
  });
}

export async function analyzeMudraAction(
  input: AnalyzeMudraInput
): Promise<{ success: true; data: AnalyzeMudraOutput } | { success: false; error: string }> {
  return withRetry(async () => {
      try {
        const result = await analyzeMudra(input);
        if (!result) {
          return { success: false, error: 'A resposta da IA está incompleta ou malformada.' };
        }
        return { success: true, data: result };
      } catch (error) {
        console.error('Error analyzing mudra:', error);
        return { success: false, error: `Ocorreu um erro ao analisar o mudra: ${getErrorMessage(error)}` };
      }
  });
}


export async function analyzeHerbalArrangementAction(
  input: AnalyzeHerbalArrangementInput
): Promise<{ success: true; data: AnalyzeHerbalArrangementOutput } | { success: false; error: string }> {
  return withRetry(async () => {
      try {
        const result = await analyzeHerbalArrangement(input);
        if (!result) {
          return { success: false, error: 'A resposta da IA está incompleta ou malformada.' };
        }
        return { success: true, data: result };
      } catch (error) {
        console.error('Error analyzing herbal arrangement:', error);
        return { success: false, error: `Ocorreu um erro ao analisar o arranjo herbal: ${getErrorMessage(error)}` };
      }
  });
}

export async function analyzeGastronomyAction(
  input: AnalyzeGastronomyInput
): Promise<{ success: true; data: AnalyzeGastronomyOutput } | { success: false; error: string }> {
  return withRetry(async () => {
      try {
        const result = await analyzeGastronomy(input);
        if (!result || !result.finalAttributes || !result.fullDescription) {
          return { success: false, error: 'A resposta da IA está incompleta ou malformada.' };
        }
        return { success: true, data: result };
      } catch (error) {
        console.error('Error analyzing gastronomy:', error);
        return { success: false, error: `Ocorreu um erro ao analisar a receita: ${getErrorMessage(error)}` };
      }
  });
}

export async function analyzeNewOrigamiPaperAction(
  input: AnalyzeNewOrigamiPaperInput
): Promise<{ success: true; data: AnalyzeNewOrigamiPaperOutput } | { success: false; error: string }> {
  return withRetry(async () => {
    try {
      const result = await analyzeNewOrigamiPaper(input);
      if (!result) {
        return { success: false, error: 'A IA não conseguiu analisar o papel.' };
      }
      if (typeof result.damage !== 'number' || typeof result.range !== 'number' || !result.name) {
         return { success: false, error: 'A resposta da IA está incompleta ou malformada.' };
      }
      return { success: true, data: result };
    } catch (error) {
      console.error('Error analyzing new origami paper:', error);
      return { success: false, error: `Ocorreu um erro ao analisar o novo papel de origami: ${getErrorMessage(error)}` };
    }
  });
}

export async function analyzeCraftingAction(
  input: AnalyzeCraftingInput
): Promise<{ success: true; data: AnalyzeCraftingOutput } | { success: false; error: string }> {
  return withRetry(async () => {
    try {
      const result = await analyzeCrafting(input);
      if (!result || !result.fullDescription || !result.finalAttributes) {
        return { success: false, error: 'A IA não conseguiu analisar a peça de artesanato.' };
      }
      return { success: true, data: result };
    } catch (error) {
      console.error('Error analyzing craft:', error);
      return { success: false, error: `Ocorreu um erro ao analisar a peça de artesanato: ${getErrorMessage(error)}` };
    }
  });
}

export async function analyzeNewCraftingPieceAction(
  input: AnalyzeNewCraftingPieceInput
): Promise<{ success: true; data: AnalyzeNewCraftingPieceOutput } | { success: false; error: string }> {
  return withRetry(async () => {
    try {
      const result = await analyzeNewCraftingPiece(input);
      if (!result) {
        return { success: false, error: 'A IA não conseguiu analisar a peça.' };
      }
      if (typeof result.dano !== 'number' || typeof result.durabilidade !== 'number' || !result.forma) {
         return { success: false, error: 'A resposta da IA está incompleta ou malformada.' };
      }
      return { success: true, data: result };
    } catch (error) {
      console.error('Error analyzing new crafting piece:', error);
      return { success: false, error: `Ocorreu um erro ao analisar a nova peça: ${getErrorMessage(error)}` };
    }
  });
}

export async function analyzeNewCraftingTechniqueAction(
  input: AnalyzeNewCraftingTechniqueInput
): Promise<{ success: true; data: AnalyzeNewCraftingTechniqueOutput } | { success: false; error: string }> {
  return withRetry(async () => {
    try {
      const result = await analyzeNewCraftingTechnique(input);
      if (!result) {
        return { success: false, error: 'A IA não conseguiu analisar a técnica.' };
      }
      if (typeof result.dano !== 'number' || typeof result.durabilidade !== 'number' || typeof result.custo !== 'number') {
         return { success: false, error: 'A resposta da IA está incompleta ou malformada.' };
      }
      return { success: true, data: result };
    } catch (error) {
      console.error('Error analyzing new crafting technique:', error);
      return { success: false, error: `Ocorreu um erro ao analisar a nova técnica: ${getErrorMessage(error)}` };
    }
  });
}

export async function analyzeNewCraftingMaterialAction(
  input: AnalyzeNewCraftingMaterialInput
): Promise<{ success: true; data: AnalyzeNewCraftingMaterialOutput } | { success: false; error: string }> {
  return withRetry(async () => {
    try {
      const result = await analyzeNewCraftingMaterial(input);
      if (!result) {
        return { success: false, error: 'A IA não conseguiu analisar o material.' };
      }
      if (typeof result.durabilidade !== 'number' || typeof result.dano !== 'number' || !result.name) {
         return { success: false, error: 'A resposta da IA está incompleta ou malformada.' };
      }
      return { success: true, data: result };
    } catch (error) {
      console.error('Error analyzing new crafting material:', error);
      return { success: false, error: `Ocorreu um erro ao analisar o novo material: ${getErrorMessage(error)}` };
    }
  });
}
