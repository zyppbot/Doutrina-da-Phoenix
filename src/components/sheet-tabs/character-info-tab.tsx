'use client';

import { useState, useEffect, useRef } from 'react';
import type { Character } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DespairIcon } from '../icons/despair-icon';
import { FeatIcon } from '../icons/feat-icon';
import { EditableStat } from '../editable-stat';
import { Separator } from '../ui/separator';

interface CharacterInfoTabProps {
  character: Character;
  setCharacter: React.Dispatch<React.SetStateAction<Character>>;
}

export default function CharacterInfoTab({ character, setCharacter }: CharacterInfoTabProps) {
  const [calculatedStats, setCalculatedStats] = useState({
    baseDc: 0,
    baseMaxVitality: 0,
    baseMaxEnergy: 0,
  });

  const prevMaxVitalityRef = useRef(character.currentVitality);
  const prevMaxEnergyRef = useRef(character.currentEnergy);

  const finalMaxVitality = calculatedStats.baseMaxVitality + character.vitalityMod;
  const finalMaxEnergy = calculatedStats.baseMaxEnergy + character.energyMod;

  useEffect(() => {
    const { attributes, level } = character;
    const baseDc = (attributes['Foco'].value * 2) + (attributes['Arcanismo'].value * 3) + level;
    const baseMaxVitality = 20 + level + (attributes['Vigor'].value * 5) + (attributes['Força'].value * 3);
    const baseMaxEnergy = 8 + (level * 2) + attributes['Sabedoria'].value + attributes['Inteligência'].value + (attributes['Vontade'].value * 2) + (attributes['Foco'].value * 2) + (attributes['Arcanismo'].value * 3);
    
    setCalculatedStats({ baseDc, baseMaxVitality, baseMaxEnergy });
    
    // This effect runs only on the client after hydration
    setCharacter(prev => {
        const finalMaxVit = baseMaxVitality + prev.vitalityMod;
        const finalMaxEn = baseMaxEnergy + prev.energyMod;

        const needsInit = prev.currentVitality === -1 || prev.currentEnergy === -1;
        if (needsInit) {
            return {
                ...prev,
                currentVitality: finalMaxVit,
                currentEnergy: finalMaxEn,
            };
        }

        const prevMaxVitality = prevMaxVitalityRef.current;
        let newCurrentVitality = prev.currentVitality;
        if (prevMaxVitality > 0 && finalMaxVit > prevMaxVitality) {
            const vitalityDiff = finalMaxVit - prevMaxVitality;
            newCurrentVitality = Math.min(prev.currentVitality + vitalityDiff, finalMaxVit);
        } else {
            newCurrentVitality = Math.min(prev.currentVitality, finalMaxVit);
        }


        const prevMaxEnergy = prevMaxEnergyRef.current;
        let newCurrentEnergy = prev.currentEnergy;
        if (prevMaxEnergy > 0 && finalMaxEn > prevMaxEnergy) {
            const energyDiff = finalMaxEn - prevMaxEnergy;
            newCurrentEnergy = Math.min(prev.currentEnergy + energyDiff, finalMaxEn);
        } else {
            newCurrentEnergy = Math.min(prev.currentEnergy, finalMaxEn);
        }

        prevMaxVitalityRef.current = finalMaxVit;
        prevMaxEnergyRef.current = finalMaxEn;

        if (newCurrentVitality !== prev.currentVitality || newCurrentEnergy !== prev.currentEnergy) {
            return { ...prev, currentVitality: newCurrentVitality, currentEnergy: newCurrentEnergy };
        }

        return prev;
    });

  }, [character.level, character.attributes, character.vitalityMod, character.energyMod, setCharacter]);


  const handleDespairClick = (index: number) => {
    const newDespair = [...character.despair];
    newDespair[index] = !newDespair[index];
    setCharacter(prev => ({ ...prev, despair: newDespair }));
  };

  const handleFeatClick = (index: number) => {
    const newFeats = [...character.feats];
    newFeats[index] = !newFeats[index];
    setCharacter(prev => ({ ...prev, feats: newFeats }));
  };
  
  const handleDcChange = (newValue: number) => {
    const newDcMod = newValue - calculatedStats.baseDc;
    setCharacter(prev => ({ ...prev, dcMod: newDcMod }));
  }

  const handleMaxVitalityChange = (newMaxValue: number) => {
    const newVitalityMod = newMaxValue - calculatedStats.baseMaxVitality;
    const oldMaxValue = finalMaxVitality;
    
    setCharacter(prev => {
      let newCurrentVitality = prev.currentVitality;
      if (oldMaxValue > 0) {
        const ratio = prev.currentVitality / oldMaxValue;
        newCurrentVitality = Math.ceil(newMaxValue * ratio);
      } else {
        newCurrentVitality = newMaxValue;
      }
      
      return {
        ...prev,
        vitalityMod: newVitalityMod,
        currentVitality: Math.min(newCurrentVitality, newMaxValue)
      };
    });
  };

  const handleMaxEnergyChange = (newMaxValue: number) => {
    const newEnergyMod = newMaxValue - calculatedStats.baseMaxEnergy;
    const oldMaxValue = finalMaxEnergy;

    setCharacter(prev => {
      let newCurrentEnergy = prev.currentEnergy;
      if (oldMaxValue > 0) {
        const ratio = prev.currentEnergy / oldMaxValue;
        newCurrentEnergy = Math.ceil(newMaxValue * ratio);
      } else {
        newCurrentEnergy = newMaxValue;
      }
      
      return {
        ...prev,
        energyMod: newEnergyMod,
        currentEnergy: Math.min(newCurrentEnergy, newMaxValue)
      };
    });
  };

  const displayVitality = character.currentVitality === -1 ? finalMaxVitality : character.currentVitality;
  const displayEnergy = character.currentEnergy === -1 ? finalMaxEnergy : character.currentEnergy;


  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Informações do Personagem</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="character-name">Nome</Label>
            <Input
              id="character-name"
              value={character.name}
              onChange={(e) => setCharacter(prev => ({ ...prev, name: e.target.value }))}
              className="text-lg"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="character-level">Nível</Label>
            <Select
              value={character.level.toString()}
              onValueChange={(value) => {
                const newLevel = parseInt(value, 10);
                
                setCharacter(prev => {
                  const oldBaseMaxVitality = 20 + prev.level + (prev.attributes['Vigor'].value * 5) + (prev.attributes['Força'].value * 3);
                  const newBaseMaxVitality = 20 + newLevel + (prev.attributes['Vigor'].value * 5) + (prev.attributes['Força'].value * 3);
                  const vitalityDiff = newBaseMaxVitality - oldBaseMaxVitality;

                  const oldBaseMaxEnergy = 8 + (prev.level * 2) + prev.attributes['Sabedoria'].value + prev.attributes['Inteligência'].value + (prev.attributes['Vontade'].value * 2) + (prev.attributes['Foco'].value * 2) + (prev.attributes['Arcanismo'].value * 3);
                  const newBaseMaxEnergy = 8 + (newLevel * 2) + prev.attributes['Sabedoria'].value + prev.attributes['Inteligência'].value + (prev.attributes['Vontade'].value * 2) + (prev.attributes['Foco'].value * 2) + (prev.attributes['Arcanismo'].value * 3);
                  const energyDiff = newBaseMaxEnergy - oldBaseMaxEnergy;
                  
                  const currentVitality = prev.currentVitality === -1 ? (newBaseMaxVitality + prev.vitalityMod) : prev.currentVitality + vitalityDiff;
                  const currentEnergy = prev.currentEnergy === -1 ? (newBaseMaxEnergy + prev.energyMod) : prev.currentEnergy + energyDiff;

                  return {
                    ...prev,
                    level: newLevel,
                    currentVitality: Math.min(currentVitality, newBaseMaxVitality + prev.vitalityMod),
                    currentEnergy: Math.min(currentEnergy, newBaseMaxEnergy + prev.energyMod),
                  }
                });
              }}
            >
              <SelectTrigger id="character-level" className="w-[180px]">
                <SelectValue placeholder="Nível" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 10 }, (_, i) => i + 1).map(level => (
                  <SelectItem key={level} value={level.toString()}>{level}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <div className="space-y-4 p-4">
          <div>
            <CardHeader className="p-2 pb-2">
              <CardTitle className="text-xl">Desespero</CardTitle>
              <CardDescription className="text-xs">Marque seu estado de desespero</CardDescription>
            </CardHeader>
            <CardContent className="p-2">
              <div className="flex justify-around items-center">
                {character.despair.map((isCracked, index) => (
                  <DespairIcon
                    key={index}
                    cracked={isCracked}
                    onClick={() => handleDespairClick(index)}
                    className="w-10 h-10"
                  />
                ))}
              </div>
            </CardContent>
          </div>

          <Separator />
          
          <div>
            <CardHeader className="p-2 pb-2">
              <CardTitle className="text-xl">Proezas</CardTitle>
              <CardDescription className="text-xs">Use seus pontos de proeza</CardDescription>
            </CardHeader>
            <CardContent className="p-2">
              <div className="flex justify-around items-center">
                {character.feats.map((isUsed, index) => (
                  <FeatIcon
                    key={index}
                    used={!isUsed}
                    onClick={() => handleFeatClick(index)}
                    className="w-10 h-10"
                  />
                ))}
              </div>
            </CardContent>
          </div>
        </div>
      </Card>

      <Card className="md:col-span-3">
        <CardHeader>
          <CardTitle>Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="flex flex-col items-center p-4 bg-secondary rounded-lg">
              <span className="text-sm text-muted-foreground">DC Geral</span>
              <EditableStat
                value={calculatedStats.baseDc + character.dcMod}
                onValueChange={handleDcChange}
                className="text-3xl font-bold text-primary"
              />
            </div>
            <div className="flex flex-col items-center p-4 bg-secondary rounded-lg">
              <span className="text-sm text-muted-foreground">Vitalidade</span>
              <div className="flex items-baseline gap-1 text-3xl font-bold text-primary">
                 <EditableStat
                  value={displayVitality}
                  onValueChange={(val) => setCharacter(prev => ({...prev, currentVitality: Math.min(val, finalMaxVitality)}))}
                 />
                <span className="text-xl text-muted-foreground">/</span>
                <EditableStat
                  value={finalMaxVitality}
                  onValueChange={handleMaxVitalityChange}
                  className="text-xl"
                />
              </div>
            </div>
            <div className="flex flex-col items-center p-4 bg-secondary rounded-lg">
              <span className="text-sm text-muted-foreground">Energia</span>
              <div className="flex items-baseline gap-1 text-3xl font-bold text-primary">
                 <EditableStat
                  value={displayEnergy}
                  onValueChange={(val) => setCharacter(prev => ({...prev, currentEnergy: Math.min(val, finalMaxEnergy)}))}
                 />
                <span className="text-xl text-muted-foreground">/</span>
                <EditableStat
                  value={finalMaxEnergy}
                  onValueChange={handleMaxEnergyChange}
                  className="text-xl"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
