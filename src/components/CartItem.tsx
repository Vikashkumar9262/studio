"use client";

import Image from 'next/image';
import type { CartItem as CartItemType } from '@/lib/types';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import Link from 'next/link';

const CartItem = ({ item }: { item: CartItemType }) => {
  const { updateQuantity, removeItem } = useCart();

  return (
    <Card className="overflow-hidden">
      <CardContent className="flex items-center gap-4 p-4">
        <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-md">
          <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
        </div>
        <div className="flex-grow">
          <Link href={`/#${item.id}`}>
            <h3 className="font-bold hover:underline">{item.name}</h3>
          </Link>
          <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
            <Minus className="h-4 w-4" />
          </Button>
          <Input
            type="number"
            value={item.quantity}
            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value, 10) || 0)}
            className="h-8 w-12 text-center"
            aria-label="Quantity"
          />
          <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="text-right font-semibold w-20">
          ${(item.price * item.quantity).toFixed(2)}
        </div>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => removeItem(item.id)}>
          <Trash2 className="h-5 w-5" />
          <span className="sr-only">Remove item</span>
        </Button>
      </CardContent>
    </Card>
  );
};

export default CartItem;
