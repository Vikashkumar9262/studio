"use client";

import Image from 'next/image';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart } from '@/hooks/use-cart';
import { useToast } from '@/hooks/use-toast';
import { ShoppingCart } from 'lucide-react';
import { AmazonIcon, FlipkartIcon } from './CommerceIcons';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addItem(product);
    toast({
      title: "Added to cart!",
      description: `${product.name} is now in your shopping cart.`,
    });
  };

  return (
    <Card className="group flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="aspect-[6/7] relative w-full overflow-hidden">
          <Image
            src={product.imageUrl}
            alt={product.description}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            data-ai-hint={product.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <CardTitle className="font-headline text-lg mb-2">{product.name}</CardTitle>
        <p className="text-sm text-muted-foreground">{product.description}</p>
      </CardContent>
      <CardFooter className="flex-col items-start p-4 pt-0">
        <p className="text-xl font-bold text-foreground mb-4">${product.price.toFixed(2)}</p>
        <Button onClick={handleAddToCart} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
        <div className="flex justify-center items-center w-full mt-4 gap-4">
          <p className="text-xs text-muted-foreground">Buy on:</p>
          <a href={product.amazonUrl} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-black">
            <AmazonIcon className="h-6 w-auto" />
            <span className="sr-only">Buy on Amazon</span>
          </a>
          <a href={product.flipkartUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
            <FlipkartIcon className="h-5 w-auto" />
            <span className="sr-only">Buy on Flipkart</span>
          </a>
        </div>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
