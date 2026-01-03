"use client";

import Link from 'next/link';
import { ShoppingBag, Home, Mail, Frame } from 'lucide-react';
import { useCart } from '@/hooks/use-cart';
import { Button } from './ui/button';

const Header = () => {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Frame className="h-7 w-7 text-accent" />
          <h1 className="text-2xl font-bold font-headline text-foreground">Khushboo Frames</h1>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link href="/" className="flex items-center gap-1 transition-colors hover:text-accent">
            <Home className="h-4 w-4" />
            Home
          </Link>
          <Link href="/contact" className="flex items-center gap-1 transition-colors hover:text-accent">
            <Mail className="h-4 w-4" />
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-4">
            <Button asChild variant="ghost" size="icon" className="relative">
                <Link href="/cart">
                    <ShoppingBag className="h-6 w-6" />
                    {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                        {totalItems}
                    </span>
                    )}
                    <span className="sr-only">Shopping Cart</span>
                </Link>
            </Button>
            {/* You can add a mobile menu trigger here if needed */}
        </div>
      </div>
    </header>
  );
};

export default Header;
