
'use client';

import { useState, useTransition, useMemo, createRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import type { Character, Spell, Item, MudraSequenceSlot, HerbalArrangementMaterial, GastronomyDetails, CraftingDetails, CraftingPiece, CraftingTechnique } from '@/lib/types';
import { ItemWeight } from '@/lib/types';
import { drawingShapeModifiers, type DrawingShape } from '@/lib/drawing-mechanics';
import { poetryMechanics, calculatePoetryMultiplier, type PoetryAnalysis } from '@/lib/poetry-mechanics';
import { musicInstruments, type MusicAnalysis, type InstrumentName } from '@/lib/music-mechanics';
import { danceStyles, danceSteps, spatialPatterns, DanceStyleName, DanceStepName, DanceAnalysis } from '@/lib/dance-mechanics';
import { martialArtsStyles, martialArtsMoves, MartialArtsStyleName, MartialArtsMoveName, MartialArtsAnalysis } from '@/lib/martial-arts-mechanics';
import { sculptureScales, sculptureMaterials as initialSculptureMaterials, SculptureMaterialName, SculptureScaleName, SculptureAnalysis, AnalyzeNewMaterialOutput, SculptureMaterialMap, SculptureMaterial } from '@/lib/sculpture-mechanics';
import { spiritualTraditions, prayerTypes, regionalFaithLevels, RegionalFaithLevelName, SpiritualTraditionName, PrayerAnalysis, PrayerTypeName } from '@/lib/prayer-mechanics';
import { herbalMaterials, HerbalMaterialName, herbalPositions, HerbalPositionCode } from '@/lib/herbal-mechanics';
import { mudras, mudraSynergies, mudraFamilies, oppositeMudras, type MudraName } from '@/lib/mudra-mechanics';
import { culinaryStyles, GastronomyAnalysis, CulinaryStyleName } from '@/lib/gastronomy-mechanics';
import { origamiPapers as initialOrigamiPapers, origamiSizes, origamiFolds, origamiFinalShapes, OrigamiPaper, OrigamiFold, OrigamiFinalShape, AnalyzeNewOrigamiPaperOutput, OrigamiPaperMap, OrigamiSize } from '@/lib/origami-mechanics';
import { craftingPieceTypes as initialCraftingPieces, craftingTechniques as initialCraftingTechniques, craftingMaterials as initialCraftingMaterials, craftingActivationModes, CraftingPieceType, CraftingTechniqueMap, CraftingMaterialMap, CraftingActivationMode, CraftingAnalysis, AnalyzeNewCraftingPieceOutput, CraftingPieceMap, AnalyzeNewCraftingTechniqueOutput, CraftingMaterial } from '@/lib/crafting-mechanics';
import { dndSpells } from '@/lib/dnd-spells';
import { elementWeights, artisticStyleWeights, type SpellType } from '@/lib/spell-type-weights';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { createSpellConceptAction, analyzeDrawingAction, analyzePoetryAction, analyzeMusicAction, analyzeDanceAction, analyzeMartialArtsAction, analyzeSculptureAction, analyzeNewMaterialAction, analyzePrayerAction, analyzeMudraAction, analyzeGastronomyAction, analyzeNewOrigamiPaperAction, analyzeCraftingAction, analyzeNewCraftingPieceAction, analyzeNewCraftingTechniqueAction, analyzeNewCraftingMaterialAction } from '@/app/actions';
import { ElementIcons, elementOptions, elementalMechanics, ElementalMechanics } from '../icons/element-icons';
import { cn } from '@/lib/utils';
import { Loader2, Plus, Wand2, Trash2, Sparkles, ScanLine, Eraser, BookOpen, Music, Footprints, HandMetal, Hammer, Church, Hand, GripVertical, Leaf, Calculator, ChefHat, Scissors, Paperclip } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { ReactSketchCanvas, type ReactSketchCanvasRef } from 'react-sketch-canvas';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogClose } from '../ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { ScrollArea } from '../ui/scroll-area';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from '../ui/dropdown-menu';
import { Slider } from '../ui/slider';


interface SpellsTabProps {
  character: Character;
  setCharacter: React.Dispatch<React.SetStateAction<Character>>;
  allSculptureMaterials: SculptureMaterialMap;
  allOrigamiPapers: OrigamiPaperMap;
}

const artisticStyleOptions = ['Arranjo Herbal', 'Arte Marcial', 'Artesanato', 'Dança', 'Desenho', 'Escultura', 'Gastronomia', 'Mudra', 'Música', 'Oração', 'Origami', 'Poesia'].sort();
const initialSpellState: Omit<Spell, 'id' | 'castingCost'> & { concept?: string } = { 
  name: '', 
  elements: [], 
  artisticStyles: [], 
  description: '',
  damageBonus: 0,
  rangeBonus: 0,
  areaBonus: 0,
  effects: [],
  concept: ''
};

type DrawingAnalysis = {
  theme: string;
  shapes: string[];
} | null;

type HerbalAnalysis = {
  damage: number;
  range: number;
  effectChance: number;
  energyCost: number;
  castingSpeed: number;
  isHealing: boolean;
} | null;


export default function SpellsTab({ character, setCharacter, allSculptureMaterials, allOrigamiPapers }: SpellsTabProps) {
  const [newSpell, setNewSpell] = useState<Omit<Spell, 'id' | 'castingCost'> & { concept?: string }>(initialSpellState);
  const [isGeneratingConcept, startGeneratingConcept] = useTransition();
  const [isAnalyzingDrawing, startAnalyzingDrawing] = useTransition();
  const [isAnalyzingPoetry, startAnalyzingPoetry] = useTransition();
  const [isAnalyzingMusic, startAnalyzingMusic] = useTransition();
  const [isAnalyzingDance, startAnalyzingDance] = useTransition();
  const [isAnalyzingMartialArts, startAnalyzingMartialArts] = useTransition();
  const [isAnalyzingSculpture, startAnalyzingSculpture] = useTransition();
  const [isAnalyzingNewMaterial, startAnalyzingNewMaterial] = useTransition();
  const [isAnalyzingPrayer, startAnalyzingPrayer] = useTransition();
  const [isAnalyzingGastronomy, startAnalyzingGastronomy] = useTransition();
  const [isAnalyzingNewOrigamiPaper, startAnalyzingNewOrigamiPaper] = useTransition();
  const [isAnalyzingCrafting, startAnalyzingCrafting] = useTransition();
  const [isAnalyzingNewCraftingPiece, startAnalyzingNewCraftingPiece] = useTransition();
  const [isAnalyzingNewCraftingTechnique, startAnalyzingNewCraftingTechnique] = useTransition();
  const [isAnalyzingNewCraftingMaterial, startAnalyzingNewCraftingMaterial] = useTransition();


  const { toast } = useToast();
  
  const [drawingAnalysis, setDrawingAnalysis] = useState<DrawingAnalysis>(null);
  const canvasRef = createRef<ReactSketchCanvasRef>();

  const [poetryText, setPoetryText] = useState('');
  const [poetryAnalysis, setPoetryAnalysis] = useState<PoetryAnalysis | null>(null);
  
  const [musicAnalysis, setMusicAnalysis] = useState<MusicAnalysis | null>(null);
  const [selectedInstruments, setSelectedInstruments] = useState<InstrumentName[]>([]);
  const [emotionText, setEmotionText] = useState('');

  const [danceAnalysis, setDanceAnalysis] = useState<DanceAnalysis | null>(null);
  const [selectedDanceStyles, setSelectedDanceStyles] = useState<DanceStyleName[]>([]);
  const [danceSequence, setDanceSequence] = useState<DanceStepName[]>([]);
  const [selectedDancePattern, setSelectedDancePattern] = useState<keyof typeof spatialPatterns | ''>('');

  const [martialArtsAnalysis, setMartialArtsAnalysis] = useState<MartialArtsAnalysis | null>(null);
  const [selectedMaStyles, setSelectedMaStyles] = useState<MartialArtsStyleName[]>([]);
  const [martialArtsSequence, setMartialArtsSequence] = useState<MartialArtsMoveName[]>([]);

  const [sculptureAnalysis, setSculptureAnalysis] = useState<SculptureAnalysis | null>(null);
  const [selectedMaterials, setSelectedMaterials] = useState<SculptureMaterialName[]>([]);
  const [selectedScale, setSelectedScale] = useState<SculptureScaleName | ''>('');
  const [newMaterialDescription, setNewMaterialDescription] = useState('');
  const [isMaterialDialogOpen, setIsMaterialDialogOpen] = useState(false);
  const sculptureCanvasRef = createRef<ReactSketchCanvasRef>();

  const [prayerAnalysis, setPrayerAnalysis] = useState<PrayerAnalysis | null>(null);
  const [selectedTradition, setSelectedTradition] = useState<SpiritualTraditionName | ''>('');
  const [prayerText, setPrayerText] = useState('');
  const [selectedFaithLevel, setSelectedFaithLevel] = useState<RegionalFaithLevelName | ''>('');

  const [mudraSequence, setMudraSequence] = useState<MudraSequenceSlot[]>([]);
  
  const [herbalArrangement, setHerbalArrangement] = useState<HerbalArrangementMaterial[]>([]);
  const [herbalAnalysis, setHerbalAnalysis] = useState<HerbalAnalysis | null>(null);
  const totalProportion = useMemo(() => herbalArrangement.reduce((sum, m) => sum + m.proportion, 0), [herbalArrangement]);
  
  const [gastronomyAnalysis, setGastronomyAnalysis] = useState<GastronomyAnalysis | null>(null);
  const [culinaryStyle, setCulinaryStyle] = useState<CulinaryStyleName | ''>('');
  const [ingredients, setIngredients] = useState('');
  const [recipe, setRecipe] = useState('');

  const [selectedOrigamiPaper, setSelectedOrigamiPaper] = useState<string>('');
  const [selectedOrigamiSize, setSelectedOrigamiSize] = useState<OrigamiSize | ''>('');
  const [origamiFoldSequence, setOrigamiFoldSequence] = useState<OrigamiFold[]>([]);
  const [selectedOrigamiShape, setSelectedOrigamiShape] = useState<OrigamiFinalShape | ''>('');
  const [newPaperDescription, setNewPaperDescription] = useState('');
  const [isPaperDialogOpen, setIsPaperDialogOpen] = useState(false);
  
  const [craftingAnalysis, setCraftingAnalysis] = useState<CraftingAnalysis | null>(null);
  const [selectedPieceType, setSelectedPieceType] = useState<CraftingPieceType | ''>('');
  const [selectedCraftingTechniques, setSelectedCraftingTechniques] = useState<string[]>([]);
  const [selectedCraftingMaterials, setSelectedCraftingMaterials] = useState<string[]>([]);
  const [selectedActivationMode, setSelectedActivationMode] = useState<CraftingActivationMode | ''>('');
  const [binding, setBinding] = useState<'Vinculado ao criador' | 'Universal'>('Vinculado ao criador');
  const [newPieceName, setNewPieceName] = useState('');
  const [newPieceDescription, setNewPieceDescription] = useState('');
  const [isPieceDialogOpen, setIsPieceDialogOpen] = useState(false);
  const [newTechniqueName, setNewTechniqueName] = useState('');
  const [newTechniqueDescription, setNewTechniqueDescription] = useState('');
  const [isTechniqueDialogOpen, setIsTechniqueDialogOpen] = useState(false);
  const [newCraftingMaterialName, setNewCraftingMaterialName] = useState('');
  const [newCraftingMaterialDescription, setNewCraftingMaterialDescription] = useState('');
  const [isCraftingMaterialDialogOpen, setIsCraftingMaterialDialogOpen] = useState(false);
  const [lastDeterminedSpellType, setLastDeterminedSpellType] = useState<SpellType | null>(null);


  const isDrawingStyle = newSpell.artisticStyles.includes('Desenho');
  const isPoetryStyle = newSpell.artisticStyles.includes('Poesia');
  const isMusicStyle = newSpell.artisticStyles.includes('Música');
  const isDanceStyle = newSpell.artisticStyles.includes('Dança');
  const isMartialArtStyle = newSpell.artisticStyles.includes('Arte Marcial');
  const isSculptureStyle = newSpell.artisticStyles.includes('Escultura');
  const isPrayerStyle = newSpell.artisticStyles.includes('Oração');
  const isMudraStyle = newSpell.artisticStyles.includes('Mudra');
  const isHerbalArrangementStyle = newSpell.artisticStyles.includes('Arranjo Herbal');
  const isGastronomyStyle = newSpell.artisticStyles.includes('Gastronomia');
  const isOrigamiStyle = newSpell.artisticStyles.includes('Origami');
  const isCraftingStyle = newSpell.artisticStyles.includes('Artesanato');


  const maxElements = character.level + 3;
  const maxArtisticStyles = Math.ceil(character.level * 1.2);
  const maxInstruments = Math.ceil(character.level / 2);
  const maxDanceStyles = Math.ceil(character.level / 4);
  const maxDanceSteps = Math.floor(character.level * 3);
  const maxMaStyles = Math.ceil(character.level / 3);
  const maxMaMoves = Math.floor(character.level * 2);
  const maxSculptureMaterials = Math.ceil(character.level / 2);
  const maxMudraSpaces = Math.floor(character.level * 2.5);
  const maxHerbalMaterials = 2 + Math.floor(character.level * 1.5);
  const maxOrigamiFolds = Math.floor(character.level * 1.5);
  const maxCraftingTechniques = Math.ceil(character.level / 4) + 1;
  const maxCraftingMaterials = Math.ceil(character.level / 2) + 2;

  
  useEffect(() => {
    // This hook runs only on the client, after hydration.
    // It's the safe place to initialize state that depends on dynamic values.
    if (mudraSequence.length !== maxMudraSpaces) {
      setMudraSequence(Array(maxMudraSpaces).fill({ dominant: null, secondary: null }));
    }
  }, [maxMudraSpaces, mudraSequence.length]);


  const handleElementToggle = (element: string) => {
    const isSelected = newSpell.elements.includes(element);
    if (!isSelected && newSpell.elements.length >= maxElements) {
      toast({
        variant: 'destructive',
        title: 'Limite de Elementos Atingido',
        description: `Você só pode escolher até ${maxElements} elementos no seu nível atual.`,
      });
      return;
    }
    setNewSpell(prev => ({
      ...prev,
      elements: isSelected
        ? prev.elements.filter(e => e !== element)
        : [...prev.elements, element],
    }));
  };
  
  const handleStyleToggle = (style: string) => {
    const isSelected = newSpell.artisticStyles.includes(style);
    if (!isSelected && newSpell.artisticStyles.length >= maxArtisticStyles) {
      toast({
        variant: 'destructive',
        title: 'Limite de Estilos Artísticos Atingido',
        description: `Você só pode escolher até ${maxArtisticStyles} estilos no seu nível atual.`,
      });
      return;
    }
  
    setNewSpell(prev => {
      const newStyles = isSelected
        ? prev.artisticStyles.filter(s => s !== style)
        : [...prev.artisticStyles, style];
  
      if (!newStyles.includes('Desenho')) setDrawingAnalysis(null);
      if (!newStyles.includes('Poesia')) { setPoetryAnalysis(null); setPoetryText(''); }
      if (!newStyles.includes('Música')) { setMusicAnalysis(null); setSelectedInstruments([]); setEmotionText(''); }
      if (!newStyles.includes('Dança')) { setDanceAnalysis(null); setSelectedDanceStyles([]); setDanceSequence([]); setSelectedDancePattern(''); }
      if (!newStyles.includes('Arte Marcial')) { setMartialArtsAnalysis(null); setSelectedMaStyles([]); setMartialArtsSequence([]); }
      if (!newStyles.includes('Escultura')) { setSculptureAnalysis(null); setSelectedMaterials([]); setSelectedScale(''); }
      if (!newStyles.includes('Oração')) { setPrayerAnalysis(null); setSelectedTradition(''); setPrayerText(''); setSelectedFaithLevel('');}
      if (!newStyles.includes('Mudra')) { setMudraSequence(Array(maxMudraSpaces).fill({ dominant: null, secondary: null }));}
      if (!newStyles.includes('Arranjo Herbal')) { setHerbalArrangement([]); setHerbalAnalysis(null); }
      if (!newStyles.includes('Gastronomia')) { setGastronomyAnalysis(null); setCulinaryStyle(''); setIngredients(''); setRecipe(''); }
      if (!newStyles.includes('Origami')) { setSelectedOrigamiPaper(''); setSelectedOrigamiSize(''); setOrigamiFoldSequence([]); setSelectedOrigamiShape(''); }
      if (!newStyles.includes('Artesanato')) { setCraftingAnalysis(null); setSelectedPieceType(''); setSelectedCraftingTechniques([]); setSelectedCraftingMaterials([]); setSelectedActivationMode(''); setBinding('Vinculado ao criador'); }
  
      return { ...prev, artisticStyles: newStyles };
    });
  };

  const handleInstrumentToggle = (instrument: InstrumentName) => {
    const isSelected = selectedInstruments.includes(instrument);
    if (!isSelected && selectedInstruments.length >= maxInstruments) {
        toast({
            variant: 'destructive',
            title: 'Limite de Instrumentos Atingido',
            description: `Você só pode escolher até ${maxInstruments} instrumentos no seu nível atual.`,
        });
        return;
    }
    setSelectedInstruments(prev => isSelected
        ? prev.filter(i => i !== instrument)
        : [...prev, instrument]
    );
  };
  
  const handleDanceStyleToggle = (style: DanceStyleName) => {
    const isSelected = selectedDanceStyles.includes(style);
    if (!isSelected && selectedDanceStyles.length >= maxDanceStyles) {
        toast({
            variant: 'destructive',
            title: 'Limite de Estilos de Dança Atingido',
            description: `Você só pode escolher até ${maxDanceStyles} estilos no seu nível atual.`,
        });
        return;
    }
    setSelectedDanceStyles(prev => isSelected
        ? prev.filter(s => s !== style)
        : [...prev, style]
    );
  };

  const addDanceStep = (step: DanceStepName) => {
    if (danceSequence.length >= maxDanceSteps) {
      toast({
        variant: 'destructive',
        title: 'Limite de Passos Atingido',
        description: `Sua sequência não pode ter mais de ${maxDanceSteps} passos.`,
      });
      return;
    }
    setDanceSequence(prev => [...prev, step]);
  };

  const removeDanceStep = (index: number) => {
    setDanceSequence(prev => prev.filter((_, i) => i !== index));
  };
  
  const handleMaStyleToggle = (style: MartialArtsStyleName) => {
    const isSelected = selectedMaStyles.includes(style);
    if (!isSelected && selectedMaStyles.length >= maxMaStyles) {
        toast({
            variant: 'destructive',
            title: 'Limite de Estilos Marciais Atingido',
            description: `Você só pode escolher até ${maxMaStyles} estilos no seu nível atual.`,
        });
        return;
    }
    setSelectedMaStyles(prev => isSelected
        ? prev.filter(s => s !== style)
        : [...prev, style]
    );
  };

  const addMaMove = (move: MartialArtsMoveName) => {
    if (martialArtsSequence.length >= maxMaMoves) {
      toast({
        variant: 'destructive',
        title: 'Limite de Golpes Atingido',
        description: `Sua sequência não pode ter mais de ${maxMaMoves} golpes.`,
      });
      return;
    }
    setMartialArtsSequence(prev => [...prev, move]);
  };

  const removeMaMove = (index: number) => {
    setMartialArtsSequence(prev => prev.filter((_, i) => i !== index));
  };

  const handleMaterialToggle = (material: SculptureMaterialName) => {
    const isSelected = selectedMaterials.includes(material);
    if (!isSelected && selectedMaterials.length >= maxSculptureMaterials) {
        toast({
            variant: 'destructive',
            title: 'Limite de Materiais Atingido',
            description: `Você só pode escolher até ${maxSculptureMaterials} materiais no seu nível atual.`,
        });
        return;
    }
    setSelectedMaterials(prev => isSelected
        ? prev.filter(i => i !== material)
        : [...prev, material]
    );
  };

  const handleCreateNewMaterial = () => {
    if (newMaterialDescription.trim() === '') {
      toast({ variant: 'destructive', title: 'Descrição Vazia', description: 'Por favor, descreva o material que você quer criar.' });
      return;
    }
    startAnalyzingNewMaterial(async () => {
      const existingMaterialsString = JSON.stringify(Object.values(allSculptureMaterials).map(m => ({ name: m.quality, quality: m.quality, durability: m.durability })));
      const result = await analyzeNewMaterialAction({ description: newMaterialDescription, existingMaterials: existingMaterialsString });

      if (result.success) {
        const newMaterialData: AnalyzeNewMaterialOutput = result.data;
        const newMaterial: SculptureMaterial = { ...newMaterialData, name: newMaterialData.name, custom: true };
        
        setCharacter(prev => {
          const newCustomMaterials = { ...prev.customSculptureMaterials };
          newCustomMaterials[newMaterial.name] = newMaterial;
          return { ...prev, customSculptureMaterials: newCustomMaterials };
        });

        setNewMaterialDescription('');
        setIsMaterialDialogOpen(false);
        toast({ title: 'Novo Material Criado!', description: `"${newMaterial.name}" foi adicionado à sua lista de materiais.` });
      } else {
        toast({ variant: 'destructive', title: 'Erro na Análise do Material', description: result.error });
      }
    });
  };
  
  const handleDeleteCustomMaterial = (materialName: string) => {
    setCharacter(prev => {
      const newCustomMaterials = { ...prev.customSculptureMaterials };
      delete newCustomMaterials[materialName];
      return { ...prev, customSculptureMaterials: newCustomMaterials };
    });
    setSelectedMaterials(prev => prev.filter(m => m !== materialName));
    toast({ title: 'Material Removido', description: `"${materialName}" foi removido da sua lista.` });
  };


  const handleMudraChange = useCallback((index: number, type: 'dominant' | 'secondary', value: MudraName | null) => {
    setMudraSequence(currentSequence => {
      const newSequence = [...currentSequence];
      newSequence[index] = { ...newSequence[index], [type]: value };
      return newSequence;
    });
  }, []);
  
  const addHerbalMaterial = (materialName: HerbalMaterialName) => {
    if (herbalArrangement.length >= maxHerbalMaterials) {
        toast({ variant: "destructive", title: "Limite de Materiais Atingido", description: `Você só pode usar até ${maxHerbalMaterials} materiais.` });
        return;
    }
    if (herbalArrangement.some(m => m.name === materialName)) {
        return; // Do not add duplicates
    }

    setHerbalArrangement(prev => {
        const newMaterial: HerbalArrangementMaterial = { name: materialName, proportion: 0, position: 'CC1' };
        const newArrangement = [...prev, newMaterial];
        
        // Auto-balance proportions
        const equalPart = Math.floor(100 / newArrangement.length);
        const remainder = 100 % newArrangement.length;
        return newArrangement.map((m, index) => ({
            ...m,
            proportion: index === 0 ? equalPart + remainder : equalPart
        }));
    });
  };

  const removeHerbalMaterial = (materialName: HerbalMaterialName) => {
      setHerbalArrangement(prev => {
        const newArrangement = prev.filter(m => m.name !== materialName);
        // Re-balance proportions after removing
        if (newArrangement.length > 0) {
            const equalPart = Math.floor(100 / newArrangement.length);
            const remainder = 100 % newArrangement.length;
            return newArrangement.map((m, index) => ({
                ...m,
                proportion: index === 0 ? equalPart + remainder : equalPart
            }));
        }
        return [];
      });
  };
  
  const updateHerbalMaterial = (name: HerbalMaterialName, field: 'proportion' | 'position', value: number | string) => {
    setHerbalArrangement(prev => prev.map(m => m.name === name ? { ...m, [field]: value } : m));
  };

  const addOrigamiFold = (fold: OrigamiFold) => {
    if (origamiFoldSequence.length >= maxOrigamiFolds) {
      toast({
        variant: "destructive",
        title: "Limite de Dobras Atingido",
        description: `Sua sequência não pode ter mais de ${maxOrigamiFolds} dobras.`,
      });
      return;
    }
    setOrigamiFoldSequence(prev => [...prev, fold]);
  };

  const removeOrigamiFold = (index: number) => {
    setOrigamiFoldSequence(prev => prev.filter((_, i) => i !== index));
  };

  const handleCreateNewPaper = () => {
    if (newPaperDescription.trim() === '') {
      toast({ variant: 'destructive', title: 'Descrição Vazia', description: 'Por favor, descreva o papel que você quer criar.' });
      return;
    }
    startAnalyzingNewOrigamiPaper(async () => {
      const existingPapersString = JSON.stringify(Object.values(allOrigamiPapers).map(p => ({ name: p.name, damage: p.damage, range: p.range })));
      const result = await analyzeNewOrigamiPaperAction({ description: newPaperDescription, existingPapers: existingPapersString });

      if (result.success) {
        const newPaperData: AnalyzeNewOrigamiPaperOutput = result.data;
        const newPaper: OrigamiPaper = { ...newPaperData, name: newPaperData.name, custom: true };
        
        setCharacter(prev => {
          const newCustomPapers = { ...prev.customOrigamiPapers };
          newCustomPapers[newPaper.name] = newPaper;
          return { ...prev, customOrigamiPapers: newCustomPapers };
        });

        setNewPaperDescription('');
        setIsPaperDialogOpen(false);
        toast({ title: 'Novo Papel Criado!', description: `"${newPaper.name}" foi adicionado à sua lista de papéis.` });
      } else {
        toast({ variant: 'destructive', title: 'Erro na Análise do Papel', description: result.error });
      }
    });
  };

  const handleDeleteCustomPaper = (paperName: string) => {
    setCharacter(prev => {
      const newCustomPapers = { ...prev.customOrigamiPapers };
      delete newCustomPapers[paperName];
      return { ...prev, customOrigamiPapers: newCustomPapers };
    });
    if (selectedOrigamiPaper === paperName) {
      setSelectedOrigamiPaper('');
    }
    toast({ title: 'Papel Removido', description: `"${paperName}" foi removido da sua lista.` });
  };
  
  const allCraftingPieces = useMemo(() => ({
    ...initialCraftingPieces,
    ...character.customCraftingPieces,
  }), [character.customCraftingPieces]);
  
  const allCraftingTechniques = useMemo(() => ({
    ...initialCraftingTechniques,
    ...character.customCraftingTechniques,
  }), [character.customCraftingTechniques]);

  const allCraftingMaterials = useMemo(() => ({
    ...initialCraftingMaterials,
    ...character.customCraftingMaterials,
  }), [character.customCraftingMaterials]);

  const handleCraftingTechniqueToggle = (techniqueName: string) => {
    const isSelected = selectedCraftingTechniques.includes(techniqueName);
    if (!isSelected && selectedCraftingTechniques.length >= maxCraftingTechniques) {
      toast({
        variant: 'destructive',
        title: 'Limite de Técnicas Atingido',
        description: `Você só pode usar até ${maxCraftingTechniques} técnicas no seu nível.`,
      });
      return;
    }
    setSelectedCraftingTechniques(prev =>
      isSelected ? prev.filter(t => t !== techniqueName) : [...prev, techniqueName]
    );
  };
  
  const handleCraftingMaterialToggle = (materialName: string) => {
    const isSelected = selectedCraftingMaterials.includes(materialName);
    if (!isSelected && selectedCraftingMaterials.length >= maxCraftingMaterials) {
      toast({
        variant: 'destructive',
        title: 'Limite de Materiais Atingido',
        description: `Você só pode usar até ${maxCraftingMaterials} materiais no seu nível.`,
      });
      return;
    }
    setSelectedCraftingMaterials(prev =>
      isSelected ? prev.filter(m => m !== materialName) : [...prev, materialName]
    );
  };

  const handleCreateNewCraftingPiece = () => {
    if (newPieceName.trim() === '') {
      toast({ variant: 'destructive', title: 'Nome Vazio', description: 'Por favor, nomeie a peça que você quer criar.' });
      return;
    }
    if (newPieceDescription.trim() === '') {
      toast({ variant: 'destructive', title: 'Descrição Vazia', description: 'Por favor, descreva a peça que você quer criar.' });
      return;
    }
    if (allCraftingPieces[newPieceName.trim()]) {
        toast({ variant: 'destructive', title: 'Peça já Existe', description: 'Uma peça com este nome já existe. Por favor, escolha outro nome.' });
        return;
    }

    startAnalyzingNewCraftingPiece(async () => {
      const existingPiecesString = JSON.stringify(Object.values(allCraftingPieces).map(p => ({ forma: p.forma, dano: p.dano, durabilidade: p.durabilidade })));
      const result = await analyzeNewCraftingPieceAction({ 
        name: newPieceName,
        description: newPieceDescription, 
        existingPieces: existingPiecesString 
      });

      if (result.success) {
        const newPieceData: AnalyzeNewCraftingPieceOutput = result.data;
        const newPiece: CraftingPiece = { ...newPieceData, custom: true };
        
        setCharacter(prev => {
          const newCustomPieces = { ...prev.customCraftingPieces };
          newCustomPieces[newPieceName.trim()] = newPiece;
          return { ...prev, customCraftingPieces: newCustomPieces };
        });

        setNewPieceName('');
        setNewPieceDescription('');
        setIsPieceDialogOpen(false);
        toast({ title: 'Nova Peça Criada!', description: `"${newPieceName.trim()}" foi adicionada à sua lista de peças.` });
      } else {
        toast({ variant: 'destructive', title: 'Erro na Análise da Peça', description: result.error });
      }
    });
  };

  const handleDeleteCustomPiece = (pieceName: string) => {
    setCharacter(prev => {
      const newCustomPieces = { ...prev.customCraftingPieces };
      delete newCustomPieces[pieceName];
      return { ...prev, customCraftingPieces: newCustomPieces };
    });
    if (selectedPieceType === pieceName) {
      setSelectedPieceType('');
    }
    toast({ title: 'Peça Removida', description: `"${pieceName}" foi removida da sua lista.` });
  };
  
  const handleCreateNewCraftingTechnique = () => {
    if (newTechniqueName.trim() === '') {
      toast({ variant: 'destructive', title: 'Nome Vazio', description: 'Por favor, nomeie a técnica que você quer criar.' });
      return;
    }
    if (newTechniqueDescription.trim() === '') {
      toast({ variant: 'destructive', title: 'Descrição Vazia', description: 'Por favor, descreva a técnica que você quer criar.' });
      return;
    }
    if (allCraftingTechniques[newTechniqueName.trim()]) {
        toast({ variant: 'destructive', title: 'Técnica já Existe', description: 'Uma técnica com este nome já existe. Por favor, escolha outro nome.' });
        return;
    }

    startAnalyzingNewCraftingTechnique(async () => {
      const existingTechniquesString = JSON.stringify(Object.values(allCraftingTechniques));
      const result = await analyzeNewCraftingTechniqueAction({ 
        name: newTechniqueName,
        description: newTechniqueDescription, 
        existingTechniques: existingTechniquesString 
      });

      if (result.success) {
        const newTechniqueData: AnalyzeNewCraftingTechniqueOutput = result.data;
        const newTechnique: CraftingTechnique = { ...newTechniqueData, custom: true, nome: newTechniqueName.trim() };
        
        setCharacter(prev => {
          const newCustomTechniques = { ...prev.customCraftingTechniques };
          newCustomTechniques[newTechnique.nome] = newTechnique;
          return { ...prev, customCraftingTechniques: newCustomTechniques };
        });

        setNewTechniqueName('');
        setNewTechniqueDescription('');
        setIsTechniqueDialogOpen(false);
        toast({ title: 'Nova Técnica Criada!', description: `"${newTechnique.nome}" foi adicionada à sua lista de técnicas.` });
      } else {
        toast({ variant: 'destructive', title: 'Erro na Análise da Técnica', description: result.error });
      }
    });
  };

  const handleDeleteCustomTechnique = (techniqueName: string) => {
    setCharacter(prev => {
      const newCustomTechniques = { ...prev.customCraftingTechniques };
      delete newCustomTechniques[techniqueName];
      return { ...prev, customCraftingTechniques: newCustomTechniques };
    });
    setSelectedCraftingTechniques(prev => prev.filter(t => t !== techniqueName));
    toast({ title: 'Técnica Removida', description: `"${techniqueName}" foi removida da sua lista.` });
  };
  
  const handleCreateNewCraftingMaterial = () => {
    if (newCraftingMaterialName.trim() === '') {
      toast({ variant: 'destructive', title: 'Nome Vazio', description: 'Por favor, nomeie o material que você quer criar.' });
      return;
    }
    if (newCraftingMaterialDescription.trim() === '') {
      toast({ variant: 'destructive', title: 'Descrição Vazia', description: 'Por favor, descreva o material que você quer criar.' });
      return;
    }
    if (allCraftingMaterials[newCraftingMaterialName.trim()]) {
        toast({ variant: 'destructive', title: 'Material já Existe', description: 'Um material com este nome já existe. Por favor, escolha outro nome.' });
        return;
    }
  
    startAnalyzingNewCraftingMaterial(async () => {
      const existingMaterialsString = JSON.stringify(Object.values(allCraftingMaterials).map(m => ({ name: m.name, durability: m.durabilidade, damage: m.dano })));
      const result = await analyzeNewCraftingMaterialAction({ 
        name: newCraftingMaterialName,
        description: newCraftingMaterialDescription, 
        existingMaterials: existingMaterialsString 
      });
  
      if (result.success) {
        const newMaterialData = result.data;
        const newMaterial: CraftingMaterial = { ...newMaterialData, name: newCraftingMaterialName.trim(), custom: true };
        
        setCharacter(prev => {
          const newCustomMaterials = { ...prev.customCraftingMaterials };
          newCustomMaterials[newMaterial.name] = newMaterial;
          return { ...prev, customCraftingMaterials: newCustomMaterials };
        });
  
        setNewCraftingMaterialName('');
        setNewCraftingMaterialDescription('');
        setIsCraftingMaterialDialogOpen(false);
        toast({ title: 'Novo Material Criado!', description: `"${newMaterial.name}" foi adicionado à sua lista de materiais.` });
      } else {
        toast({ variant: 'destructive', title: 'Erro na Análise do Material', description: result.error });
      }
    });
  };

  const handleDeleteCustomCraftingMaterial = (materialName: string) => {
    setCharacter(prev => {
      const newCustomMaterials = { ...prev.customCraftingMaterials };
      delete newCustomMaterials[materialName];
      return { ...prev, customCraftingMaterials: newCustomMaterials };
    });
    setSelectedCraftingMaterials(prev => prev.filter(m => m !== materialName));
    toast({ title: 'Material Removido', description: `"${materialName}" foi removido da sua lista.` });
  };


  const damageToDice = (damagePoints: number): string => {
    if (damagePoints <= 0) return "0";
  
    let remainingPoints = Math.round(damagePoints);
    const diceTypes: number[] = [20, 12, 10, 8, 6, 4];
    let diceParts: string[] = [];
  
    for (const die of diceTypes) {
      if (remainingPoints >= die) {
        const count = Math.floor(remainingPoints / die);
        if (count > 0) {
          diceParts.push(`${count}d${die}`);
          remainingPoints -= count * die;
        }
      }
    }
  
    if (remainingPoints > 0) {
      diceParts.push(remainingPoints.toString());
    }
  
    return diceParts.length > 0 ? diceParts.join(' + ') : '0';
  };


  const drawingMechanics = useMemo(() => {
    if (!isDrawingStyle || !drawingAnalysis) {
      return { damage: 0, range: 0, effectChance: 0, energyCost: 0, castSpeed: 0 };
    }
    // Base stats for Drawing
    let damage = 3;
    let range = 3;
    let effectChance = 15;
    let energyCost = 20;
    let castSpeed = 2;

    drawingAnalysis.shapes.forEach((shapeName, index) => {
      const shape = drawingShapeModifiers[shapeName as DrawingShape];
      if (!shape) return;

      let multiplier = 0.25;
      if (index === 0) multiplier = 1.0;
      else if (index < 5) multiplier = 0.75;
      else if (index < 10) multiplier = 0.5;

      damage += (shape.damage || 0) * multiplier;
      range += (shape.range || 0) * multiplier;
      effectChance += (shape.effectChanceBonus || 0) * multiplier;
      energyCost += (shape.energyCostReduction || 0) * multiplier;
      castSpeed += (shape.castSpeed || 0) * multiplier;
    });

    return { damage, range, effectChance, energyCost, castSpeed };

  }, [isDrawingStyle, drawingAnalysis]);

  const prayerArtMechanics = useMemo(() => {
    let damage = 4;
    let range = 3;
    let effectChance = 35;
    let costReduction = 25;
    let speed = 3;
    let isHealing = false;

    if (!isPrayerStyle) return { damage, range, effectChance, costReduction, speed, isHealing };

    // Apply tradition modifiers
    if (selectedTradition && spiritualTraditions[selectedTradition]) {
      const tradition = spiritualTraditions[selectedTradition];
      damage += tradition.damage;
      range += tradition.range;
      effectChance += tradition.effectChance;
      costReduction += tradition.energyCost;
      speed += tradition.castingSpeed;
    }

    // Apply prayer type modifiers (from AI analysis)
    if (prayerAnalysis && prayerAnalysis.prayerType && prayerTypes[prayerAnalysis.prayerType as PrayerTypeName]) {
      const type = prayerTypes[prayerAnalysis.prayerType as PrayerTypeName];
      damage += type.damage;
      range += type.range;
      effectChance += type.effectChance;
      costReduction += type.energyCost;
      speed += type.castingSpeed;
      if(type.isHealing) isHealing = true;
    }
    
    // Apply verse count modifiers
    const verseCount = prayerText.split('\n').filter(line => line.trim() !== '').length;
    if (verseCount > 5) {
        damage += Math.min((verseCount - 5) * 0.5, 5);
    }
    range += Math.min(Math.floor(verseCount / 3) * 0.3, 2);
    effectChance += Math.min(verseCount * 2, 40);
    if (verseCount > 10) {
        costReduction -= Math.min((verseCount - 10) * 2, 20);
    }
    speed += Math.min(Math.floor(verseCount / 2) * 0.2, 3);


    // Apply IFR multiplier
    if (selectedFaithLevel && regionalFaithLevels[selectedFaithLevel]) {
      const faith = regionalFaithLevels[selectedFaithLevel];
      damage *= faith.multiplier;

      const faithPercent = parseInt(faith.range.split('-')[0]);
      if (faithPercent >= 51) {
          range += (faithPercent >= 70 ? 2 : 1);
          effectChance *= (1 + (faithPercent - 50) / 100);
      }
      if (faithPercent >= 71) {
          costReduction += (faithPercent >= 90 ? 20 : 10);
          speed -= 1;
      }
      if (faithPercent < 20) {
          speed += 2;
      }
    }
    
    return { damage, range, effectChance, costReduction, speed, isHealing };

  }, [isPrayerStyle, selectedTradition, prayerAnalysis, prayerText, selectedFaithLevel]);

  const mudraArtMechanics = useMemo(() => {
    if (!isMudraStyle) {
      return { damage: 0, range: 0, effectChance: 0, energyCostReduction: 0, castSpeed: 0, isHealing: false };
    }

    let damage = 2;
    let range = 2;
    let effectChance = 0;
    let energyCostReduction = 30;
    let castSpeed = 3;
    let isHealing = false;
    let inversions = 0;

    mudraSequence.forEach((slot, index) => {
        let positionMultiplier;
        if (index === 0) positionMultiplier = 1.0;
        else if (index < 4) positionMultiplier = 0.9;
        else if (index < 7) positionMultiplier = 0.75;
        else positionMultiplier = 0.6;
      
      const { dominant, secondary } = slot;

      if (dominant) {
        const mudra = mudras[dominant as MudraName];
        damage += mudra.damage * positionMultiplier;
        range += mudra.range * positionMultiplier;
        effectChance += mudra.effectChance * positionMultiplier;
        energyCostReduction += mudra.energyCost * positionMultiplier;
        castSpeed += mudra.castingSpeed * positionMultiplier;

        if (mudra.transformsToHealing) {
            isHealing = !isHealing;
        }
        if (mudra.chanceToHeal && Math.random() * 100 < mudra.chanceToHeal) {
            isHealing = !isHealing;
        }
        if (mudra.alwaysInverts || (mudra.chanceToInvert && Math.random() * 100 < mudra.chanceToInvert)) {
          inversions++;
        }
      }
      if (secondary) {
        const mudra = mudras[secondary as MudraName];
        const secondaryMultiplier = positionMultiplier * 0.5;
        damage += mudra.damage * secondaryMultiplier;
        range += mudra.range * secondaryMultiplier;
        effectChance += mudra.effectChance * secondaryMultiplier;
        energyCostReduction += mudra.energyCost * secondaryMultiplier;
        castSpeed += mudra.castingSpeed * secondaryMultiplier;

        if (mudra.transformsToHealing) {
          isHealing = !isHealing;
        }
        if (mudra.chanceToHeal && Math.random() * 100 < mudra.chanceToHeal) {
            isHealing = !isHealing;
        }
        if (mudra.alwaysInverts || (mudra.chanceToInvert && Math.random() * 100 < mudra.chanceToInvert)) {
          inversions++;
        }
      }
    });

    if (inversions % 2 !== 0) {
      isHealing = !isHealing;
    }
    
    // Sinergias
     const activeDominantMudras = mudraSequence.map(s => s.dominant).filter(Boolean) as MudraName[];
      for (const synergy of Object.values(mudraSynergies)) {
        if (activeDominantMudras.includes(synergy.partner) && activeDominantMudras.some(m => m === synergy.partner)) {
          if (synergy.bonus.damage) damage += synergy.bonus.damage;
          if (synergy.bonus.healing && isHealing) damage += synergy.bonus.healing; // Assuming it's a multiplier
          if (synergy.bonus.effectChance) effectChance += synergy.bonus.effectChance;
          if (synergy.bonus.speed) castSpeed += synergy.bonus.speed;
        }
    }

    return { damage, range, effectChance, energyCostReduction, castSpeed, isHealing };

  }, [isMudraStyle, mudraSequence]);

  const herbalArtMechanics = useMemo(() => {
    if (!isHerbalArrangementStyle || herbalArrangement.length === 0 || !herbalAnalysis) {
      return { damage: 0, range: 0, effectChance: 0, energyCost: 0, castSpeed: 0, isHealing: false };
    }
    return herbalAnalysis;
  }, [isHerbalArrangementStyle, herbalArrangement, herbalAnalysis]);

  const origamiArtMechanics = useMemo(() => {
    if (!isOrigamiStyle || !selectedOrigamiPaper || !selectedOrigamiSize || origamiFoldSequence.length === 0 || !selectedOrigamiShape) {
      return { damage: 0, range: 0, effectChance: 0, energyCost: 0, castSpeed: 0, isHealing: false };
    }

    let damage = 4;
    let range = 2;
    let effectChance = 20;
    let energyCostReduction = 25;
    let castSpeed = 3;
    let isHealing = false;

    // 1. Tamanho
    const sizeMods = origamiSizes[selectedOrigamiSize];
    damage += sizeMods.damage;
    energyCostReduction += sizeMods.cost;
    castSpeed += sizeMods.castSpeed;

    // 2. Papel
    const paperMods = allOrigamiPapers[selectedOrigamiPaper];
    damage += paperMods.damage;
    range += paperMods.range;
    effectChance += paperMods.effectChance;
    energyCostReduction += paperMods.costReduction;
    castSpeed += paperMods.castSpeed;

    // 3. Dobras
    let foldDamage = 0;
    let foldRange = 0;
    let foldEffectChance = 0;
    let foldCastSpeed = 0;
    origamiFoldSequence.forEach((foldName, index) => {
      const fold = origamiFolds[foldName];
      const multiplier = Math.max(0.5, 1 - index * 0.1);
      foldDamage += fold.damage * multiplier;
      foldRange += fold.range * multiplier;
      foldEffectChance += fold.effectChance * multiplier;
      foldCastSpeed += fold.castSpeed; // Não tem decaimento
    });
    damage += foldDamage;
    range += foldRange;
    effectChance += foldEffectChance;
    castSpeed += foldCastSpeed;

    // 4. Forma Final
    const shapeMods = origamiFinalShapes[selectedOrigamiShape];
    damage += shapeMods.damage;
    range += shapeMods.range;
    effectChance += shapeMods.effectChance;
    if (shapeMods.natureBonus?.type === 'alcance') {
      range += shapeMods.natureBonus.value;
    }

    // 5. Bônus de Coerência (simplificado)
    let coherenceBonus = 1.0;
    // Lógica de coerência pode ser adicionada aqui se necessário
    damage *= coherenceBonus;

    // Limites
    range = Math.max(0, Math.min(6, range));
    effectChance = Math.max(0, Math.min(100, effectChance));
    
    return { damage, range, effectChance, energyCost: energyCostReduction, castSpeed, isHealing };
  }, [isOrigamiStyle, selectedOrigamiPaper, selectedOrigamiSize, origamiFoldSequence, selectedOrigamiShape, allOrigamiPapers]);

  const craftingArtMechanics = useMemo(() => {
    if (!isCraftingStyle || !selectedPieceType) {
        return { damage: 0, durability: 0, range: 0, effectChance: 0, costReduction: 0, speed: 0, isHealing: false };
    }

    // Base attributes
    let damage = 1;
    let durability = 5;
    let range = 0;
    let effectChance = 20;
    let costReduction = 40;
    let speed = 5;
    let isHealing = false;

    // 1. Piece Type
    const piece = allCraftingPieces[selectedPieceType];
    damage += piece.dano;
    durability += piece.durabilidade;
    range += piece.alcance;
    effectChance += piece.chanceEfeito;
    speed += piece.velocidade;

    // 2. Techniques
    selectedCraftingTechniques.forEach((techName, index) => {
        const technique = allCraftingTechniques[techName];
        if (!technique) return;
        const multiplier = index === 0 ? 1.0 : 0.5;
        damage += technique.dano * multiplier;
        durability += technique.durabilidade * multiplier;
        range += technique.alcance * multiplier;
        effectChance += technique.chanceEfeito * multiplier;
        costReduction += technique.custo * multiplier;
        speed += technique.velocidade * multiplier;
    });

    // 3. Materials
    selectedCraftingMaterials.forEach((matName, index) => {
        const material = allCraftingMaterials[matName];
        if(!material) return;
        const multiplier = index === 0 ? 1.0 : index === 1 ? 0.75 : 0.5;
        durability += (material.durabilidade || 0) * multiplier;
        damage += (material.dano || 0) * multiplier;
        range += (material.alcance || 0) * multiplier;
        effectChance += (material.chanceEfeito || 0) * multiplier;
    });
    
    // 4. Elemental Damage
    const elementalDamageSum = newSpell.elements.reduce((sum, elem) => sum + (elementalMechanics[elem as keyof ElementalMechanics]?.damage || 0), 0);
    const numElements = newSpell.elements.length;
    if (numElements > 0) {
        damage += Math.ceil(elementalDamageSum / (1 + (numElements * 0.5)));
    }
    
    // Check for healing
    const healingElements = newSpell.elements.filter(e => (elementalMechanics[e as keyof ElementalMechanics]?.damage || 0) < 0);
    if (healingElements.length > 0 && healingElements.length / numElements >= 0.5) {
        isHealing = true;
    }


    return { damage, durability: Math.max(1, Math.min(20, durability)), range, effectChance, costReduction, speed, isHealing };
  }, [isCraftingStyle, selectedPieceType, selectedCraftingTechniques, selectedCraftingMaterials, newSpell.elements, allCraftingPieces, allCraftingTechniques, allCraftingMaterials]);



  const spellMechanics = useMemo(() => {
    // 1. Elemental Bonuses
    const elementalDamageSum = newSpell.elements.reduce((sum, elem) => sum + (elementalMechanics[elem as keyof ElementalMechanics]?.damage || 0), 0);
    const elementalRangeSum = newSpell.elements.reduce((sum, elem) => sum + (elementalMechanics[elem as keyof ElementalMechanics]?.range || 0), 0);
    const elementalAreaSum = newSpell.elements.reduce((sum, elem) => sum + (elementalMechanics[elem as keyof ElementalMechanics]?.area || 0), 0);
    
    const numElements = newSpell.elements.length;
    let elementalDamageBonus = 0;
    let elementalRangeBonus = 0;
    let elementalAreaBonus = 0;

    if (numElements > 0) {
      const divisor = 1 + (numElements * 0.5);
      elementalDamageBonus = Math.ceil(elementalDamageSum / divisor);
      elementalRangeBonus = Math.ceil(elementalRangeSum / divisor);
      elementalAreaBonus = Math.ceil(elementalAreaSum / divisor);
    }
    
    // 2. Artistic Bonuses
    let artDamage = 0;
    let artRange = 0;
    let artArea = 0; // Area from art
    let artEffectChance = 0;
    let isHealing = false;

    if (isDrawingStyle && drawingAnalysis) {
      artDamage = drawingMechanics.damage;
      artRange = drawingMechanics.range;
    } else if (isPoetryStyle && poetryAnalysis) {
       const poetryDmg = poetryAnalysis.competencies.potency;
       const poetryMultiplier = calculatePoetryMultiplier(poetryAnalysis.verseCount);
       artDamage = (poetryDmg + elementalDamageBonus) * poetryMultiplier - elementalDamageBonus;
       artRange = poetryAnalysis.competencies.range;
    } else if (isMusicStyle && musicAnalysis) {
       artDamage = musicAnalysis.finalAttributes.damage;
       artRange = musicAnalysis.finalAttributes.range;
       isHealing = musicAnalysis.finalAttributes.isHealing;
    } else if (isDanceStyle && danceAnalysis) {
      artDamage = danceAnalysis.finalAttributes.damage;
      artRange = danceAnalysis.finalAttributes.range;
      isHealing = danceAnalysis.finalAttributes.isHealing;
    } else if (isMartialArtStyle && martialArtsAnalysis) {
      artDamage = martialArtsAnalysis.finalAttributes.elementalDamage;
      artRange = martialArtsAnalysis.finalAttributes.range;
      isHealing = martialArtsAnalysis.finalAttributes.isHealing;
    } else if (isSculptureStyle && sculptureAnalysis) {
        artDamage = sculptureAnalysis.shapeModifiers.damage;
        artRange = sculptureAnalysis.shapeModifiers.range;
        artEffectChance = sculptureAnalysis.shapeModifiers.effectChance;
    } else if (isPrayerStyle) {
      artDamage = prayerArtMechanics.damage;
      artRange = prayerArtMechanics.range;
      artEffectChance = prayerArtMechanics.effectChance;
      isHealing = prayerArtMechanics.isHealing;
    } else if (isMudraStyle) {
        artDamage = mudraArtMechanics.damage;
        artRange = mudraArtMechanics.range;
        artEffectChance = mudraArtMechanics.effectChance;
        isHealing = mudraArtMechanics.isHealing;
    } else if (isHerbalArrangementStyle) {
        artDamage = herbalArtMechanics.damage;
        artRange = herbalArtMechanics.range;
        artEffectChance = herbalArtMechanics.effectChance;
        isHealing = herbalArtMechanics.isHealing;
    } else if (isGastronomyStyle && gastronomyAnalysis) {
        artDamage = gastronomyAnalysis.finalAttributes.healing > gastronomyAnalysis.finalAttributes.damage ? -gastronomyAnalysis.finalAttributes.healing : gastronomyAnalysis.finalAttributes.damage;
        artRange = 0; // Gastronomy is always personal
        artEffectChance = gastronomyAnalysis.finalAttributes.effectChance;
        isHealing = gastronomyAnalysis.finalAttributes.healing > gastronomyAnalysis.finalAttributes.damage;
    } else if (isOrigamiStyle) {
        artDamage = origamiArtMechanics.damage;
        artRange = origamiArtMechanics.range;
        artEffectChance = origamiArtMechanics.effectChance;
        isHealing = origamiArtMechanics.isHealing;
    } else if (isCraftingStyle) {
        artDamage = craftingArtMechanics.damage;
        artRange = craftingArtMechanics.range;
        artEffectChance = craftingArtMechanics.effectChance;
        isHealing = craftingArtMechanics.isHealing;
    }
    
    // 3. Level Multipliers
    const levelDamageMultiplier = 1 + (character.level / 3);
    const levelRangeMultiplier = 1 + (character.level / 4);

    // 4. Final Calculation
    let totalDamagePoints = (artDamage + elementalDamageBonus) * levelDamageMultiplier;
    if (isHealing) {
      totalDamagePoints = Math.abs(totalDamagePoints); // Ensure healing is a positive value
    }
    const totalRangePoints = (artRange + elementalRangeBonus) * levelRangeMultiplier;
    const totalAreaPoints = elementalAreaBonus; // Area only comes from elements for now
    
    const damageDice = damageToDice(totalDamagePoints);
    
    const potentialEffects = newSpell.elements.reduce((acc, elementName) => {
      const mechanics = elementalMechanics[elementName as keyof ElementalMechanics];
      if (mechanics && mechanics.effect) {
        acc.push({ name: mechanics.effect, chance: mechanics.chance + artEffectChance });
      }
      return acc;
    }, [] as { name: string; chance: number }[]);

    return { totalDamagePoints, damageDice, rangeBonus: totalRangePoints, areaBonus: totalAreaPoints, potentialEffects, isHealing };
  }, [newSpell.elements, drawingMechanics, isDrawingStyle, drawingAnalysis, poetryAnalysis, isPoetryStyle, musicAnalysis, isMusicStyle, danceAnalysis, isDanceStyle, martialArtsAnalysis, isMartialArtStyle, isSculptureStyle, sculptureAnalysis, prayerArtMechanics, isPrayerStyle, mudraArtMechanics, isMudraStyle, herbalArtMechanics, isHerbalArrangementStyle, isGastronomyStyle, gastronomyAnalysis, isOrigamiStyle, origamiArtMechanics, isCraftingStyle, craftingArtMechanics, character.level]);

  const estimatedCastingCost = useMemo(() => {
    if (!newSpell.name && !newSpell.description) return 0;
  
    // Base characteristics from different art forms
    let damage = spellMechanics.totalDamagePoints;
    let range = spellMechanics.rangeBonus;
    let effectChanceValue = 0;
    let costReduction = 0; 
    let speed = 0;
  
    // Accumulate stats based on active art form
    if (isDrawingStyle && drawingAnalysis) {
      effectChanceValue = drawingMechanics.effectChance;
      costReduction = drawingMechanics.energyCost;
      speed = drawingMechanics.castSpeed;
    } else if (isPoetryStyle && poetryAnalysis) {
      effectChanceValue = poetryAnalysis.competencies.precision;
      costReduction = poetryAnalysis.competencies.efficiency;
      speed = poetryAnalysis.competencies.speed;
    } else if (isMusicStyle && musicAnalysis) {
      effectChanceValue = musicAnalysis.finalAttributes.effectChance;
      costReduction = musicAnalysis.finalAttributes.energyCost; // This is a percentage reduction
      speed = musicAnalysis.finalAttributes.castingSpeed;
    } else if (isDanceStyle && danceAnalysis) {
      effectChanceValue = danceAnalysis.finalAttributes.effectChance;
      costReduction = danceAnalysis.finalAttributes.energyCost; // This is a percentage reduction
      speed = danceAnalysis.finalAttributes.castingSpeed;
    } else if (isMartialArtStyle && martialArtsAnalysis) {
      damage += martialArtsAnalysis.finalAttributes.physicalDamage; // Add physical damage for cost calculation
      effectChanceValue = martialArtsAnalysis.finalAttributes.effectChance;
      costReduction = 0; // Cost is calculated differently, but we follow the user's main formula. We use 0 as a base for reduction.
      speed = martialArtsAnalysis.finalAttributes.castingSpeed;
    } else if (isSculptureStyle && sculptureAnalysis) {
        costReduction = sculptureAnalysis.shapeModifiers.energyCost;
        speed = sculptureAnalysis.shapeModifiers.castSpeed;
        effectChanceValue = sculptureAnalysis.shapeModifiers.effectChance;
    } else if (isPrayerStyle) {
      effectChanceValue = prayerArtMechanics.effectChance;
      costReduction = prayerArtMechanics.costReduction;
      speed = prayerArtMechanics.speed;
    } else if (isMudraStyle) {
        const activeSlots = mudraSequence.filter(s => s.dominant).length;
        const pairedSlots = mudraSequence.filter(s => s.dominant && s.secondary).length;
        const baseEnergyCost = (activeSlots * 1) + (pairedSlots * 0.5);
        const finalCost = baseEnergyCost * (1 - (mudraArtMechanics.energyCostReduction / 100));
        return Math.round(Math.max(0.5, finalCost));
    } else if (isHerbalArrangementStyle) {
        effectChanceValue = herbalArtMechanics.effectChance;
        costReduction = herbalArtMechanics.energyCost;
        speed = herbalArtMechanics.castSpeed;
    } else if (isGastronomyStyle && gastronomyAnalysis) {
        effectChanceValue = gastronomyAnalysis.finalAttributes.effectChance;
        if (culinaryStyle && culinaryStyles[culinaryStyle]) {
          costReduction = culinaryStyles[culinaryStyle].energyCost;
        }
        speed = 0;
    } else if (isOrigamiStyle) {
      effectChanceValue = origamiArtMechanics.effectChance;
      costReduction = origamiArtMechanics.energyCost;
      speed = origamiArtMechanics.castSpeed;
    } else if (isCraftingStyle) {
        effectChanceValue = craftingArtMechanics.effectChance;
        costReduction = craftingArtMechanics.costReduction;
        speed = craftingArtMechanics.speed;
    }
  
    const roundedDamage = Math.round(damage);
    const roundedRange = Math.round(range);
    const roundedEffectChance = Math.round(effectChanceValue / 10);
    const roundedCost = Math.round(costReduction);
    const roundedSpeed = Math.round(speed);

    const characteristics = [roundedDamage, roundedRange, roundedEffectChance, roundedCost, roundedSpeed];
    const avg = characteristics.reduce((a, b) => a + b, 0) / characteristics.length;
    const roundedAvg = Math.round(avg);
    
    const multiplier = (roundedAvg % 5) + 1;
    let baseCost = roundedAvg * multiplier;
    
    const characterReduction = character.attributes['Arcanismo'].value + character.attributes['Foco'].value;
    let finalPercentage = baseCost - characterReduction;

    if (finalPercentage < 0) {
      finalPercentage = 0;
    }

    const maxEnergy = 8 + (character.level * 2) + character.attributes['Sabedoria'].value + character.attributes['Inteligência'].value + (character.attributes['Vontade'].value * 2) + (character.attributes['Foco'].value * 2) + (character.attributes['Arcanismo'].value * 3);
    const finalCastingCost = (maxEnergy * finalPercentage) / 100;
  
    return Math.round(Math.max(1, finalCastingCost));
  
  }, [spellMechanics, character, drawingAnalysis, poetryAnalysis, musicAnalysis, danceAnalysis, martialArtsAnalysis, prayerArtMechanics, herbalArtMechanics, origamiArtMechanics, craftingArtMechanics, isDrawingStyle, isPoetryStyle, isMusicStyle, isDanceStyle, isMartialArtStyle, isSculptureStyle, newSpell.name, newSpell.description, sculptureAnalysis, isPrayerStyle, isMudraStyle, mudraSequence, mudraArtMechanics, isHerbalArrangementStyle, isGastronomyStyle, gastronomyAnalysis, culinaryStyle, isOrigamiStyle, isCraftingStyle]);
  
  const analyzeDrawing = () => {
    if (!canvasRef.current) return;
    startAnalyzingDrawing(async () => {
      try {
        const dataUri = await canvasRef.current.exportImage('png');
        const result = await analyzeDrawingAction({ drawingDataUri: dataUri });

        if (result.success) {
          const limitedShapes = result.data.shapes.slice(0, character.level * 3);
          setDrawingAnalysis({ theme: result.data.theme, shapes: limitedShapes });
          toast({ title: 'Análise Concluída!', description: `Desenho identificado como "${result.data.theme}". Formas: ${limitedShapes.join(', ')}.` });
        } else {
          toast({ variant: 'destructive', title: 'Erro na Análise', description: result.error });
        }
      } catch (e) {
        toast({ variant: 'destructive', title: 'Erro ao Exportar Desenho', description: 'Não foi possível ler a imagem do canvas.' });
      }
    });
  };

  const analyzePoetry = () => {
    const verseCount = poetryText.split('\n').filter(line => line.trim() !== '').length;
    if (verseCount === 0) {
      toast({ variant: 'destructive', title: 'Poema Vazio', description: 'Por favor, escreva seu poema antes de analisar.' });
      return;
    }
    const maxVerses = character.level * 4;
    if (verseCount > maxVerses) {
      toast({ variant: 'destructive', title: 'Poema Muito Longo', description: `Seu poema tem ${verseCount} versos, mas o limite para o nível ${character.level} é ${maxVerses}.` });
      return;
    }

    startAnalyzingPoetry(async () => {
      const result = await analyzePoetryAction({ poetry: poetryText, verseCount });
      if (result.success) {
        setPoetryAnalysis({...result.data, verseCount });
        toast({ title: 'Análise Poética Concluída!', description: `Seu poema foi avaliado nas 5 competências.` });
      } else {
        toast({ variant: 'destructive', title: 'Erro na Análise', description: result.error });
      }
    });
  };

  const analyzeMusic = () => {
    if (emotionText.trim() === '') {
      toast({ variant: 'destructive', title: 'Descrição Vazia', description: 'Por favor, descreva a emoção da música.' });
      return;
    }

    startAnalyzingMusic(async () => {
      const result = await analyzeMusicAction({
        instruments: selectedInstruments,
        emotionText: emotionText,
        playerLevel: character.level,
        elements: newSpell.elements,
      });

      if (result.success) {
        setMusicAnalysis(result.data);
        toast({ title: 'Análise Musical Concluída!', description: `Sua composição foi analisada e os atributos foram calculados.` });
      } else {
        toast({ variant: 'destructive', title: 'Erro na Análise', description: result.error });
      }
    });
  };

  const analyzeDance = () => {
    if (selectedDanceStyles.length === 0) {
      toast({ variant: 'destructive', title: 'Estilo de Dança Necessário', description: 'Por favor, selecione pelo menos um estilo de dança.' });
      return;
    }
    if (danceSequence.length === 0) {
      toast({ variant: 'destructive', title: 'Sequência de Passos Necessária', description: 'Por favor, adicione pelo menos um passo à sua sequência.' });
      return;
    }
    if (!selectedDancePattern) {
      toast({ variant: 'destructive', title: 'Padrão Espacial Necessário', description: 'Por favor, selecione um padrão espacial para a sua dança.' });
      return;
    }

    startAnalyzingDance(async () => {
      const result = await analyzeDanceAction({
        styles: selectedDanceStyles,
        steps: danceSequence,
        pattern: selectedDancePattern,
        playerLevel: character.level,
        elements: newSpell.elements,
      });

      if (result.success) {
        setDanceAnalysis(result.data);
        toast({ title: 'Análise Coreográfica Concluída!', description: `Sua dança foi analisada e os atributos foram calculados.` });
      } else {
        toast({ variant: 'destructive', title: 'Erro na Análise', description: result.error });
      }
    });
  };

  const analyzeMartialArts = () => {
    if (selectedMaStyles.length === 0) {
      toast({ variant: 'destructive', title: 'Estilo Marcial Necessário', description: 'Por favor, selecione pelo menos um estilo de arte marcial.' });
      return;
    }
    if (martialArtsSequence.length === 0) {
      toast({ variant: 'destructive', title: 'Sequência de Golpes Necessária', description: 'Por favor, adicione pelo menos um golpe à sua sequência.' });
      return;
    }
  
    startAnalyzingMartialArts(async () => {
      const result = await analyzeMartialArtsAction({
        styles: selectedMaStyles,
        moves: martialArtsSequence,
        playerLevel: character.level,
        elements: newSpell.elements,
      });
  
      if (result.success) {
        setMartialArtsAnalysis(result.data);
        toast({ title: 'Análise Marcial Concluída!', description: `Sua sequência de combate foi analisada.` });
      } else {
        toast({ variant: 'destructive', title: 'Erro na Análise', description: result.error });
      }
    });
  };

  const analyzeSculpture = () => {
    if (!sculptureCanvasRef.current) return;
    if (selectedMaterials.length === 0) {
      toast({ variant: 'destructive', title: 'Material Necessário', description: 'Por favor, selecione pelo menos um material.' });
      return;
    }
    if (!selectedScale) {
      toast({ variant: 'destructive', title: 'Escala Necessária', description: 'Por favor, selecione a escala da escultura.' });
      return;
    }

    startAnalyzingSculpture(async () => {
        const materialModifiers = selectedMaterials.map((matName, index) => {
            const material = allSculptureMaterials[matName];
            const multiplier = index === 0 ? 1.0 : 0.75; // Simplified weighting
            return {
                damage: material.damage * multiplier,
                range: material.range * multiplier,
                effectChance: material.effectChance * multiplier,
                energyCost: material.costReduction * multiplier,
                castSpeed: material.castSpeed * multiplier,
            };
        });

        const totalMatDamage = materialModifiers.reduce((acc, m) => acc + m.damage, 0) / selectedMaterials.length;
        const totalMatRange = materialModifiers.reduce((acc, m) => acc + m.range, 0) / selectedMaterials.length;
        const totalMatEffectChance = materialModifiers.reduce((acc, m) => acc + m.effectChance, 0) / selectedMaterials.length;
        const totalMatEnergyCost = materialModifiers.reduce((acc, m) => acc + m.energyCost, 0) / selectedMaterials.length;
        const totalMatCastSpeed = materialModifiers.reduce((acc, m) => acc + m.castSpeed, 0) / selectedMaterials.length;

        const scaleModifier = sculptureScales[selectedScale].power;

        try {
            const dataUri = await sculptureCanvasRef.current.exportImage('png');
            const shapeResult = await analyzeSculptureAction({ drawingDataUri: dataUri });

            if (shapeResult.success) {
                const shapeMod = shapeResult.data.shapeModifiers;
                
                const finalDamage = (totalMatDamage + shapeMod.damage) * scaleModifier;
                const finalRange = (totalMatRange + shapeMod.range) * scaleModifier;
                const finalEffectChance = (totalMatEffectChance + shapeMod.effectChance) * scaleModifier;
                
                const finalEnergyCost = totalMatEnergyCost * scaleModifier;
                const finalCastSpeed = totalMatCastSpeed * scaleModifier;

                const analysis: SculptureAnalysis = {
                    analysisText: shapeResult.data.analysisText,
                    shapeModifiers: {
                        damage: finalDamage,
                        range: finalRange,
                        effectChance: finalEffectChance,
                        energyCost: finalEnergyCost,
                        castSpeed: finalCastSpeed,
                    },
                };
                setSculptureAnalysis(analysis);
                toast({ title: 'Análise da Escultura Concluída!', description: `A forma, material e escala foram combinados.` });
            } else {
                toast({ variant: 'destructive', title: 'Erro na Análise da Forma', description: shapeResult.error });
            }
        } catch (e) {
            toast({ variant: 'destructive', title: 'Erro ao Exportar Desenho', description: 'Não foi possível ler a imagem do canvas.' });
        }
    });
  };

  const analyzePrayer = () => {
    if (!prayerText) {
      toast({ variant: 'destructive', title: 'Oração Necessária', description: 'Por favor, escreva sua oração.' });
      return;
    }
    if (!selectedTradition) {
      toast({ variant: 'destructive', title: 'Tradição Necessária', description: 'Por favor, selecione uma tradição espiritual.' });
      return;
    }
     if (!selectedFaithLevel) {
      toast({ variant: 'destructive', title: 'Nível de Fé Necessário', description: 'Por favor, selecione o nível de fé regional.' });
      return;
    }

    startAnalyzingPrayer(async () => {
      const result = await analyzePrayerAction({
        prayerText: prayerText,
      });

      if (result.success && result.data.prayerType) {
        setPrayerAnalysis(result.data);
        if (result.data.prayerType) {
            setNewSpell(prev => ({...prev, name: `Oração de ${result.data.prayerType}` }));
        }
        toast({ title: 'Análise da Oração Concluída!', description: `Sua oração foi interpretada como do tipo "${result.data.prayerType}".` });
      } else {
        toast({ variant: 'destructive', title: 'Erro na Análise', description: result.error });
      }
    });
  };

  const calculateHerbalAttributes = () => {
    if (herbalArrangement.length === 0) {
      toast({ variant: "destructive", title: "Nenhum Material", description: "Adicione materiais ao seu arranjo." });
      return;
    }
    if (totalProportion !== 100) {
      toast({ variant: "destructive", title: "Proporções Incorretas", description: `A soma das proporções deve ser 100%. Soma atual: ${totalProportion}%.` });
      return;
    }

    // Base stats
    let damage = 1;
    let range = 2;
    let effectChance = 35;
    let energyCost = 25;
    let castSpeed = 4;
    let isHealing = false;

    herbalArrangement.forEach(material => {
      const materialData = herbalMaterials[material.name as HerbalMaterialName];
      if (!materialData) return;

      const proportionModifier = material.proportion / 100;

      damage += (materialData.damage || 0) * proportionModifier;
      range += (materialData.range || 0) * proportionModifier;
      effectChance += (materialData.effectChance || 0) * proportionModifier;
      energyCost += (materialData.costReduction || 0) * proportionModifier;
      castSpeed += (materialData.castingSpeed || 0) * proportionModifier;
    });

    const healingMaterialsProportion = herbalArrangement
      .filter(m => (herbalMaterials[m.name as HerbalMaterialName]?.damage || 0) < 0)
      .reduce((sum, m) => sum + m.proportion, 0);

    if (healingMaterialsProportion >= 60) {
      isHealing = true;
    }
    
    setHerbalAnalysis({ damage, range, effectChance, energyCost, castSpeed, isHealing });
    toast({ title: 'Análise do Arranjo Concluída!', description: 'Os atributos do seu arranjo foram calculados.' });
  };
  
  const analyzeGastronomy = () => {
    if (!culinaryStyle) {
      toast({ variant: 'destructive', title: 'Estilo Culinário Necessário', description: 'Por favor, selecione um estilo culinário.' });
      return;
    }
    if (!ingredients) {
      toast({ variant: 'destructive', title: 'Ingredientes Necessários', description: 'Por favor, liste os ingredientes.' });
      return;
    }
     if (!recipe) {
      toast({ variant: 'destructive', title: 'Receita Necessária', description: 'Por favor, descreva o passo a passo da receita.' });
      return;
    }

    startAnalyzingGastronomy(async () => {
      const result = await analyzeGastronomyAction({
        culinaryStyle,
        ingredients,
        recipe,
        elements: newSpell.elements,
        playerLevel: character.level,
      });

      if (result.success) {
        setGastronomyAnalysis(result.data);
        const { name, description } = extractNameAndDescription(result.data.fullDescription);
        setNewSpell(prev => ({
          ...prev,
          name: name,
          description: description,
        }));
        toast({ title: 'Análise Gastronômica Concluída!', description: 'Seu prato foi analisado e os atributos calculados.' });
      } else {
        toast({ variant: 'destructive', title: 'Erro na Análise', description: result.error });
      }
    });
  };

  const analyzeCrafting = () => {
    if (!selectedPieceType || selectedCraftingTechniques.length === 0 || selectedCraftingMaterials.length === 0 || !selectedActivationMode) {
        toast({ variant: 'destructive', title: 'Seleção Incompleta', description: 'Por favor, selecione o tipo de peça, ao menos uma técnica, um material e o modo de ativação.' });
        return;
    }
    
    startAnalyzingCrafting(async () => {
        const calculatedAttributes = {
            dano: craftingArtMechanics.damage,
            durabilidade: craftingArtMechanics.durability,
            alcance: craftingArtMechanics.range,
            chanceDeEfeito: craftingArtMechanics.effectChance,
            reducaoDeCusto: craftingArtMechanics.costReduction,
            velocidade: craftingArtMechanics.speed,
            isHealing: craftingArtMechanics.isHealing,
        };

        const result = await analyzeCraftingAction({
            pieceType: selectedPieceType,
            techniques: selectedCraftingTechniques,
            materials: selectedCraftingMaterials,
            activationMode: selectedActivationMode,
            binding: binding,
            elements: newSpell.elements,
            playerLevel: character.level,
            calculatedAttributes: calculatedAttributes,
        });

        if (result.success) {
            setCraftingAnalysis(result.data);
            const { name, description } = extractNameAndDescription(result.data.fullDescription);
            setNewSpell(prev => ({
                ...prev,
                name: name,
                description: description,
            }));
            toast({ title: 'Análise da Peça Concluída!', description: 'Sua peça de artesanato foi analisada e os atributos finais foram calculados.' });
        } else {
            toast({ variant: 'destructive', title: 'Erro na Análise', description: result.error });
        }
    });
  };


  const extractNameAndDescription = (fullDescription: string): { name: string, description: string } => {
    const lines = fullDescription.split('\n');
    const nameLine = lines.find(line => line.startsWith('**') && !line.includes(':'));
    const name = nameLine?.replace(/\*\*/g, '').trim() || 'Item Arcano';
    const description = lines.slice(1).join('\n').trim();
    return { name, description };
  }


  const generateConcept = () => {
    if (newSpell.elements.length === 0 || newSpell.artisticStyles.length === 0) {
      toast({ variant: 'destructive', title: 'Seleção Incompleta', description: 'Por favor, selecione ao menos um elemento e um estilo artístico.' });
      return;
    }
     if (isDrawingStyle && !drawingAnalysis) {
      toast({ variant: 'destructive', title: 'Análise de Desenho Necessária', description: 'Por favor, analise seu desenho antes de gerar o conceito.' });
      return;
    }
     if (isPoetryStyle && !poetryAnalysis) {
      toast({ variant: 'destructive', title: 'Análise Poética Necessária', description: 'Por favor, analise seu poema antes de gerar o conceito.' });
      return;
    }
    if (isMusicStyle && !musicAnalysis) {
      toast({ variant: 'destructive', title: 'Análise Musical Necessária', description: 'Por favor, analise sua música antes de gerar o conceito.' });
      return;
    }
    if (isDanceStyle && !danceAnalysis) {
      toast({ variant: 'destructive', title: 'Análise de Dança Necessária', description: 'Por favor, analise sua dança antes de gerar o conceito.' });
      return;
    }
    if (isMartialArtStyle && !martialArtsAnalysis) {
      toast({ variant: 'destructive', title: 'Análise Marcial Necessária', description: 'Por favor, analise sua sequência marcial antes de gerar o conceito.' });
      return;
    }
    if (isSculptureStyle && !sculptureAnalysis) {
      toast({ variant: 'destructive', title: 'Análise da Escultura Necessária', description: 'Por favor, analise a forma da sua escultura antes de gerar o conceito.' });
      return;
    }
    if (isPrayerStyle && !prayerAnalysis) {
      toast({ variant: 'destructive', title: 'Análise da Oração Necessária', description: 'Por favor, analise sua oração antes de gerar o conceito.' });
      return;
    }
     if (isHerbalArrangementStyle && !herbalAnalysis) {
      toast({ variant: 'destructive', title: 'Análise do Arranjo Necessária', description: 'Por favor, analise seu arranjo antes de gerar o conceito.' });
      return;
    }
    if (isGastronomyStyle && !gastronomyAnalysis) {
      toast({ variant: 'destructive', title: 'Análise Gastronômica Necessária', description: 'Por favor, analise sua receita antes de gerar o conceito.' });
      return;
    }
     if (isCraftingStyle && !craftingAnalysis) {
      toast({ variant: 'destructive', title: 'Análise de Artesanato Necessária', description: 'Por favor, analise sua peça antes de gerar o conceito.' });
      return;
    }
    if (isOrigamiStyle && (!selectedOrigamiPaper || !selectedOrigamiSize || origamiFoldSequence.length === 0 || !selectedOrigamiShape)) {
        toast({ variant: 'destructive', title: 'Detalhes do Origami Necessários', description: 'Por favor, selecione papel, tamanho, dobras e forma final.' });
        return;
    }
    
    // Spell Type Calculation
    const weights: Record<SpellType, number> = { 'Combate': 0, 'Restauração': 0, 'Efeito': 0, 'Utilidade': 0 };

    newSpell.elements.forEach(element => {
        const weight = elementWeights[element];
        if (weight) {
            weights['Combate'] += weight.combate;
            weights['Restauração'] += weight.restauracao;
            weights['Efeito'] += weight.efeito;
            weights['Utilidade'] += weight.utilidade;
        }
    });

    newSpell.artisticStyles.forEach(style => {
        const weight = artisticStyleWeights[style];
        if (weight) {
            weights['Combate'] += weight.combate;
            weights['Restauração'] += weight.restauracao;
            weights['Efeito'] += weight.efeito;
            weights['Utilidade'] += weight.utilidade;
        }
    });

    const validSpellTypes = (Object.keys(weights) as SpellType[]).filter(type => weights[type] > 0);

    if (validSpellTypes.length === 0) {
        toast({ variant: 'destructive', title: 'Combinação Inválida', description: 'Essa combinação de elementos e estilos não resulta em um tipo de magia válido.' });
        return;
    }

    const totalWeight = validSpellTypes.reduce((sum, type) => sum + weights[type], 0);
    const roll = Math.random() * totalWeight;

    let cumulativeWeight = 0;
    let determinedSpellType: SpellType = validSpellTypes[0];
    for (const type of validSpellTypes) {
        cumulativeWeight += weights[type];
        if (roll < cumulativeWeight) {
            determinedSpellType = type;
            break;
        }
    }
    setLastDeterminedSpellType(determinedSpellType);


    let appliedEffect = 'Nenhum';
    if (spellMechanics.potentialEffects.length > 0) {
        const effectToTest = spellMechanics.potentialEffects[Math.floor(Math.random() * spellMechanics.potentialEffects.length)];
        const totalChance = effectToTest.chance; // The chance is already combined in spellMechanics
        if (Math.random() * 100 < totalChance) {
            appliedEffect = effectToTest.name;
        }
    }
    
    let spellContext = `
      **DIRETIVA DE GERAÇÃO**
      **Tipo de Magia Obrigatório:** ${determinedSpellType}

      **Exemplos para o tipo de magia "${determinedSpellType}":**
      ${determinedSpellType === 'Combate' ? "Feitiços de combate são voltados a causar dano, e podem ser capazes de causar efeitos também, mesmo que não seja o foco central deles." : ""}
      ${determinedSpellType === 'Restauração' ? "Feitiços pensados para restaurar objetos, status, corpos... Podem ser feitiços de cura, de revigoração de energia, para consertar objetos quebrados, reverter o envelhecimento, desapodrecer alimentos, anular condições negativas, etc. O valor de dano do feitiço deve ser interpretado como cura ou restauração." : ""}
      ${determinedSpellType === 'Efeito' ? "Feitiços focados em causar efeitos, benignos ou malignos (mas não ambos ao mesmo tempo), que podem ser rápidos, duradouros ou permanentes. O valor numérico de dano deve ser desconsiderado ou reinterpretado como um bônus numérico para uma rolagem de dados." : ""}
      ${determinedSpellType === 'Utilidade' ? "Qualquer feitiço que não se encaixe nas outras categorias. Exemplos: ferver água, gerar alimentos, animar objetos inanimados, limpar coisas sujas, abrir trancas, mover objetos, criar ilusões, transmutar formas, clarividência, etc." : ""}

      ---

      **CONTEXTO DA MAGIA**

      **Elementos (em ordem):** ${newSpell.elements.join(', ')}
      **Estilos Artísticos:** ${newSpell.artisticStyles.join(', ')}
      **Nome Base (Ideia):** ${newSpell.name || 'Nenhum'}

      **Mecânicas Calculadas:**
      - Dano/Cura em dados: ${spellMechanics.damageDice}
      - Alcance: ${spellMechanics.rangeBonus.toFixed(0)} metros
      - Área: ${spellMechanics.areaBonus.toFixed(0)} metros
      - Efeito Aplicado: ${appliedEffect}
    `;

    if (isDrawingStyle && drawingAnalysis) {
      spellContext += `

      **Análise do Desenho:**
      - Tema Identificado: ${drawingAnalysis.theme}
      - Formas Geométricas (em ordem de proeminência): ${drawingAnalysis.shapes.join(', ')}
      - Mecânicas do Desenho: Dano +${drawingMechanics.damage.toFixed(2)}, Alcance +${drawingMechanics.range.toFixed(2)}, Chance de Efeito +${drawingMechanics.effectChance.toFixed(0)}%
      `;
    }

    if (isPoetryStyle && poetryAnalysis) {
      spellContext += `
      
      **Análise da Poesia:**
      - Poema Completo: """\n${poetryText}\n"""
      - Tema Interpretado: ${poetryAnalysis.theme}
      - Forma do Feitiço: ${poetryAnalysis.form}
      - Pontuação da Competência I (Potência): ${poetryAnalysis.competencies.potency}/12
      - Pontuação da Competência II (Alcance): ${poetryAnalysis.competencies.range}/6
      - Pontuação da Competência III (Precisão): ${poetryAnalysis.competencies.precision}%
      - Pontuação da Competência IV (Eficiência): ${poetryAnalysis.competencies.efficiency}%
      - Pontuação da Competência V (Velocidade): ${poetryAnalysis.competencies.speed}/5
      `;
    }
    
    if (isMusicStyle && musicAnalysis) {
       spellContext += `
      
      **Análise da Música:**
      - Instrumentos: ${musicAnalysis.instruments.join(', ')}
      - Emoção Dominante: ${musicAnalysis.dominantEmotion}
      - Forma do Feitiço: ${musicAnalysis.finalAttributes.form}
      - Análise da Emoção: ${musicAnalysis.emotionAnalysis}
      - Atributos Finais: Dano ${musicAnalysis.finalAttributes.damage.toFixed(2)}, Alcance ${musicAnalysis.finalAttributes.range}, Chance de Efeito ${musicAnalysis.finalAttributes.effectChance}%, Custo ${musicAnalysis.finalAttributes.energyCost.toFixed(2)}, Velocidade ${musicAnalysis.finalAttributes.castingSpeed}
      `;
    }

    if (isDanceStyle && danceAnalysis) {
      spellContext += `
      
      **Análise da Dança:**
      - Estilos: ${selectedDanceStyles.join(', ')}
      - Passos: ${danceSequence.join(' -> ')}
      - Padrão Espacial: ${selectedDancePattern}
      - Análise Coreográfica: ${danceAnalysis.danceAnalysis}
      - Atributos Finais: Dano ${danceAnalysis.finalAttributes.damage.toFixed(2)}, Alcance ${danceAnalysis.finalAttributes.range}, Chance de Efeito ${danceAnalysis.finalAttributes.effectChance}%, Custo ${danceAnalysis.finalAttributes.energyCost.toFixed(2)}, Velocidade ${danceAnalysis.finalAttributes.castingSpeed}
      `;
    }

    if (isMartialArtStyle && martialArtsAnalysis) {
      spellContext += `
      
      **Análise da Arte Marcial:**
      - Estilos: ${selectedMaStyles.join(', ')}
      - Golpes: ${martialArtsSequence.join(' -> ')}
      - Análise da Sequência: ${martialArtsAnalysis.analysis}
      - Atributos Finais: Dano Físico ${martialArtsAnalysis.finalAttributes.physicalDamage.toFixed(2)}, Dano Elemental ${martialArtsAnalysis.finalAttributes.elementalDamage.toFixed(2)}, Alcance ${martialArtsAnalysis.finalAttributes.range}, Chance de Efeito ${martialArtsAnalysis.finalAttributes.effectChance}%, Velocidade ${martialArtsAnalysis.finalAttributes.castingSpeed}
      `;
    }

    if (isSculptureStyle && sculptureAnalysis) {
      spellContext += `
      
      **Análise da Escultura:**
      - Materiais: ${selectedMaterials.join(', ')}
      - Escala: ${selectedScale}
      - Análise da Forma: ${sculptureAnalysis.analysisText}
      - Modificadores Totais da Escultura: 
        - Dano: +${sculptureAnalysis.shapeModifiers.damage.toFixed(2)}
        - Alcance: +${sculptureAnalysis.shapeModifiers.range.toFixed(2)}
        - Chance Efeito: +${sculptureAnalysis.shapeModifiers.effectChance.toFixed(2)}%
      `;
    }
    
    if (isPrayerStyle && prayerAnalysis) {
      spellContext += `

      **Análise da Oração:**
      - Tradição: ${selectedTradition}
      - Oração: """${prayerText}"""
      - Nível de Fé Regional: ${selectedFaithLevel}
      - Tipo de Oração Inferido: ${prayerAnalysis.prayerType}
      `;
    }
    
    if (isMudraStyle) {
      spellContext += `

      **Análise dos Mudras:**
       - Sequência: ${mudraSequence.filter(s => s.dominant).map((s, i) => `${i+1}: ${s.dominant}${s.secondary ? ` (${s.secondary})` : ''}`).join('; ')}
       - Atributos: Dano +${mudraArtMechanics.damage.toFixed(2)}, Alcance +${mudraArtMechanics.range.toFixed(2)}, Chance de Efeito +${mudraArtMechanics.effectChance.toFixed(2)}%
      `;
    }
     if (isHerbalArrangementStyle && herbalAnalysis) {
      spellContext += `
      
      **Análise do Arranjo Herbal:**
      - Materiais: ${herbalArrangement.map(m => `${m.name} (${m.proportion}%)`).join(', ')}
      - Posições: ${herbalArrangement.map(m => `${m.name}: ${m.position}`).join('; ')}
      - Atributos Finais: Dano ${herbalAnalysis.damage.toFixed(2)}, Alcance ${herbalAnalysis.range.toFixed(2)}, Chance Efeito ${herbalAnalysis.effectChance.toFixed(2)}%
      `;
    }
    if (isOrigamiStyle) {
      spellContext += `

      **Análise do Origami:**
      - Papel: ${selectedOrigamiPaper}
      - Tamanho: ${selectedOrigamiSize}
      - Dobras: ${origamiFoldSequence.join(' -> ')}
      - Forma Final: ${selectedOrigamiShape}
      - Mecânicas do Origami: Dano +${origamiArtMechanics.damage.toFixed(2)}, Alcance +${origamiArtMechanics.range.toFixed(2)}, Chance Efeito +${origamiArtMechanics.effectChance.toFixed(0)}%
      `;
    }
    if (isCraftingStyle && craftingAnalysis) {
        spellContext += `

        **Análise do Artesanato:**
        - Nome Gerado: ${newSpell.name}
        - Descrição Gerada: """\n${newSpell.description}\n"""
        - Atributos Finais:
            - Dano/Cura: ${craftingArtMechanics.damage.toFixed(2)} (${craftingArtMechanics.isHealing ? 'Cura' : 'Dano'})
            - Durabilidade: ${craftingArtMechanics.durability} PD
            - Alcance: ${craftingArtMechanics.range.toFixed(2)}
            - Chance de Efeito: ${craftingArtMechanics.effectChance.toFixed(2)}%
        `;
    }


    startGeneratingConcept(async () => {
      const result = await createSpellConceptAction({
        spellContext,
        dndSpells: JSON.stringify(dndSpells),
      });

      if (result.success) {
        setNewSpell(prev => ({ 
          ...prev, 
          name: result.data.name,
          description: result.data.description,
          concept: result.data.concept
        }));
        toast({ title: `Conceito de ${determinedSpellType} Gerado!`, description: 'Nome e descrição foram criados.' });
      } else {
        toast({ variant: 'destructive', title: 'Erro na Geração', description: result.error });
      }
    });
  };

  const getSculptureWeight = (scale: SculptureScaleName | ''): number => {
    switch (scale) {
      case 'Miniatura': return ItemWeight['Muito leve'];
      case 'Pequena': return ItemWeight['Leve'];
      case 'Média': return ItemWeight['Relativo'];
      case 'Grande': return ItemWeight['Pesado'];
      case 'Monumental': return ItemWeight['Muito pesado'];
      default: return 0;
    }
  };

  const saveSpell = async () => {
    if (!newSpell.name || !newSpell.description) {
      toast({ variant: 'destructive', title: 'Campos obrigatórios', description: 'Gere um conceito ou escreva um nome e descrição.' });
      return;
    }
  
    if (isGastronomyStyle) {
      if (!gastronomyAnalysis) {
        toast({ variant: 'destructive', title: 'Análise Necessária', description: 'Analise seu prato antes de salvá-lo.' });
        return;
      }
      
      const gastronomyDetails: GastronomyDetails = {
        style: culinaryStyle as CulinaryStyleName,
        ingredients,
        recipe,
        elements: newSpell.elements,
        analysis: gastronomyAnalysis,
      };

      const newItem: Item = {
        id: Date.now().toString(),
        name: newSpell.name,
        description: newSpell.description,
        weight: ItemWeight['Muito leve'], // Default weight for one portion
        gastronomyDetails: gastronomyDetails,
      };

      setCharacter(prev => ({
        ...prev,
        inventory: {
          ...prev.inventory,
          items: [...prev.inventory.items, newItem],
        }
      }));

      toast({ title: 'Prato Salvo no Inventário!', description: `${newItem.name} foi adicionado à sua mochila.` });

    } else if (isCraftingStyle) {
       if (!craftingAnalysis || !selectedPieceType) {
        toast({ variant: 'destructive', title: 'Análise Necessária', description: 'Analise sua peça antes de salvá-la.' });
        return;
      }

      const craftingDetails: CraftingDetails = {
        pieceType: selectedPieceType,
        techniques: selectedCraftingTechniques,
        materials: selectedCraftingMaterials,
        activationMode: selectedActivationMode as CraftingActivationMode,
        elements: newSpell.elements,
        analysis: craftingAnalysis,
        durability: craftingAnalysis.finalAttributes.durabilidade,
      };

      const newItem: Item = {
        id: Date.now().toString(),
        name: newSpell.name,
        description: newSpell.description, // The full description from AI
        weight: ItemWeight['Leve'], // Placeholder, could be improved
        craftingDetails: craftingDetails,
      };

      setCharacter(prev => ({
        ...prev,
        inventory: {
          ...prev.inventory,
          items: [...prev.inventory.items, newItem],
        }
      }));

      toast({ title: 'Peça Criada e Salva no Inventário!', description: `${newItem.name} foi adicionada à sua mochila.` });


    } else if (isSculptureStyle && selectedScale && selectedScale !== 'Monumental') {
      const newSculptureItem: Item = {
        id: Date.now().toString(),
        name: newSpell.name,
        description: newSpell.description,
        weight: getSculptureWeight(selectedScale),
      };
  
      setCharacter(prev => ({
        ...prev,
        inventory: {
          ...prev.inventory,
          items: [...prev.inventory.items, newSculptureItem],
        }
      }));
  
      toast({ title: 'Escultura Salva!', description: `${newSculptureItem.name} foi adicionada ao seu inventário.` });
  
    } else {
      // Handle all other spells (and monumental sculptures) as before
      let finalEffectsList: string[] = [];
      if (spellMechanics.potentialEffects.length > 0) {
          const effectToTest = spellMechanics.potentialEffects[Math.floor(Math.random() * spellMechanics.potentialEffects.length)];
          const totalChance = effectToTest.chance;
          if (Math.random() * 100 < totalChance) {
               finalEffectsList.push(effectToTest.name);
          }
      }
  
      let drawingDataUri: string | undefined = undefined;
      if (isDrawingStyle && canvasRef.current) {
          try {
              drawingDataUri = await canvasRef.current.exportImage('png');
          } catch (e) {
              toast({ variant: 'destructive', title: 'Erro ao Salvar Desenho', description: 'Não foi possível exportar a imagem para salvar com a magia.' });
          }
      }
      
      let sculptureDrawingDataUri: string | undefined = undefined;
      if (isSculptureStyle && sculptureCanvasRef.current) {
          try {
              sculptureDrawingDataUri = await sculptureCanvasRef.current.exportImage('png');
          } catch (e) {
              toast({ variant: 'destructive', title: 'Erro ao Salvar Desenho da Escultura', description: 'Não foi possível exportar a imagem para salvar com a magia.' });
          }
      }
  
      const finalSpell: Spell = {
        id: Date.now().toString(),
        name: newSpell.name,
        elements: newSpell.elements,
        artisticStyles: newSpell.artisticStyles,
        description: newSpell.description,
        damageBonus: spellMechanics.totalDamagePoints,
        rangeBonus: spellMechanics.rangeBonus,
        areaBonus: spellMechanics.areaBonus,
        effects: finalEffectsList,
        castingCost: Math.round(estimatedCastingCost),
        poetry: isPoetryStyle ? poetryText : undefined,
        drawingDataUri: drawingDataUri,
        music: isMusicStyle ? { instruments: selectedInstruments, emotionText: emotionText } : undefined,
        dance: isDanceStyle && selectedDancePattern ? { styles: selectedDanceStyles, steps: danceSequence, pattern: selectedDancePattern } : undefined,
        martialArt: isMartialArtStyle ? { styles: selectedMaStyles, moves: martialArtsSequence } : undefined,
        sculpture: isSculptureStyle && sculptureAnalysis ? { materials: selectedMaterials, scale: selectedScale, drawingDataUri: sculptureDrawingDataUri } : undefined,
        prayer: isPrayerStyle && selectedTradition && prayerText && selectedFaithLevel ? { tradition: selectedTradition, prayerText: prayerText, regionalFaith: selectedFaithLevel } : undefined,
        mudra: isMudraStyle ? { sequence: mudraSequence.filter(s => s.dominant) } : undefined,
        herbalArrangement: isHerbalArrangementStyle ? { materials: herbalArrangement } : undefined,
        origami: isOrigamiStyle && selectedOrigamiPaper && selectedOrigamiSize && selectedOrigamiShape ? { paper: selectedOrigamiPaper, size: selectedOrigamiSize, folds: origamiFoldSequence, finalShape: selectedOrigamiShape } : undefined,
      }
  
      setCharacter(prev => ({ ...prev, spells: [...prev.spells, finalSpell] }));
      toast({ title: 'Magia Salva!', description: `${finalSpell.name} foi adicionada ao seu grimório.` });
    }
  
    // Reset state after saving
    setNewSpell(initialSpellState);
    setDrawingAnalysis(null);
    setPoetryAnalysis(null);
    setPoetryText('');
    setMusicAnalysis(null);
    setSelectedInstruments([]);
    setEmotionText('');
    setDanceAnalysis(null);
    setSelectedDanceStyles([]);
    setDanceSequence([]);
    setSelectedDancePattern('');
    setMartialArtsAnalysis(null);
    setSelectedMaStyles([]);
    setMartialArtsSequence([]);
    setSculptureAnalysis(null);
    setSelectedMaterials([]);
    setSelectedScale('');
    setPrayerAnalysis(null);
    setSelectedTradition('');
    setPrayerText('');
    setSelectedFaithLevel('');
    setMudraSequence(Array(maxMudraSpaces).fill({ dominant: null, secondary: null }));
    setHerbalArrangement([]);
    setHerbalAnalysis(null);
    setGastronomyAnalysis(null);
    setCulinaryStyle('');
    setIngredients('');
    setRecipe('');
    setSelectedOrigamiPaper('');
    setSelectedOrigamiSize('');
    setOrigamiFoldSequence([]);
    setSelectedOrigamiShape('');
    setCraftingAnalysis(null);
    setSelectedPieceType('');
    setSelectedCraftingTechniques([]);
    setSelectedCraftingMaterials([]);
    setSelectedActivationMode('');
    setBinding('Vinculado ao criador');
    setLastDeterminedSpellType(null);


    if (canvasRef.current) {
        canvasRef.current.clearCanvas();
    }
     if (sculptureCanvasRef.current) {
        sculptureCanvasRef.current.clearCanvas();
    }
  };
  
  const deleteSpell = (spellIdToDelete: string) => {
    const spellToDelete = character.spells.find(s => s.id === spellIdToDelete);
    setCharacter(prev => ({
      ...prev,
      spells: prev.spells.filter((spell) => spell.id !== spellIdToDelete)
    }));
    toast({
      title: 'Magia Removida',
      description: `${spellToDelete?.name} foi removida do seu grimório.`
    });
  };

  const showCenterBox = newSpell.elements.length > 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Criador de Magias</CardTitle>
          <CardDescription>Crie uma nova magia com ajuda de IA, baseada na mescla de elementos e estilos artísticos.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="spell-name">Nome Base da Magia (Opcional)</Label>
            <Input id="spell-name" value={newSpell.name} onChange={e => setNewSpell(prev => ({ ...prev, name: e.target.value }))} placeholder="Ex: Bola de Fogo Gótica" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <Label>Elementos (Ordem importa)</Label>
                <span className="text-xs text-muted-foreground">Máx: {maxElements}</span>
              </div>
              <div className="flex flex-col space-y-2">
                {elementOptions.map(elem => {
                  const Icon = ElementIcons[elem];
                  const isSelected = newSpell.elements.includes(elem);
                  const selectionNumber = newSpell.elements.indexOf(elem) + 1;
                  return (
                    <button 
                      key={elem} 
                      onClick={() => handleElementToggle(elem)} 
                      className={cn(
                        'p-2 border rounded-md flex items-center gap-3 text-left transition-all relative', 
                        isSelected 
                          ? 'bg-accent text-accent-foreground border-accent shadow-md' 
                          : 'bg-secondary/50 hover:bg-secondary'
                      )}
                    >
                       {isSelected && (
                        <span className="absolute -left-2 -top-2 bg-primary text-primary-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                          {selectionNumber}
                        </span>
                      )}
                      <Icon className="h-6 w-6" />
                      <span className="font-medium">{elem}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col items-start justify-center gap-4">
               {isDrawingStyle && (
                <Card className="w-full">
                  <CardHeader className='pb-2'>
                    <CardTitle className='text-lg'>Desenhe seu Símbolo</CardTitle>
                    <CardDescription>Máx. de {character.level * 3} formas.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ReactSketchCanvas
                      ref={canvasRef}
                      className="w-full h-64 border-2 border-dashed rounded-lg"
                      strokeWidth={4}
                      strokeColor="black"
                    />
                    <div className="flex gap-2 mt-2">
                      <Button onClick={analyzeDrawing} disabled={isAnalyzingDrawing} className='flex-1'>
                        {isAnalyzingDrawing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ScanLine className="mr-2 h-4 w-4" />}
                        Analisar Desenho
                      </Button>
                      <Button variant="outline" onClick={() => { canvasRef.current?.clearCanvas(); setDrawingAnalysis(null); } }><Eraser className="h-4 w-4" /></Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {isPoetryStyle && (
                <Card className="w-full">
                   <CardHeader className='pb-2'>
                    <CardTitle className='text-lg'>Escreva seu Poema</CardTitle>
                    <CardDescription>Máx. de {character.level * 4} versos.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      value={poetryText}
                      onChange={(e) => setPoetryText(e.target.value)}
                      rows={10}
                      className="w-full font-mono text-sm"
                      placeholder="Escreva sua poesia aqui..."
                    />
                     <div className="flex gap-2 mt-2">
                      <Button onClick={analyzePoetry} disabled={isAnalyzingPoetry} className='flex-1'>
                        {isAnalyzingPoetry ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <BookOpen className="mr-2 h-4 w-4" />}
                        Analisar Poema
                      </Button>
                       <Button variant="outline" onClick={() => { setPoetryText(''); setPoetryAnalysis(null); } }><Eraser className="h-4 w-4" /></Button>
                    </div>
                  </CardContent>
                </Card>
              )}

               {isMusicStyle && (
                 <Card className="w-full">
                   <CardHeader className="pb-2">
                     <CardTitle className="text-lg">Componha sua Música</CardTitle>
                     <CardDescription>Escolha até {maxInstruments} instrumentos e descreva a emoção.</CardDescription>
                   </CardHeader>
                   <CardContent className="space-y-4">
                     <div className="space-y-2">
                       <Label>Instrumentos</Label>
                       <div className="grid grid-cols-2 gap-2">
                         {(Object.keys(musicInstruments) as InstrumentName[]).sort().map(instrument => (
                           <Button
                             key={instrument}
                             variant={selectedInstruments.includes(instrument) ? 'default' : 'secondary'}
                             onClick={() => handleInstrumentToggle(instrument)}
                             className="text-xs h-auto py-1 justify-center"
                           >
                             {instrument}
                           </Button>
                         ))}
                       </div>
                     </div>
                     <div className="space-y-2">
                       <Label>Emoção / Atmosfera</Label>
                       <Textarea
                         value={emotionText}
                         onChange={(e) => setEmotionText(e.target.value)}
                         rows={4}
                         placeholder="Ex: Uma música de tristeza profunda que gradualmente se transforma em esperança radiante..."
                       />
                     </div>
                     <div className="flex gap-2 mt-2">
                       <Button onClick={analyzeMusic} disabled={isAnalyzingMusic} className="flex-1">
                         {isAnalyzingMusic ? <Loader2 className="h-4 w-4 animate-spin" /> : <Music className="h-4 w-4" />}
                         Analisar Música
                       </Button>
                       <Button variant="outline" onClick={() => { setEmotionText(''); setMusicAnalysis(null); setSelectedInstruments([]); }}>
                         <Eraser className="h-4 w-4" />
                       </Button>
                     </div>
                   </CardContent>
                 </Card>
               )}

              {isDanceStyle && (
                <Card className="w-full">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Coreografe sua Magia</CardTitle>
                    <CardDescription>Máx. {maxDanceStyles} estilos e {maxDanceSteps} passos.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Estilos de Dança</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {(Object.keys(danceStyles) as DanceStyleName[]).sort().map(style => (
                          <Button key={style} variant={selectedDanceStyles.includes(style) ? 'default' : 'secondary'} onClick={() => handleDanceStyleToggle(style)} className="text-xs h-auto py-1 justify-center">
                            {style}
                          </Button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Padrão Espacial</Label>
                      <Select value={selectedDancePattern} onValueChange={(v) => setSelectedDancePattern(v as keyof typeof spatialPatterns)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione um Padrão" />
                        </SelectTrigger>
                        <SelectContent>
                          {(Object.keys(spatialPatterns) as (keyof typeof spatialPatterns)[]).sort().map(pattern => (
                            <SelectItem key={pattern} value={pattern}>{pattern}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Sequência de Passos ({danceSequence.length}/{maxDanceSteps})</Label>
                      <div className="grid grid-cols-3 gap-1">
                        {(Object.keys(danceSteps) as DanceStepName[]).sort().map(step => (
                          <Button key={step} variant="outline" size="sm" onClick={() => addDanceStep(step)} className="text-xs h-auto py-1">
                            + {step}
                          </Button>
                        ))}
                      </div>
                      <ScrollArea className="h-24 w-full rounded-md border p-2">
                        {danceSequence.length > 0 ? (
                          <div className="flex flex-col gap-1">
                            {danceSequence.map((step, index) => (
                              <div key={index} className="flex justify-between items-center bg-secondary/50 p-1 rounded-sm text-sm">
                                <span>{index + 1}. {step}</span>
                                <Button variant="ghost" size="icon" className="h-5 w-5 text-destructive/70 hover:text-destructive" onClick={() => removeDanceStep(index)}>
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        ) : <p className="text-xs text-muted-foreground text-center pt-8">Adicione passos à sua sequência.</p>}
                      </ScrollArea>
                    </div>

                     <div className="flex gap-2 mt-2">
                       <Button onClick={analyzeDance} disabled={isAnalyzingDance} className="flex-1">
                         {isAnalyzingDance ? <Loader2 className="h-4 w-4 animate-spin" /> : <Footprints className="h-4 w-4" />}
                         Analisar Dança
                       </Button>
                       <Button variant="outline" onClick={() => { setDanceAnalysis(null); setSelectedDanceStyles([]); setDanceSequence([]); setSelectedDancePattern(''); }}>
                         <Eraser className="h-4 w-4" />
                       </Button>
                     </div>
                  </CardContent>
                </Card>
              )}
              
              {isMartialArtStyle && (
                <Card className="w-full">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Construa seu Combo</CardTitle>
                    <CardDescription>Máx. {maxMaStyles} estilos e {maxMaMoves} golpes.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Estilos Marciais</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {(Object.keys(martialArtsStyles) as MartialArtsStyleName[]).sort().map(style => (
                          <Button key={style} variant={selectedMaStyles.includes(style) ? 'default' : 'secondary'} onClick={() => handleMaStyleToggle(style)} className="text-xs h-auto py-1 justify-center">
                            {style}
                          </Button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Sequência de Golpes ({martialArtsSequence.length}/{maxMaMoves})</Label>
                      <div className="grid grid-cols-3 gap-1">
                        {(Object.keys(martialArtsMoves) as MartialArtsMoveName[]).sort().map(move => (
                          <Button key={move} variant="outline" size="sm" onClick={() => addMaMove(move)} className="text-xs h-auto py-1">
                            + {move}
                          </Button>
                        ))}
                      </div>
                      <ScrollArea className="h-24 w-full rounded-md border p-2">
                        {martialArtsSequence.length > 0 ? (
                          <div className="flex flex-col gap-1">
                            {martialArtsSequence.map((move, index) => (
                              <div key={index} className="flex justify-between items-center bg-secondary/50 p-1 rounded-sm text-sm">
                                <span>{index + 1}. {move}</span>
                                <Button variant="ghost" size="icon" className="h-5 w-5 text-destructive/70 hover:text-destructive" onClick={() => removeMaMove(index)}>
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        ) : <p className="text-xs text-muted-foreground text-center pt-8">Adicione golpes à sua sequência.</p>}
                      </ScrollArea>
                    </div>

                     <div className="flex gap-2 mt-2">
                       <Button onClick={analyzeMartialArts} disabled={isAnalyzingMartialArts} className="flex-1">
                         {isAnalyzingMartialArts ? <Loader2 className="h-4 w-4 animate-spin" /> : <HandMetal className="h-4 w-4" />}
                         Analisar Combo
                       </Button>
                       <Button variant="outline" onClick={() => { setMartialArtsAnalysis(null); setSelectedMaStyles([]); setMartialArtsSequence([]); }}>
                         <Eraser className="h-4 w-4" />
                       </Button>
                     </div>
                  </CardContent>
                </Card>
              )}

              {isSculptureStyle && (
                <Card className="w-full">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Crie sua Escultura</CardTitle>
                    <CardDescription>Máx. {maxSculptureMaterials} materiais.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                     <div className="space-y-2">
                      <Label>Materiais</Label>
                      <ScrollArea className="h-32 w-full">
                        <div className="grid grid-cols-2 gap-2 pr-4">
                          {(Object.keys(allSculptureMaterials) as SculptureMaterialName[]).sort().map(materialName => {
                             const material = allSculptureMaterials[materialName];
                             if (!material) return null;
                             return (
                               <div key={material.name} className="relative group">
                                <Button
                                  variant={selectedMaterials.includes(material.name as SculptureMaterialName) ? 'default' : 'secondary'}
                                  onClick={() => handleMaterialToggle(material.name as SculptureMaterialName)}
                                  className="w-full text-xs h-auto py-1 justify-center"
                                >
                                  {material.name}
                                </Button>
                                 {material.custom && (
                                  <Button
                                    variant="destructive"
                                    size="icon"
                                    className="absolute -top-2 -right-2 h-5 w-5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                    onClick={(e) => { e.stopPropagation(); handleDeleteCustomMaterial(material.name); }}
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </Button>
                                )}
                              </div>
                             )
                          })}
                        </div>
                      </ScrollArea>
                       <Dialog open={isMaterialDialogOpen} onOpenChange={setIsMaterialDialogOpen}>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="w-full mt-2">
                            <Plus className="mr-2 h-4 w-4" /> Adicionar Novo Material
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Criar Novo Material</DialogTitle>
                            <DialogDescription>
                              Descreva a aparência, origem e propriedades do material que você deseja criar. A IA irá analisá-lo e gerar seus atributos.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <Textarea
                              value={newMaterialDescription}
                              onChange={(e) => setNewMaterialDescription(e.target.value)}
                              placeholder="Ex: Madeira petrificada por um raio, com veios que brilham no escuro."
                              rows={5}
                            />
                            <div className="flex justify-end gap-2">
                              <DialogClose asChild>
                                <Button type="button" variant="secondary">Cancelar</Button>
                              </DialogClose>
                              <Button onClick={handleCreateNewMaterial} disabled={isAnalyzingNewMaterial}>
                                {isAnalyzingNewMaterial && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Analisar e Criar
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>

                     <div className="space-y-2">
                      <Label>Escala</Label>
                      <Select value={selectedScale} onValueChange={(v) => setSelectedScale(v as SculptureScaleName)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione uma Escala" />
                        </SelectTrigger>
                        <SelectContent>
                          {(Object.keys(sculptureScales) as SculptureScaleName[]).sort().map(scale => (
                            <SelectItem key={scale} value={scale}>{scale}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Desenho da Escultura</Label>
                      <ReactSketchCanvas
                        ref={sculptureCanvasRef}
                        className="w-full h-64 border-2 border-dashed rounded-lg"
                        strokeWidth={4}
                        strokeColor="black"
                      />
                    </div>
                    
                     <div className="flex gap-2 mt-2">
                       <Button onClick={analyzeSculpture} disabled={isAnalyzingSculpture || !selectedScale || selectedMaterials.length === 0} className="flex-1">
                         {isAnalyzingSculpture ? <Loader2 className="h-4 w-4 animate-spin" /> : <Hammer className="h-4 w-4" />}
                         Analisar Escultura
                       </Button>
                       <Button variant="outline" onClick={() => { setSculptureAnalysis(null); sculptureCanvasRef.current?.clearCanvas(); }}>
                         <Eraser className="h-4 w-4" />
                       </Button>
                     </div>

                  </CardContent>
                </Card>
              )}

              {isPrayerStyle && (
                <Card className="w-full">
                   <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Recite sua Oração</CardTitle>
                    <CardDescription>O poder da fé coletiva.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                       <Label>Tradição Espiritual</Label>
                      <Select value={selectedTradition} onValueChange={v => setSelectedTradition(v as SpiritualTraditionName)}>
                        <SelectTrigger><SelectValue placeholder="Selecione uma Tradição" /></SelectTrigger>
                        <SelectContent>
                          {(Object.keys(spiritualTraditions) as SpiritualTraditionName[]).sort().map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                     <div className="space-y-2">
                       <Label htmlFor="prayer-text">Escreva sua Oração</Label>
                        <Textarea
                          id="prayer-text"
                          value={prayerText}
                          onChange={(e) => setPrayerText(e.target.value)}
                          placeholder="Ex: Ó Senhor do Sol Flamejante, que nunca falha em nascer..."
                          rows={6}
                        />
                    </div>
                     <div className="space-y-2">
                       <Label>Índice de Fé Regional (IFR)</Label>
                      <Select value={selectedFaithLevel} onValueChange={v => setSelectedFaithLevel(v as RegionalFaithLevelName)}>
                        <SelectTrigger><SelectValue placeholder="Selecione a força da fé" /></SelectTrigger>
                        <SelectContent>
                          {(Object.keys(regionalFaithLevels) as RegionalFaithLevelName[]).map(f => <SelectItem key={f} value={f}>{f} ({regionalFaithLevels[f].range})</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <Button 
                        onClick={analyzePrayer} 
                        disabled={isAnalyzingPrayer || !selectedTradition || !prayerText || !selectedFaithLevel}
                        className="flex-1"
                      >
                        {isAnalyzingPrayer ? <Loader2 className="h-4 w-4 animate-spin" /> : <Church className="h-4 w-4" />}
                        Analisar Oração
                      </Button>
                      <Button variant="outline" onClick={() => { setPrayerAnalysis(null); setPrayerText(''); }}>
                        <Eraser className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
              
             {isMudraStyle && mudraSequence.length > 0 && (
                <Card className="w-full">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Construa sua Sequência de Mudras</CardTitle>
                    <CardDescription>Máx. {maxMudraSpaces} espaços.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                     <div className="space-y-2">
                      <Label>Sequência de Mudras</Label>
                       <ScrollArea className="h-96">
                         <div className="space-y-2 pr-4">
                          {mudraSequence.map((slot, index) => (
                            <div key={index} className="p-2 border rounded-md bg-secondary/30">
                              <div className="flex items-center justify-between mb-2">
                                <Label className="font-semibold">Espaço {index + 1}</Label>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-6 w-6">
                                      <GripVertical className="h-4 w-4 text-muted-foreground" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => handleMudraChange(index, 'dominant', null)}>Limpar Dominante</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleMudraChange(index, 'secondary', null)}>Limpar Secundário</DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem onClick={() => { handleMudraChange(index, 'dominant', null); handleMudraChange(index, 'secondary', null); }} className="text-destructive">
                                      Limpar Espaço
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant={slot.dominant ? 'secondary' : 'outline'} className="flex-col h-16">
                                      <span className="text-xs text-muted-foreground">Dominante</span>
                                      <span className="font-semibold">{slot.dominant || 'Selecionar'}</span>
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent className="w-56 max-h-60 overflow-y-auto">
                                    {(Object.keys(mudras) as MudraName[]).sort().map((mudraName) => (
                                      <DropdownMenuItem key={mudraName} onSelect={() => handleMudraChange(index, 'dominant', mudraName)}>
                                        {mudraName}
                                      </DropdownMenuItem>
                                    ))}
                                  </DropdownMenuContent>
                                </DropdownMenu>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant={slot.secondary ? 'secondary' : 'outline'} className="flex-col h-16 w-full" disabled={!slot.dominant}>
                                      <span className="text-xs text-muted-foreground">Secundário</span>
                                      <span className="font-semibold">{slot.secondary || 'Selecionar'}</span>
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent className="w-56 max-h-60 overflow-y-auto">
                                    {(Object.keys(mudras) as MudraName[]).sort().map((mudraName) => (
                                      <DropdownMenuItem key={mudraName} onSelect={() => handleMudraChange(index, 'secondary', mudraName)}>
                                        {mudraName}
                                      </DropdownMenuItem>
                                    ))}
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    </div>
                     <div className="flex gap-2 mt-4">
                      <Button variant="outline" onClick={() => { setMudraSequence(Array(maxMudraSpaces).fill({ dominant: null, secondary: null })); }} className="flex-1">
                        <Eraser className="mr-2 h-4 w-4" />
                        Limpar Tudo
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {isHerbalArrangementStyle && (
                <Card className="w-full">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Componha seu Arranjo Herbal</CardTitle>
                    <CardDescription>Máx. {maxHerbalMaterials} materiais. A soma das proporções deve ser 100%.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="w-full" disabled={herbalArrangement.length >= maxHerbalMaterials}>
                          <Plus className="mr-2 h-4 w-4" /> Adicionar Material
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-[300px] max-h-80 overflow-y-auto">
                        {(Object.keys(herbalMaterials) as HerbalMaterialName[]).sort().map(material => (
                          <DropdownMenuItem key={material} onSelect={() => addHerbalMaterial(material)}>
                            {material}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                    
                    <ScrollArea className="h-64 w-full pr-4">
                      <div className="space-y-4">
                        {herbalArrangement.map((material) => (
                          <div key={material.name} className="p-3 border rounded-lg bg-secondary/30 space-y-3">
                            <div className="flex justify-between items-center">
                              <Label className="font-bold text-base">{material.name}</Label>
                              <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => removeHerbalMaterial(material.name as HerbalMaterialName)}>
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                            <div className="space-y-2">
                              <Label>Proporção: {material.proportion}%</Label>
                               <Slider
                                value={[material.proportion]}
                                onValueChange={(value) => updateHerbalMaterial(material.name as HerbalMaterialName, 'proportion', value[0])}
                                max={100}
                                step={1}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>Posição</Label>
                              <Select value={material.position} onValueChange={(value) => updateHerbalMaterial(material.name as HerbalMaterialName, 'position', value)}>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {(Object.keys(herbalPositions) as HerbalPositionCode[]).map(posCode => (
                                      <SelectItem key={posCode} value={posCode}>{posCode}: {herbalPositions[posCode]}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                    
                     {herbalArrangement.length > 0 && totalProportion !== 100 && (
                      <p className="text-destructive font-semibold text-sm text-center">
                        A soma das proporções deve ser 100%. Soma atual: {totalProportion}%.
                      </p>
                    )}

                    <div className="flex gap-2 mt-2">
                       <Button onClick={calculateHerbalAttributes} disabled={totalProportion !== 100 || herbalArrangement.length === 0} className="flex-1">
                        <Calculator className="mr-2 h-4 w-4" />
                        Calcular Atributos
                       </Button>
                       <Button variant="outline" onClick={() => { setHerbalArrangement([]); setHerbalAnalysis(null); }}>
                         <Eraser className="h-4 w-4" />
                       </Button>
                     </div>
                  </CardContent>
                </Card>
              )}
              
               {isGastronomyStyle && (
                <Card className="w-full">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Crie sua Receita Mágica</CardTitle>
                    <CardDescription>Descreva sua obra-prima culinária.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Estilo Culinário</Label>
                      <Select value={culinaryStyle} onValueChange={v => setCulinaryStyle(v as CulinaryStyleName)}>
                        <SelectTrigger><SelectValue placeholder="Selecione um Estilo" /></SelectTrigger>
                        <SelectContent>
                          {(Object.keys(culinaryStyles) as CulinaryStyleName[]).sort().map(style => (
                            <SelectItem key={style} value={style}>{style}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Ingredientes (separados por vírgula)</Label>
                      <Textarea 
                        value={ingredients}
                        onChange={e => setIngredients(e.target.value)}
                        placeholder="Ex: Carne vermelha, batata, cenoura, pimenta..."
                        rows={3}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Receita (Passo a Passo)</Label>
                      <Textarea 
                        value={recipe}
                        onChange={e => setRecipe(e.target.value)}
                        placeholder="1. Sele a carne em fogo alto.\n2. Adicione os vegetais e cozinhe lentamente.\n3. Tempere e sirva."
                        rows={8}
                      />
                    </div>
                    <div className="flex gap-2 mt-2">
                      <Button 
                        onClick={analyzeGastronomy}
                        disabled={isAnalyzingGastronomy || !culinaryStyle || !ingredients || !recipe}
                        className="flex-1"
                      >
                        {isAnalyzingGastronomy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ChefHat className="h-4 w-4 mr-2" />}
                        Analisar Prato
                      </Button>
                      <Button variant="outline" onClick={() => { setGastronomyAnalysis(null); setCulinaryStyle(''); setIngredients(''); setRecipe(''); }}>
                        <Eraser className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
              
               {isOrigamiStyle && (
                <Card className="w-full">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Dobre sua Magia</CardTitle>
                    <CardDescription>Máx. {maxOrigamiFolds} dobras.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                     <div className="space-y-2">
                        <Label>Papel</Label>
                        <Select value={selectedOrigamiPaper} onValueChange={v => setSelectedOrigamiPaper(v)}>
                          <SelectTrigger><SelectValue placeholder="Selecione um Papel" /></SelectTrigger>
                          <SelectContent className="max-h-80">
                             {Object.values(allOrigamiPapers).sort((a,b) => a.name.localeCompare(b.name)).map(paper => (
                                <SelectItem key={paper.name} value={paper.name}>
                                    <div className="flex justify-between w-full">
                                        <span>{paper.name}</span>
                                        {paper.custom && (
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-5 w-5 ml-2 text-destructive/70 hover:text-destructive"
                                                onMouseDown={(e) => e.stopPropagation()} // Prevent dropdown from closing
                                                onClick={(e) => { e.stopPropagation(); handleDeleteCustomPaper(paper.name); }}
                                            >
                                                <Trash2 className="h-3 w-3" />
                                            </Button>
                                        )}
                                    </div>
                                </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Dialog open={isPaperDialogOpen} onOpenChange={setIsPaperDialogOpen}>
                            <DialogTrigger asChild>
                                <Button variant="outline" className="w-full mt-2">
                                    <Plus className="mr-2 h-4 w-4" /> Adicionar Novo Papel
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Criar Novo Papel de Origami</DialogTitle>
                                    <DialogDescription>
                                        Descreva a aparência, origem e propriedades do papel que você deseja criar. A IA irá analisá-lo e gerar seus atributos.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4">
                                    <Textarea
                                        value={newPaperDescription}
                                        onChange={(e) => setNewPaperDescription(e.target.value)}
                                        placeholder="Ex: Papel feito com escamas de dragão moídas, resistente ao fogo e com um brilho iridescente."
                                        rows={5}
                                    />
                                    <div className="flex justify-end gap-2">
                                        <DialogClose asChild>
                                            <Button type="button" variant="secondary">Cancelar</Button>
                                        </DialogClose>
                                        <Button onClick={handleCreateNewPaper} disabled={isAnalyzingNewOrigamiPaper}>
                                            {isAnalyzingNewOrigamiPaper && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                            Analisar e Criar
                                        </Button>
                                    </div>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Tamanho</Label>
                        <Select value={selectedOrigamiSize} onValueChange={v => setSelectedOrigamiSize(v as OrigamiSize)}>
                          <SelectTrigger><SelectValue placeholder="Selecione um Tamanho" /></SelectTrigger>
                          <SelectContent>
                            {(Object.keys(origamiSizes) as (keyof typeof origamiSizes)[]).map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Forma Final</Label>
                        <Select value={selectedOrigamiShape} onValueChange={v => setSelectedOrigamiShape(v as OrigamiFinalShape)}>
                          <SelectTrigger><SelectValue placeholder="Selecione uma Forma" /></SelectTrigger>
                          <SelectContent>
                            {(Object.keys(origamiFinalShapes) as (keyof typeof origamiFinalShapes)[]).sort().map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    

                    <div className="space-y-2">
                      <Label>Sequência de Dobras ({origamiFoldSequence.length}/{maxOrigamiFolds})</Label>
                       <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" className="w-full" disabled={origamiFoldSequence.length >= maxOrigamiFolds}>
                            <Plus className="mr-2 h-4 w-4" /> Adicionar Dobra
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-[300px] max-h-80 overflow-y-auto">
                          {(Object.keys(origamiFolds) as (keyof typeof origamiFolds)[]).sort().map(fold => (
                            <DropdownMenuItem key={fold} onSelect={() => addOrigamiFold(fold as OrigamiFold)}>
                              {fold}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                      <ScrollArea className="h-32 w-full rounded-md border p-2">
                        {origamiFoldSequence.length > 0 ? (
                           <div className="flex flex-col gap-1">
                            {origamiFoldSequence.map((fold, index) => (
                              <div key={index} className="flex justify-between items-center bg-secondary/50 p-1 rounded-sm text-sm">
                                <span>{index + 1}. {fold}</span>
                                <Button variant="ghost" size="icon" className="h-5 w-5 text-destructive/70 hover:text-destructive" onClick={() => removeOrigamiFold(index)}>
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        ) : <p className="text-xs text-muted-foreground text-center pt-12">Adicione dobras à sua sequência.</p>}
                      </ScrollArea>
                    </div>

                    <div className="flex gap-2 mt-2">
                       <Button variant="outline" className="flex-1" onClick={() => { setOrigamiFoldSequence([]); }}>
                         <Eraser className="h-4 w-4 mr-2" />
                         Limpar Dobras
                       </Button>
                     </div>
                  </CardContent>
                </Card>
              )}
              
                {isCraftingStyle && (
                    <Card className="w-full">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg">Crie sua Peça de Artesanato</CardTitle>
                            <CardDescription>
                                Técnicas: {maxCraftingTechniques}, Materiais: {maxCraftingMaterials}.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>Tipo de Peça</Label>
                                <Select value={selectedPieceType} onValueChange={(v) => setSelectedPieceType(v as CraftingPieceType)}>
                                    <SelectTrigger><SelectValue placeholder="Selecione o que você vai criar" /></SelectTrigger>
                                    <SelectContent>
                                        {Object.keys(allCraftingPieces).sort().map(p => (
                                             <SelectItem key={p} value={p}>
                                                <div className="flex justify-between w-full">
                                                    <span>{p}</span>
                                                    {allCraftingPieces[p].custom && (
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-5 w-5 ml-2 text-destructive/70 hover:text-destructive"
                                                            onMouseDown={(e) => e.stopPropagation()}
                                                            onClick={(e) => { e.stopPropagation(); handleDeleteCustomPiece(p); }}
                                                        >
                                                            <Trash2 className="h-3 w-3" />
                                                        </Button>
                                                    )}
                                                </div>
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                 <Dialog open={isPieceDialogOpen} onOpenChange={setIsPieceDialogOpen}>
                                    <DialogTrigger asChild>
                                        <Button variant="outline" className="w-full mt-2">
                                            <Plus className="mr-2 h-4 w-4" /> Criar Peça Nova
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Criar Novo Tipo de Peça</DialogTitle>
                                            <DialogDescription>
                                                Descreva a nova peça que você quer criar. A IA irá gerar seus atributos de jogo.
                                            </DialogDescription>
                                        </DialogHeader>
                                        <div className="space-y-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="new-piece-name">Nome da Peça</Label>
                                                <Input
                                                    id="new-piece-name"
                                                    value={newPieceName}
                                                    onChange={(e) => setNewPieceName(e.target.value)}
                                                    placeholder="Ex: Brinco sussurrante"
                                                />
                                            </div>
                                             <div className="space-y-2">
                                                <Label htmlFor="new-piece-description">Descrição da Peça</Label>
                                                <Textarea
                                                    id="new-piece-description"
                                                    value={newPieceDescription}
                                                    onChange={(e) => setNewPieceDescription(e.target.value)}
                                                    placeholder="Descreva a função e aparência da peça. Ex: Um brinco que permite ao usuário ouvir sussurros distantes ou pensamentos superficiais."
                                                    rows={4}
                                                />
                                            </div>
                                            <div className="flex justify-end gap-2">
                                                <DialogClose asChild>
                                                    <Button type="button" variant="secondary">Cancelar</Button>
                                                </DialogClose>
                                                <Button onClick={handleCreateNewCraftingPiece} disabled={isAnalyzingNewCraftingPiece}>
                                                    {isAnalyzingNewCraftingPiece && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                                    Analisar e Criar
                                                </Button>
                                            </div>
                                        </div>
                                    </DialogContent>
                                </Dialog>
                            </div>
                            <div className="space-y-2">
                                <Label>Técnicas ({selectedCraftingTechniques.length}/{maxCraftingTechniques})</Label>
                                <ScrollArea className="h-28 border rounded-md p-2">
                                    <div className="grid grid-cols-2 gap-2">
                                        {Object.keys(allCraftingTechniques).sort().map(t => (
                                             <div key={t} className="relative group">
                                                <Button variant={selectedCraftingTechniques.includes(t) ? 'default' : 'secondary'} onClick={() => handleCraftingTechniqueToggle(t)} className="w-full text-xs h-auto py-1 justify-center">{t}</Button>
                                                {allCraftingTechniques[t].custom && (
                                                    <Button
                                                        variant="destructive"
                                                        size="icon"
                                                        className="absolute -top-2 -right-2 h-5 w-5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                                        onClick={(e) => { e.stopPropagation(); handleDeleteCustomTechnique(t); }}
                                                    >
                                                        <Trash2 className="h-3 w-3" />
                                                    </Button>
                                                )}
                                             </div>
                                        ))}
                                    </div>
                                </ScrollArea>
                                 <Dialog open={isTechniqueDialogOpen} onOpenChange={setIsTechniqueDialogOpen}>
                                    <DialogTrigger asChild>
                                        <Button variant="outline" className="w-full mt-2">
                                            <Plus className="mr-2 h-4 w-4" /> Criar Técnica Nova
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Criar Nova Técnica de Artesanato</DialogTitle>
                                            <DialogDescription>
                                                Descreva a nova técnica que você quer criar. A IA irá gerar seus atributos de jogo.
                                            </DialogDescription>
                                        </DialogHeader>
                                        <div className="space-y-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="new-technique-name">Nome da Técnica</Label>
                                                <Input
                                                    id="new-technique-name"
                                                    value={newTechniqueName}
                                                    onChange={(e) => setNewTechniqueName(e.target.value)}
                                                    placeholder="Ex: Atadura de Nós Rúnicos"
                                                />
                                            </div>
                                             <div className="space-y-2">
                                                <Label htmlFor="new-technique-description">Descrição da Técnica</Label>
                                                <Textarea
                                                    id="new-technique-description"
                                                    value={newTechniqueDescription}
                                                    onChange={(e) => setNewTechniqueDescription(e.target.value)}
                                                    placeholder="Descreva a filosofia e o método da técnica. Ex: Uma forma de atar nós que formam runas, criando armaduras de tecido flexíveis e protetoras."
                                                    rows={4}
                                                />
                                            </div>
                                            <div className="flex justify-end gap-2">
                                                <DialogClose asChild>
                                                    <Button type="button" variant="secondary">Cancelar</Button>
                                                </DialogClose>
                                                <Button onClick={handleCreateNewCraftingTechnique} disabled={isAnalyzingNewCraftingTechnique}>
                                                    {isAnalyzingNewCraftingTechnique && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                                    Analisar e Criar
                                                </Button>
                                            </div>
                                        </div>
                                    </DialogContent>
                                </Dialog>
                            </div>
                            <div className="space-y-2">
                                <Label>Materiais ({selectedCraftingMaterials.length}/{maxCraftingMaterials})</Label>
                                <ScrollArea className="h-28 border rounded-md p-2">
                                    <div className="grid grid-cols-2 gap-2">
                                        {Object.keys(allCraftingMaterials).sort().map(m => (
                                             <div key={m} className="relative group">
                                                <Button variant={selectedCraftingMaterials.includes(m) ? 'default' : 'secondary'} onClick={() => handleCraftingMaterialToggle(m)} className="w-full text-xs h-auto py-1 justify-center">{m}</Button>
                                                {allCraftingMaterials[m].custom && (
                                                    <Button
                                                        variant="destructive"
                                                        size="icon"
                                                        className="absolute -top-2 -right-2 h-5 w-5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                                        onClick={(e) => { e.stopPropagation(); handleDeleteCustomCraftingMaterial(m); }}
                                                    >
                                                        <Trash2 className="h-3 w-3" />
                                                    </Button>
                                                )}
                                             </div>
                                        ))}
                                    </div>
                                </ScrollArea>
                                 <Dialog open={isCraftingMaterialDialogOpen} onOpenChange={setIsCraftingMaterialDialogOpen}>
                                    <DialogTrigger asChild>
                                        <Button variant="outline" className="w-full mt-2">
                                            <Plus className="mr-2 h-4 w-4" /> Criar Material Novo
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Criar Novo Material de Artesanato</DialogTitle>
                                            <DialogDescription>
                                                Descreva o novo material que você quer criar. A IA irá gerar seus atributos de jogo.
                                            </DialogDescription>
                                        </DialogHeader>
                                        <div className="space-y-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="new-crafting-material-name">Nome do Material</Label>
                                                <Input
                                                    id="new-crafting-material-name"
                                                    value={newCraftingMaterialName}
                                                    onChange={(e) => setNewCraftingMaterialName(e.target.value)}
                                                    placeholder="Ex: Fibra de Casca Lunar"
                                                />
                                            </div>
                                             <div className="space-y-2">
                                                <Label htmlFor="new-crafting-material-description">Descrição do Material</Label>
                                                <Textarea
                                                    id="new-crafting-material-description"
                                                    value={newCraftingMaterialDescription}
                                                    onChange={(e) => setNewCraftingMaterialDescription(e.target.value)}
                                                    placeholder="Descreva a origem, aparência e propriedades do material. Ex: Fibra resistente retirada da casca de árvores ancestrais que só crescem sob a luz da lua, emitindo um brilho prateado."
                                                    rows={4}
                                                />
                                            </div>
                                            <div className="flex justify-end gap-2">
                                                <DialogClose asChild>
                                                    <Button type="button" variant="secondary">Cancelar</Button>
                                                </DialogClose>
                                                <Button onClick={handleCreateNewCraftingMaterial} disabled={isAnalyzingNewCraftingMaterial}>
                                                    {isAnalyzingNewCraftingMaterial && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                                    Analisar e Criar
                                                </Button>
                                            </div>
                                        </div>
                                    </DialogContent>
                                </Dialog>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Modo de Ativação</Label>
                                    <Select value={selectedActivationMode} onValueChange={(v) => setSelectedActivationMode(v as CraftingActivationMode)}>
                                        <SelectTrigger><SelectValue placeholder="Selecione o modo" /></SelectTrigger>
                                        <SelectContent>
                                            {craftingActivationModes.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Vínculo</Label>
                                    <Select value={binding} onValueChange={(v) => setBinding(v as 'Vinculado ao criador' | 'Universal')}>
                                        <SelectTrigger><SelectValue placeholder="Selecione o vínculo" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Vinculado ao criador">Vinculado ao criador</SelectItem>
                                            <SelectItem value="Universal">Universal</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                             <div className="flex gap-2 mt-2">
                               <Button onClick={analyzeCrafting} disabled={isAnalyzingCrafting || !selectedPieceType || selectedCraftingTechniques.length === 0 || selectedCraftingMaterials.length === 0 || !selectedActivationMode} className="flex-1">
                                 {isAnalyzingCrafting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
                                 Analisar Peça
                               </Button>
                               <Button variant="outline" onClick={() => { setCraftingAnalysis(null); setSelectedPieceType(''); setSelectedCraftingTechniques([]); setSelectedCraftingMaterials([]); setSelectedActivationMode(''); }}>
                                 <Eraser className="h-4 w-4" />
                               </Button>
                             </div>
                        </CardContent>
                    </Card>
                )}


              {showCenterBox ? (
                 <div className="w-full h-full min-h-[200px] flex flex-col text-left p-4 border-2 border-dashed rounded-lg text-muted-foreground">
                    <h4 className="text-lg font-semibold text-foreground mb-2">Atributos do Feitiço</h4>
                    
                    <div className="mb-2">
                        <p className='text-sm'><span className="font-semibold">Elementos:</span> {newSpell.elements.join(', ')} {newSpell.concept ? `-> ${newSpell.concept}`: ''}</p>
                    </div>

                    {isDrawingStyle && drawingAnalysis && (
                      <div className="mb-2 text-sm">
                          <p><span className="font-semibold">Tema do Desenho:</span> {drawingAnalysis.theme}</p>
                          <p><span className="font-semibold">Formas:</span> {drawingAnalysis.shapes.join(', ')}</p>
                      </div>
                    )}
                     {isPoetryStyle && poetryAnalysis && (
                      <div className="mb-2 text-sm">
                          <p><span className="font-semibold">Tema do Poema:</span> {poetryAnalysis.theme}</p>
                          <p><span className="font-semibold">Forma:</span> {poetryAnalysis.form}</p>
                      </div>
                    )}
                    {isMusicStyle && musicAnalysis && (
                       <div className="mb-2 text-sm">
                          <p><span className="font-semibold">Instrumentos:</span> {musicAnalysis.instruments.join(', ')}</p>
                          <p><span className="font-semibold">Emoção:</span> {musicAnalysis.dominantEmotion}</p>
                          <p><span className="font-semibold">Forma:</span> {musicAnalysis.finalAttributes.form}</p>
                      </div>
                    )}
                    {isDanceStyle && danceAnalysis && (
                       <div className="mb-2 text-sm">
                          <p><span className="font-semibold">Estilos:</span> {selectedDanceStyles.join(', ')}</p>
                          <p><span className="font-semibold">Padrão:</span> {selectedDancePattern}</p>
                          <p><span className="font-semibold">Forma:</span> {danceAnalysis.finalAttributes.form}</p>
                      </div>
                    )}
                    {isMartialArtStyle && martialArtsAnalysis && (
                       <div className="mb-2 text-sm">
                          <p><span className="font-semibold">Estilos:</span> {selectedMaStyles.join(', ')}</p>
                      </div>
                    )}
                    {isSculptureStyle && sculptureAnalysis && (
                      <div className="mb-2 text-sm">
                        <p><span className="font-semibold">Análise da Forma:</span> {sculptureAnalysis.analysisText}</p>
                      </div>
                    )}
                     {isPrayerStyle && (
                        <div className="mb-2 text-sm">
                            {selectedTradition && <p><span className="font-semibold">Tradição:</span> {selectedTradition}</p>}
                            {selectedFaithLevel && <p><span className="font-semibold">Fé Regional:</span> {selectedFaithLevel} ({regionalFaithLevels[selectedFaithLevel].multiplier}x)</p>}
                            {prayerAnalysis?.prayerType && <p><span className="font-semibold">Tipo Inferido:</span> {prayerAnalysis.prayerType}</p>}
                        </div>
                    )}
                    {isMudraStyle && (
                      <div className="mb-2 text-sm">
                          <p><span className="font-semibold">Sequência:</span> {mudraSequence.filter(s => s.dominant).map(s => s.dominant).join(' -> ')}</p>
                      </div>
                    )}
                    {isHerbalArrangementStyle && herbalAnalysis && (
                      <div className="mb-2 text-sm">
                        <p><span className="font-semibold">Arranjo:</span> {herbalArrangement.map(m => m.name).join(', ')}</p>
                      </div>
                    )}
                    {isGastronomyStyle && gastronomyAnalysis && (
                       <div className="mb-2 text-sm">
                        <p><span className="font-semibold">Estilo:</span> {culinaryStyle}</p>
                        <p><span className="font-semibold">Porções:</span> {gastronomyAnalysis.finalAttributes.portions}</p>
                      </div>
                    )}
                    {isOrigamiStyle && (
                      <div className="mb-2 text-sm">
                        <p><span className="font-semibold">Papel:</span> {selectedOrigamiPaper}</p>
                        <p><span className="font-semibold">Forma:</span> {selectedOrigamiShape}</p>
                      </div>
                    )}
                     {isCraftingStyle && craftingAnalysis && (
                      <div className="mb-2 text-sm">
                        <p><span className="font-semibold">Peça:</span> {selectedPieceType}</p>
                        <p><span className="font-semibold">Durabilidade:</span> {craftingArtMechanics.durability} PD</p>
                      </div>
                    )}


                    <ul className="space-y-1 text-sm mt-2">
                      <li>
                        <span className="font-semibold">{spellMechanics.isHealing ? 'Cura' : 'Dano'}:</span> {spellMechanics.damageDice} ({spellMechanics.totalDamagePoints.toFixed(2)} pts)
                      </li>
                      <li><span className="font-semibold">Alcance:</span> {spellMechanics.rangeBonus.toFixed(2)} metros</li>
                      <li><span className="font-semibold">Área:</span> {spellMechanics.areaBonus.toFixed(2)} metros</li>
                    </ul>
                    <h5 className="text-md font-semibold text-foreground mt-3 mb-1">Efeitos Potenciais:</h5>
                    <ul className="space-y-1 text-sm">
                      {spellMechanics.potentialEffects.length > 0 ? spellMechanics.potentialEffects.map((effect, index) => (
                        <li key={index} className="text-muted-foreground">
                          {effect.name} ({effect.chance.toFixed(0)}%)
                        </li>
                      )) : <li>Nenhum</li>}
                    </ul>
                 </div>
              ) : (
                <div className="w-full h-full min-h-[200px] flex items-center justify-center text-center p-4 border-2 border-dashed rounded-lg bg-muted/20 text-muted-foreground/60">
                    Selecione um Elemento para ver as mecânicas.
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <Label>Estilos Artísticos</Label>
                <span className="text-xs text-muted-foreground">Máx: {maxArtisticStyles}</span>
              </div>
              <div className="flex flex-col space-y-2">
                {artisticStyleOptions.map(style => (
                  <Button 
                    key={style} 
                    variant={newSpell.artisticStyles.includes(style) ? 'default' : 'secondary'} 
                    onClick={() => handleStyleToggle(style)}
                    className="justify-start gap-2"
                  >
                    {style === 'Arranjo Herbal' && <Leaf size={16} />}
                    {style === 'Arte Marcial' && <HandMetal size={16} />}
                    {style === 'Artesanato' && <Wand2 size={16} />}
                    {style === 'Dança' && <Footprints size={16} />}
                    {style === 'Desenho' && <ScanLine size={16} />}
                    {style === 'Escultura' && <Hammer size={16} />}
                    {style === 'Gastronomia' && <ChefHat size={16} />}
                    {style === 'Mudra' && <Hand size={16} />}
                    {style === 'Música' && <Music size={16} />}
                    {style === 'Oração' && <Church size={16} />}
                    {style === 'Origami' && <Paperclip size={16} />}
                    {style === 'Poesia' && <BookOpen size={16} />}
                    {style}
                  </Button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="relative">
            <Button onClick={generateConcept} disabled={isGeneratingConcept || newSpell.elements.length === 0 || newSpell.artisticStyles.length === 0} className="w-full">
              {isGeneratingConcept ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              Gerar Conceito e Descrição com IA
            </Button>
            {lastDeterminedSpellType && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1 bg-secondary text-secondary-foreground text-xs font-semibold rounded-full shadow-lg">
                Tipo Gerado: {lastDeterminedSpellType}
              </div>
            )}
          </div>


          <div className="space-y-2">
            <Label htmlFor="spell-name-generated">Nome Gerado</Label>
            <Input id="spell-name-generated" value={newSpell.name} onChange={e => setNewSpell(prev => ({ ...prev, name: e.target.value }))} placeholder="O nome da sua magia aparecerá aqui..."/>
          </div>

          <div className="space-y-2">
            <Label htmlFor="spell-description">Descrição Gerada</Label>
            <Textarea id="spell-description" value={newSpell.description} onChange={e => setNewSpell(prev => ({ ...prev, description: e.target.value }))} rows={5} placeholder="A descrição da sua magia aparecerá aqui..."/>
          </div>

          {newSpell.description && (
            <div className="space-y-2 rounded-lg border bg-secondary/50 p-4">
              <Label>Custo de Conjuração Estimado</Label>
              <p className="text-2xl font-bold text-primary">{Math.round(estimatedCastingCost)} PE</p>
              <p className="text-xs text-muted-foreground">
                Baseado nos atributos atuais da magia e do seu personagem.
              </p>
            </div>
          )}

          <Button onClick={saveSpell} className="w-full bg-green-600 hover:bg-green-700">
            <Plus className="mr-2 h-4 w-4" /> Salvar Magia
          </Button>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Grimório</CardTitle>
          <CardDescription>Suas magias salvas.</CardDescription>
        </CardHeader>
        <CardContent>
          {character.spells.length > 0 ? (
            <Accordion type="single" collapsible className="w-full">
              {character.spells.map((spell) => (
                <AccordionItem key={spell.id} value={spell.id}>
                  <AccordionTrigger className="hover:no-underline">
                    <div className="flex justify-between items-center w-full pr-4">
                      <span className="font-semibold text-primary">{spell.name}</span>
                       <div className="flex gap-1">
                          {spell.elements.map(elem => {
                              const Icon = ElementIcons[elem];
                              return <Icon key={elem} className="h-4 w-4 text-muted-foreground" title={elem} />;
                          })}
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-4">
                    <p className="text-sm whitespace-pre-wrap font-body italic">{spell.description}</p>
                     <div className="text-xs text-muted-foreground space-y-1 border-t pt-2">
                        <p>{spell.damageBonus > 0 ? `Dano: ${damageToDice(spell.damageBonus)} | ` : ''}Alcance: {spell.rangeBonus.toFixed(2)}m | Área: {spell.areaBonus.toFixed(2)}m | Custo de Conjuração: {Math.round(spell.castingCost)} PE</p>
                        <p>Efeitos: {spell.effects.length > 0 ? spell.effects.join(', ') : 'Nenhum'}</p>
                    </div>
                    <div className="flex justify-between items-center">
                       <div className="flex items-center gap-2">
                        <div className="flex flex-wrap gap-1">
                          {spell.artisticStyles.map(style => <span key={style} className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full">{style}</span>)}
                        </div>
                        {(spell.poetry || spell.drawingDataUri || spell.music || spell.dance || spell.martialArt || spell.sculpture || spell.prayer || spell.mudra || spell.herbalArrangement || spell.gastronomy || spell.origami) && (
                           <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-accent-foreground">
                                {spell.poetry && <BookOpen className="h-4 w-4" />}
                                {spell.drawingDataUri && <ScanLine className="h-4 w-4" />}
                                {spell.music && <Music className="h-4 w-4" />}
                                {spell.dance && <Footprints className="h-4 w-4" />}
                                {spell.martialArt && <HandMetal className="h-4 w-4" />}
                                {spell.sculpture && <Hammer className="h-4 w-4" />}
                                {spell.prayer && <Church className="h-4 w-4" />}
                                {spell.mudra && <Hand className="h-4 w-4" />}
                                {spell.herbalArrangement && <Leaf className="h-4 w-4" />}
                                {spell.gastronomy && <ChefHat className="h-4 w-4" />}
                                {spell.origami && <Scissors className="h-4 w-4" />}
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-md">
                              <DialogHeader>
                                <DialogTitle>Inspiração Artística</DialogTitle>
                                <DialogDescription>
                                  A arte que deu origem à magia "{spell.name}".
                                </DialogDescription>
                              </DialogHeader>
                              {spell.poetry && (
                                <div className="mt-4 p-4 border rounded-md bg-secondary/50 max-h-[60vh] overflow-y-auto">
                                    <pre className="whitespace-pre-wrap font-body text-sm text-foreground">
                                        {spell.poetry}
                                    </pre>
                                </div>
                              )}
                              {(spell.drawingDataUri || spell.sculpture?.drawingDataUri) && (
                                <div className="mt-4 relative aspect-square w-full">
                                    <Image
                                        src={spell.drawingDataUri || spell.sculpture!.drawingDataUri!}
                                        alt={`Desenho para a magia ${spell.name}`}
                                        fill
                                        className="object-contain rounded-md"
                                    />
                                </div>
                              )}
                              {spell.music && (
                                <div className="mt-4 p-4 border rounded-md bg-secondary/50 max-h-[60vh] overflow-y-auto space-y-2">
                                  <p className="text-sm font-semibold">Instrumentos: <span className="font-normal">{spell.music.instruments.join(', ')}</span></p>
                                  <div>
                                    <p className="text-sm font-semibold">Emoção/Atmosfera:</p>
                                    <blockquote className="border-l-2 pl-4 italic text-sm">{spell.music.emotionText}</blockquote>
                                  </div>
                                </div>
                              )}
                              {spell.dance && (
                                <div className="mt-4 p-4 border rounded-md bg-secondary/50 max-h-[60vh] overflow-y-auto space-y-2">
                                  <p className="text-sm font-semibold">Estilos: <span className="font-normal">{spell.dance.styles.join(', ')}</span></p>
                                  <p className="text-sm font-semibold">Padrão Espacial: <span className="font-normal">{spell.dance.pattern}</span></p>
                                  <div>
                                    <p className="text-sm font-semibold">Sequência de Passos:</p>
                                    <p className="text-sm italic">{spell.dance.steps.join(' → ')}</p>
                                  </div>
                                </div>
                              )}
                              {spell.martialArt && (
                                <div className="mt-4 p-4 border rounded-md bg-secondary/50 max-h-[60vh] overflow-y-auto space-y-2">
                                  <p className="text-sm font-semibold">Estilos: <span className="font-normal">{spell.martialArt.styles.join(', ')}</span></p>
                                  <div>
                                    <p className="text-sm font-semibold">Sequência de Golpes:</p>
                                    <p className="text-sm italic">{spell.martialArt.moves.join(' → ')}</p>
                                  </div>
                                </div>
                              )}
                               {spell.sculpture && (
                                <div className="mt-4 p-4 border rounded-md bg-secondary/50 max-h-[60vh] overflow-y-auto space-y-2">
                                  <p className="text-sm font-semibold">Materiais: <span className="font-normal">{spell.sculpture.materials.join(', ')}</span></p>
                                  <p className="text-sm font-semibold">Escala: <span className="font-normal">{spell.sculpture.scale}</span></p>
                                </div>
                              )}
                              {spell.prayer && (
                                <div className="mt-4 p-4 border rounded-md bg-secondary/50 max-h-[60vh] overflow-y-auto space-y-2">
                                  <p className="text-sm font-semibold">Tradição: <span className="font-normal">{spell.prayer.tradition}</span></p>
                                  <p className="text-sm font-semibold">Fé Regional: <span className="font-normal">{spell.prayer.regionalFaith}</span></p>
                                  {spell.prayer.prayerText && (
                                      <div className="pt-2">
                                          <p className="text-sm font-semibold">Oração:</p>
                                          <blockquote className="border-l-2 pl-4 italic text-sm text-muted-foreground">
                                              <pre className="whitespace-pre-wrap font-body">
                                                  {spell.prayer.prayerText}
                                              </pre>
                                          </blockquote>
                                      </div>
                                  )}
                                </div>
                              )}
                              {spell.mudra && (
                                <div className="mt-4 p-4 border rounded-md bg-secondary/50 max-h-[60vh] overflow-y-auto space-y-2">
                                    <p className="text-sm font-semibold">Sequência de Mudras:</p>
                                    <div className="space-y-1">
                                        {spell.mudra.sequence.map((slot, index) => (
                                            <p key={index} className="text-sm">
                                                <span className="font-medium">{index + 1}:</span> {slot.dominant}
                                                {slot.secondary && <span className="text-muted-foreground"> (Sec: {slot.secondary})</span>}
                                            </p>
                                        ))}
                                    </div>
                                </div>
                              )}
                               {spell.herbalArrangement && (
                                <div className="mt-4 p-4 border rounded-md bg-secondary/50 max-h-[60vh] overflow-y-auto space-y-2">
                                  <p className="text-sm font-semibold">Composição do Arranjo:</p>
                                  <ul className="list-disc pl-5">
                                    {spell.herbalArrangement.materials.map((m, i) => (
                                      <li key={i} className="text-sm">{m.name}: {m.proportion}% (Pos: {m.position})</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              {spell.gastronomy && (
                                <div className="mt-4 p-4 border rounded-md bg-secondary/50 max-h-[60vh] overflow-y-auto space-y-2">
                                  <p className="text-sm font-semibold">Estilo Culinário: <span className="font-normal">{spell.gastronomy.style}</span></p>
                                  <div className='pt-2'>
                                      <p className="text-sm font-semibold">Ingredientes:</p>
                                      <p className="text-sm italic text-muted-foreground">{spell.gastronomy.ingredients}</p>
                                  </div>
                                   <div className='pt-2'>
                                      <p className="text-sm font-semibold">Receita:</p>
                                      <pre className="whitespace-pre-wrap font-body text-sm text-muted-foreground">
                                          {spell.gastronomy.recipe}
                                      </pre>
                                  </div>
                                </div>
                              )}
                               {spell.origami && (
                                <div className="mt-4 p-4 border rounded-md bg-secondary/50 max-h-[60vh] overflow-y-auto space-y-2">
                                  <p className="text-sm font-semibold">Papel: <span className="font-normal">{spell.origami.paper}</span></p>
                                  <p className="text-sm font-semibold">Tamanho: <span className="font-normal">{spell.origami.size}</span></p>
                                  <p className="text-sm font-semibold">Forma Final: <span className="font-normal">{spell.origami.finalShape}</span></p>
                                  <div>
                                    <p className="text-sm font-semibold">Sequência de Dobras:</p>
                                    <p className="text-sm italic">{spell.origami.folds.join(' → ')}</p>
                                  </div>
                                </div>
                              )}
                            </DialogContent>
                          </Dialog>
                        )}
                      </div>
                      <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive h-8 w-8" onClick={() => deleteSpell(spell.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-40 border-2 border-dashed rounded-lg">
                <Wand2 className="h-8 w-8 mb-2" />
                <p>Seu grimório está vazio.</p>
                <p className="text-xs">Crie uma magia para começar!</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
