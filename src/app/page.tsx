import Link from 'next/link';

import { products } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <>
      <section className="relative w-full h-[50vh] md:h-[60vh] text-white overflow-hidden">
        <iframe
          src="https://drive.google.com/file/d/1DzQ2XQWj06FFLlLhBYS8uLtjAg2PEixv/preview"
          className="absolute top-1/2 left-1/2 w-full h-full min-w-full min-h-full object-cover transform -translate-x-1/2 -translate-y-1/2"
          allow="autoplay"
        ></iframe>
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center p-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-lg">
            KHUSHBOO STUDIO: PROFESSIONAL PHOTO FRAME SERVICES
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl drop-shadow">
            Acrylic Frames and Various Frame Styles
          </p>
          <Button asChild className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90" size="lg">
            <Link href="#catalog">Shop Now</Link>
          </Button>
        </div>
      </section>

      <section id="catalog" className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center text-primary mb-10">
            Our Collection
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
