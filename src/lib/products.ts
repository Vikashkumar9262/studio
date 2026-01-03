import type { Product } from '@/lib/types';
import imageData from './placeholder-images.json';

type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

const productDetails = [
  { name: 'Classic Oak Frame', price: 49.99, amazonUrl: '#', flipkartUrl: '#' },
  { name: 'Modern Black Metal Frame', price: 39.99, amazonUrl: '#', flipkartUrl: '#' },
  { name: 'Ornate Golden Frame', price: 79.99, amazonUrl: '#', flipkartUrl: '#' },
  { name: 'Minimalist White Frame', price: 34.99, amazonUrl: '#', flipkartUrl: '#' },
  { name: 'Rustic Distressed Wood Frame', price: 54.99, amazonUrl: '#', flipkartUrl: '#' },
  { name: 'Gallery Frame Set (3 pc)', price: 99.99, amazonUrl: '#', flipkartUrl: '#' },
  { name: 'Elegant Silver-Plated Frame', price: 69.99, amazonUrl: '#', flipkartUrl: '#' },
  { name: 'Deep Shadow Box Frame', price: 64.99, amazonUrl: '#', flipkartUrl: '#' },
  { name: 'Seven Horses Sunset Frame', price: 89.99, amazonUrl: '#', flipkartUrl: '#' },
];

export const products: Product[] = imageData.placeholderImages
  .filter(image => image.id !== 'hero')
  .map((image: ImagePlaceholder, index) => {
    const details = productDetails[index] || productDetails[0];
    return {
      id: image.id,
      name: details.name,
      price: details.price,
      description: image.description,
      imageUrl: image.imageUrl,
      imageHint: image.imageHint,
      amazonUrl: details.amazonUrl,
      flipkartUrl: details.flipkartUrl,
    };
  });

export const PlaceHolderImages = imageData.placeholderImages.filter(p => p.id !== 'hero');
