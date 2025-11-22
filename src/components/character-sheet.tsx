

'use client';

import { useState, useRef, useMemo } from 'react';
import type { Character } from '@/lib/types';
import { initialCharacterData } from '@/lib/character-data';
import { sculptureMaterials as initialSculptureMaterials } from '@/lib/sculpture-mechanics';
import { origamiPapers as initialOrigamiPapers } from '@/lib/origami-mechanics';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { SaveIcon, LoadIcon } from '@/components/icons/file-icons';
import CharacterInfoTab from './sheet-tabs/character-info-tab';
import AttributesTab from './sheet-tabs/attributes-tab';
import InventoryTab from './sheet-tabs/inventory-tab';
import SpellsTab from './sheet-tabs/spells-tab';

export default function CharacterSheet() {
  const [character, setCharacter] = useState<Character>(initialCharacterData);
  const [currentAttributeIndex, setCurrentAttributeIndex] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleExport = () => {
    try {
      const dataStr = JSON.stringify(character, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
      const exportFileDefaultName = `${character.name.replace(/\s+/g, '_')}_phoenix_gospel.json`;

      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      document.body.appendChild(linkElement);
      linkElement.click();
      document.body.removeChild(linkElement);

      toast({
        title: 'Exportado com Sucesso',
        description: 'Sua ficha de personagem foi salva.',
      });
    } catch (error) {
      console.error('Failed to export character data:', error);
      toast({
        variant: 'destructive',
        title: 'Erro na Exportação',
        description: 'Não foi possível salvar sua ficha de personagem.',
      });
    }
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result;
        if (typeof text !== 'string') {
          throw new Error('File could not be read');
        }
        // Merge imported data with initial data to ensure all fields are present
        const importedData = JSON.parse(text);
        const mergedData = { ...initialCharacterData, ...importedData };
        setCharacter(mergedData);

        toast({
          title: 'Importado com Sucesso',
          description: `Ficha do personagem "${mergedData.name}" carregada.`,
        });
      } catch (error) {
        console.error('Failed to parse JSON file', error);
        toast({
          variant: 'destructive',
          title: 'Erro de Importação',
          description: 'O arquivo selecionado é inválido ou está corrompido.',
        });
      } finally {
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    };
    reader.readAsText(file);
  };

  const triggerImport = () => fileInputRef.current?.click();

  const handleCharacterUpdate = (updatedCharacter: Partial<Character>) => {
    setCharacter(prev => ({ ...prev, ...updatedCharacter }));
  };

  const handleAttributeChange = (attrName: string, value: number) => {
    setCharacter(prev => {
      const oldValue = prev.attributes[attrName]?.value || 0;
      const difference = value - oldValue;
      let newGold = prev.inventory.gold;

      if (attrName === 'Carisma') {
        newGold += difference * 10;
        if (newGold < 0) {
          newGold = 0;
        }
      }

      return {
        ...prev,
        attributes: {
          ...prev.attributes,
          [attrName]: { ...prev.attributes[attrName], value },
        },
        inventory: {
          ...prev.inventory,
          gold: newGold,
        },
      };
    });
  };
  
  const allSculptureMaterials = useMemo(() => ({
    ...initialSculptureMaterials,
    ...character.customSculptureMaterials,
  }), [character.customSculptureMaterials]);

  const allOrigamiPapers = useMemo(() => ({
    ...initialOrigamiPapers,
    ...character.customOrigamiPapers,
  }), [character.customOrigamiPapers]);


  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">
          Phoenix Gospel
        </h1>
        <div className="flex gap-2">
          <input type="file" ref={fileInputRef} onChange={handleImport} accept=".json" className="hidden" />
          <Button onClick={triggerImport} variant="outline">
            <LoadIcon className="h-5 w-5 mr-2" /> Importar
          </Button>
          <Button onClick={handleExport}>
            <SaveIcon className="h-5 w-5 mr-2" /> Exportar
          </Button>
        </div>
      </header>

      <Tabs defaultValue="character" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
          <TabsTrigger value="character">Personagem</TabsTrigger>
          <TabsTrigger value="attributes">Atributos</TabsTrigger>
          <TabsTrigger value="inventory">Inventário</TabsTrigger>
          <TabsTrigger value="spells">Magias</TabsTrigger>
        </TabsList>
        <TabsContent value="character" className="mt-4">
          <CharacterInfoTab character={character} setCharacter={setCharacter} />
        </TabsContent>
        <TabsContent value="attributes" className="mt-4">
          <AttributesTab 
            attributes={character.attributes}
            level={character.level}
            currentAttributeIndex={currentAttributeIndex}
            onCurrentAttributeIndexChange={setCurrentAttributeIndex}
            onAttributeChange={handleAttributeChange}
            onSkillsChange={(attrName, skills) => setCharacter(prev => ({
              ...prev,
              attributes: {
                ...prev.attributes,
                [attrName]: { ...prev.attributes[attrName], skills }
              }
            }))}
          />
        </TabsContent>
        <TabsContent value="inventory" className="mt-4">
          <InventoryTab character={character} setCharacter={setCharacter} />
        </TabsContent>
        <TabsContent value="spells" className="mt-4">
          <SpellsTab 
            character={character} 
            setCharacter={setCharacter}
            allSculptureMaterials={allSculptureMaterials}
            allOrigamiPapers={allOrigamiPapers}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
