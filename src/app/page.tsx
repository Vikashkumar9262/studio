import Link from 'next/link';
import Image from 'next/image';

import { products } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { placeholderImages } from '@/lib/placeholder-images.json';

export default function Home() {
  const heroImage = placeholderImages.find(img => img.id === 'hero');

  return (
    <>
      <section className="relative w-full h-[60vh] md:h-[80vh] text-white">
        {heroImage && (
            <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                priority
                data-ai-hint={heroImage.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center p-4">
          <h1 className="text-4xl md:text-6xl font-extrabold font-headline text-white drop-shadow-lg">
            Frame Your Memories
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl text-slate-200 drop-shadow-md">
            Discover our exclusive collection of handcrafted frames, designed to make your cherished moments last a lifetime.
          </p>
          <Button asChild className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90" size="lg">
            <Link href="#catalog">Shop now</Link>
          </Button>
        </div>
      </section>

      <section id="catalog" className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center text-foreground mb-10">
            Our Collection
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center text-foreground mb-10">
            Our Commercial
          </h2>
          <div className="aspect-video max-w-4xl mx-auto">
            <iframe
              src="https://www.youtube.com/embed/H6M9VHuEs_E"
              className="w-full h-full rounded-lg shadow-xl"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title="Commercial Video"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
}
