'use client';

import { useState, useRef, useEffect } from 'react';
import { Input } from './ui/input';
import { cn } from '@/lib/utils';

interface EditableStatProps {
  value: number;
  onValueChange: (newValue: number) => void;
  className?: string;
}

export function EditableStat({ value, onValueChange, className }: EditableStatProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [displayValue, setDisplayValue] = useState(value.toString());
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isEditing) {
      setDisplayValue(value.toString());
    }
  }, [value, isEditing]);

  const handleBlur = () => {
    setIsEditing(false);
    const numericValue = parseInt(displayValue, 10);
    if (!isNaN(numericValue)) {
      onValueChange(numericValue);
    } else {
      // Reset to original value if input is not a valid number
      setDisplayValue(value.toString());
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      inputRef.current?.blur();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setDisplayValue(value.toString());
    }
  };

  const handleClick = () => {
    setIsEditing(true);
    // Use timeout to allow the input to render before focusing
    setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 0);
  };

  if (isEditing) {
    return (
      <Input
        ref={inputRef}
        type="number"
        value={displayValue}
        onChange={(e) => setDisplayValue(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className={cn('w-24 h-12 text-center text-3xl font-bold p-0', className)}
      />
    );
  }

  return (
    <span onClick={handleClick} className={cn('cursor-pointer px-2 py-1 rounded-md hover:bg-primary/10', className)}>
      {value}
    </span>
  );
}
