
'use client';

import { useState, useCallback, useRef } from 'react';
import type { Attribute, Skill } from '@/lib/types';
import { attributeNames } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { calculateAttributeMax, cn } from '@/lib/utils';
import { ArrowLeft, ArrowRight, Plus, Trash2 } from 'lucide-react';
import { Label } from '../ui/label';

interface AttributesTabProps {
  attributes: Record<string, Attribute>;
  level: number;
  currentAttributeIndex: number;
  onCurrentAttributeIndexChange: (index: number) => void;
  onAttributeChange: (attrName: string, value: number) => void;
  onSkillsChange: (attrName: string, skills: Skill[]) => void;
}

export default function AttributesTab({ attributes, level, currentAttributeIndex, onCurrentAttributeIndexChange, onAttributeChange, onSkillsChange }: AttributesTabProps) {
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillValue, setNewSkillValue] = useState<number | ''>('');
  const containerRef = useRef<HTMLDivElement>(null);

  const totalPoints = 7 + (level * 3);
  const spentPoints = Object.values(attributes).reduce((sum, attr) => sum + attr.value, 0);
  const remainingPoints = totalPoints - spentPoints;

  const currentAttrName = attributeNames[currentAttributeIndex];
  const currentAttr = attributes[currentAttrName];

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      onCurrentAttributeIndexChange((currentAttributeIndex + 1) % attributeNames.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onCurrentAttributeIndexChange((currentAttributeIndex - 1 + attributeNames.length) % attributeNames.length);
    }
  }, [currentAttributeIndex, onCurrentAttributeIndexChange]);

  const changeAttributeValue = (amount: number) => {
    const attributeMax = calculateAttributeMax(level);
    if (amount > 0 && remainingPoints <= 0) return; // Don't allow adding points if none are left
    const newValue = Math.max(0, Math.min(attributeMax, currentAttr.value + amount));
    if (newValue === currentAttr.value) return; // Don't trigger change if value is the same
    onAttributeChange(currentAttrName, newValue);
  };

  const handleAddSkill = () => {
    if (newSkillName.trim() && newSkillValue !== '' && Number(newSkillValue) >= 0 && !currentAttr.skills.some(s => s.name === newSkillName.trim())) {
      onSkillsChange(currentAttrName, [...currentAttr.skills, { name: newSkillName.trim(), value: Number(newSkillValue) }]);
      setNewSkillName('');
      setNewSkillValue('');
    }
  };
  
  const handleSkillValueChange = (skillIndex: number, newValue: number) => {
    const newSkills = [...currentAttr.skills];
    newSkills[skillIndex] = { ...newSkills[skillIndex], value: newValue >= 0 ? newValue : 0 };
    onSkillsChange(currentAttrName, newSkills);
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    onSkillsChange(currentAttrName, currentAttr.skills.filter(s => s.name !== skillToRemove));
  };
  
  const attributeMax = calculateAttributeMax(level);

  return (
    <Card 
      ref={containerRef}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="focus:outline-none"
    >
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>Atributos</CardTitle>
            <div className="text-right">
              <div className="font-semibold">{remainingPoints < 0 ? 'Excedido!' : 'Pontos'}</div>
              <div className={cn("text-sm font-bold", remainingPoints < 0 ? 'text-destructive' : 'text-muted-foreground')}>
                {remainingPoints} / {totalPoints}
              </div>
            </div>
        </div>
        <div className="text-sm text-muted-foreground -mt-1">Use as setas para navegar</div>
      </CardHeader>
      <CardContent className="space-y-6">
          <>
            <div className="flex items-center justify-between">
              <Button variant="ghost" size="icon" onClick={() => onCurrentAttributeIndexChange((currentAttributeIndex - 1 + attributeNames.length) % attributeNames.length)}>
                <ArrowLeft />
              </Button>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-primary">{currentAttrName}</h3>
                <div className="text-7xl font-bold">{currentAttr.value}</div>
                <div className="text-sm text-accent font-semibold">Máximo: {attributeMax}</div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => onCurrentAttributeIndexChange((currentAttributeIndex + 1) % attributeNames.length)}>
                <ArrowRight />
              </Button>
            </div>
            
            <div className="flex items-center justify-center gap-4">
              <Button size="lg" onClick={() => changeAttributeValue(-1)} disabled={currentAttr.value <= 0}>-</Button>
              <Button size="lg" onClick={() => changeAttributeValue(1)} disabled={remainingPoints <= 0 || currentAttr.value >= attributeMax}>+</Button>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Perícias</h4>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                        e.preventDefault();
                        handleAddSkill();
                      }
                    }}
                    placeholder="Nome da perícia"
                    className="flex-grow"
                  />
                   <Input
                    type="number"
                    value={newSkillValue}
                    min="0"
                    onChange={(e) => {
                      const value = e.target.value;
                      if (value === '') {
                        setNewSkillValue('');
                      } else {
                        const numValue = Number(value);
                        if (numValue >= 0) {
                          setNewSkillValue(numValue);
                        }
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                        e.preventDefault();
                        handleAddSkill();
                      }
                    }}
                    placeholder="Valor"
                    className="w-24"
                  />
                  <Button onClick={handleAddSkill}><Plus className="h-4 w-4" /></Button>
                </div>
              </div>
              <div className="space-y-2">
                {currentAttr.skills.length > 0 ? (
                  currentAttr.skills.map((skill, index) => (
                    <div key={skill.name} className="flex items-center gap-2 p-2 rounded-md bg-secondary/50">
                        <Label htmlFor={`skill-${skill.name}`} className="flex-grow font-medium">{skill.name}</Label>
                        <Input
                            id={`skill-${skill.name}`}
                            type="number"
                            min="0"
                            value={skill.value}
                            onChange={(e) => handleSkillValueChange(index, Number(e.target.value))}
                            className="w-20 h-8"
                        />
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive/70 hover:text-destructive" onClick={() => handleRemoveSkill(skill.name)}>
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">Nenhuma perícia adicionada.</p>
                )}
              </div>
            </div>
          </>
      </CardContent>
    </Card>
  );
}
