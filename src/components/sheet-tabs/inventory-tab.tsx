
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { Character, Item, ItemWeightCategory, GastronomyDetails, CraftingDetails } from '@/lib/types';
import { ItemWeight } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Coins, Plus, Trash2, Weight, BookOpen, Shirt } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';

interface InventoryTabProps {
  character: Character;
  setCharacter: React.Dispatch<React.SetStateAction<Character>>;
}

const itemSchema = z.object({
  name: z.string().min(1, { message: 'O nome é obrigatório.' }),
  description: z.string().optional(),
  weightCategory: z.string().refine(val => Object.keys(ItemWeight).includes(val), {
    message: 'Selecione uma categoria de peso válida.',
  }),
});

type ItemFormData = z.infer<typeof itemSchema>;

export default function InventoryTab({ character, setCharacter }: InventoryTabProps) {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  
  const form = useForm<ItemFormData>({
    resolver: zodResolver(itemSchema),
    defaultValues: {
      name: '',
      description: '',
      weightCategory: 'Muito leve'
    },
  });

  const { attributes, inventory } = character;
  const maxWeight = 5 + attributes['Força'].value + attributes['Vigor'].value * 2;
  const currentWeight = inventory.items.reduce((sum, item) => sum + item.weight, 0);

  const handleGoldChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const gold = parseInt(e.target.value, 10);
    setCharacter(prev => ({
      ...prev,
      inventory: { ...prev.inventory, gold: isNaN(gold) ? 0 : gold },
    }));
  };

  const handleAddItem = (data: ItemFormData) => {
    const newItem: Item = {
      id: Date.now().toString(),
      name: data.name,
      description: data.description,
      weight: ItemWeight[data.weightCategory as ItemWeightCategory],
    };

    setCharacter(prev => ({
      ...prev,
      inventory: { ...prev.inventory, items: [...prev.inventory.items, newItem] },
    }));

    form.reset();
    setIsSheetOpen(false);
  };

  const handleRemoveItem = (itemId: string) => {
    setCharacter(prev => ({
      ...prev,
      inventory: {
        ...prev.inventory,
        items: prev.inventory.items.filter(item => item.id !== itemId),
      },
    }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Inventário</CardTitle>
        <CardDescription>Gerencie seus itens e seu ouro.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="gold" className="flex items-center gap-2 text-lg font-semibold">
              <Coins className="h-5 w-5 text-accent" />
              Ouro
            </Label>
            <Input
              id="gold"
              type="number"
              value={character.inventory.gold}
              onChange={handleGoldChange}
              className="w-48 text-lg"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="weight" className="flex items-center gap-2 text-lg font-semibold">
              <Weight className="h-5 w-5 text-accent" />
              Carga
            </Label>
            <div className="text-lg font-bold">
              <span>{currentWeight.toFixed(1)}</span>
              <span className="text-muted-foreground"> / {maxWeight} kg</span>
            </div>
             {currentWeight > maxWeight && (
                <p className="text-sm text-destructive font-semibold">Você está carregando peso demais!</p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="text-lg font-semibold">Itens</h4>
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" /> Adicionar Item
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Adicionar novo item</SheetTitle>
                  <SheetDescription>
                    Preencha os detalhes do item que deseja adicionar à sua mochila.
                  </SheetDescription>
                </SheetHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(handleAddItem)} className="space-y-6 mt-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nome do Item</FormLabel>
                          <FormControl>
                            <Input placeholder="Ex: Poção de Cura" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Descrição (Opcional)</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Restaura 10 de vitalidade." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="weightCategory"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Peso</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Selecione uma categoria de peso" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {Object.keys(ItemWeight).map(category => (
                                <SelectItem key={category} value={category}>
                                  {category} ({ItemWeight[category as ItemWeightCategory]} kg)
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="flex justify-end gap-2">
                       <SheetClose asChild>
                         <Button type="button" variant="outline">Cancelar</Button>
                       </SheetClose>
                       <Button type="submit">Adicionar</Button>
                    </div>
                  </form>
                </Form>
              </SheetContent>
            </Sheet>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead className="w-[80px] text-right">Peso</TableHead>
                  <TableHead className="w-[100px] text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inventory.items.length > 0 ? (
                  inventory.items.map(item => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="font-medium">{item.name}</div>
                        {item.description && (
                          <div className="text-sm text-muted-foreground whitespace-pre-wrap">{item.description}</div>
                        )}
                      </TableCell>
                      <TableCell className="text-right">{item.weight.toFixed(1)}</TableCell>
                      <TableCell className="text-right">
                         {item.gastronomyDetails && (
                           <Dialog>
                             <DialogTrigger asChild>
                               <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                                 <BookOpen className="h-4 w-4" />
                               </Button>
                             </DialogTrigger>
                             <DialogContent className="max-w-2xl">
                               <DialogHeader>
                                 <DialogTitle>Detalhes da Receita: {item.name}</DialogTitle>
                               </DialogHeader>
                               <div className="mt-4 space-y-4 max-h-[70vh] overflow-y-auto pr-6">
                                  <div className="space-y-1">
                                    <h4 className="font-semibold">Estilo Culinário</h4>
                                    <p className="text-sm text-muted-foreground">{item.gastronomyDetails.style}</p>
                                  </div>
                                   <div className="space-y-1">
                                    <h4 className="font-semibold">Elementos</h4>
                                    <p className="text-sm text-muted-foreground">{item.gastronomyDetails.elements.join(', ')}</p>
                                  </div>
                                  <div className="space-y-1">
                                    <h4 className="font-semibold">Ingredientes</h4>
                                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">{item.gastronomyDetails.ingredients}</p>
                                  </div>
                                  <div className="space-y-1">
                                    <h4 className="font-semibold">Receita</h4>
                                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">{item.gastronomyDetails.recipe}</p>
                                  </div>
                               </div>
                             </DialogContent>
                           </Dialog>
                         )}
                         {item.craftingDetails && (
                           <Dialog>
                             <DialogTrigger asChild>
                               <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                                 <Shirt className="h-4 w-4" />
                               </Button>
                             </DialogTrigger>
                             <DialogContent className="max-w-2xl">
                               <DialogHeader>
                                 <DialogTitle>Detalhes do Artesanato: {item.name}</DialogTitle>
                               </DialogHeader>
                               <div className="mt-4 prose prose-sm max-w-none dark:prose-invert max-h-[70vh] overflow-y-auto pr-6"
                                dangerouslySetInnerHTML={{ __html: item.craftingDetails.analysis.fullDescription.replace(/\n/g, '<br />') }}
                               />
                             </DialogContent>
                           </Dialog>
                         )}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive/70 hover:text-destructive"
                          onClick={() => handleRemoveItem(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} className="h-24 text-center">
                      Nenhum item na mochila.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
