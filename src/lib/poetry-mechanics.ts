import { z } from 'zod';

export const AnalyzePoetryInputSchema = z.object({
  poetry: z.string().describe("The user's full poem as a string."),
  verseCount: z.number().describe('The number of verses in the poem.'),
});

const CompetenciesSchema = z.object({
    potency: z.number().describe('Score for Competency I (Potency & Impact), from 0 to 12. Be very rigorous.'),
    range: z.number().describe('Score for Competency II (Range & Breadth), from 0 to 6. Be very rigorous.'),
    precision: z.number().describe('Score for Competency III (Precision of Effects), as a percentage from 0 to 70. Be very rigorous.'),
    efficiency: z.number().describe('Score for Competency IV (Energetic Efficiency), as a percentage from -50 to +50. Be very rigorous.'),
    speed: z.number().describe('Score for Competency V (Speed & Rhythm), from 0 to 5. Be very rigorous.'),
});

export const AnalyzePoetryOutputSchema = z.object({
    theme: z.string().describe("The central theme interpreted from the poem's content (e.g., 'Transformação através da dor', 'Destruição Súbita')."),
    form: z.string().describe("The determined form of the spell based on the poem's content and structure (e.g., 'Raio ou Feixe Linear', 'Explosão ou Onda Expansiva', 'Toque')."),
    competencies: CompetenciesSchema,
    isHealing: z.boolean().describe('Whether the poem\'s theme indicates it should be a healing spell instead of a damaging one.')
});

export type AnalyzePoetryInput = z.infer<typeof AnalyzePoetryInputSchema>;
export type AnalyzePoetryOutput = z.infer<typeof AnalyzePoetryOutputSchema>;


export type PoetryAnalysis = AnalyzePoetryOutput & { verseCount: number };

export const poetryMechanics = {
    baseDamage: 0,
    baseRange: 0,
    baseEffectChance: 0,
    baseEnergyCostReduction: 0,
    baseCastingSpeed: 0,
};

const verseContributionFactors = [
    { maxVerses: 4, factor: 0.25 },
    { maxVerses: 8, factor: 0.20 },
    { maxVerses: 12, factor: 0.15 },
    { maxVerses: 16, factor: 0.12 },
    { maxVerses: 20, factor: 0.10 },
    { maxVerses: 24, factor: 0.08 },
    { maxVerses: 28, factor: 0.06 },
    { maxVerses: 32, factor: 0.05 },
    { maxVerses: 36, factor: 0.04 },
    { maxVerses: 40, factor: 0.03 },
];
const lastFactor = 0.02;

export function calculatePoetryMultiplier(verseCount: number): number {
    let totalContribution = 0;
    let versesAccountedFor = 0;

    for (const range of verseContributionFactors) {
        if (verseCount > versesAccountedFor) {
            const versesInThisRange = Math.min(verseCount - versesAccountedFor, range.maxVerses - versesAccountedFor);
            totalContribution += versesInThisRange * range.factor;
            versesAccountedFor += versesInThisRange;
        } else {
            break;
        }
    }

    if (verseCount > versesAccountedFor) {
        const remainingVerses = verseCount - versesAccountedFor;
        totalContribution += remainingVerses * lastFactor;
    }
    
    return 1 + totalContribution;
}
