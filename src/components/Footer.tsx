import { Twitter, Facebook, Instagram, Frame } from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex flex-col gap-2">
                <Link href="/" className="flex items-center gap-2 mb-2">
                  <Frame className="h-7 w-7 text-accent" />
                  <h1 className="text-xl font-bold font-headline">Khushboo Frames</h1>
                </Link>
                <p className="text-muted-foreground text-sm">
                  Beautifully crafted frames to cherish your memories.
                </p>
            </div>
            <div className="flex flex-col gap-2">
                <h3 className="font-semibold mb-2">Quick Links</h3>
                <Link href="/" className="text-sm text-muted-foreground hover:text-accent">Home</Link>
                <Link href="/#catalog" className="text-sm text-muted-foreground hover:text-accent">Collection</Link>
                <Link href="/contact" className="text-sm text-muted-foreground hover:text-accent">Contact</Link>
            </div>
             <div className="flex flex-col gap-2">
                <h3 className="font-semibold mb-2">Contact Us</h3>
                <p className="text-sm text-muted-foreground">Khushboo Studio, ledua pul, Rajgir - Chhabilapur Rd, Rajgir, Bihar 803116</p>
                <p className="text-sm text-muted-foreground">Phone: 9229556593</p>
            </div>
            <div className="flex flex-col gap-2">
                <h3 className="font-semibold mb-2">Follow Us</h3>
                <div className="flex gap-4">
                  <Link href="#" className="text-muted-foreground hover:text-accent transition-colors">
                    <Twitter className="h-5 w-5" />
                    <span className="sr-only">Twitter</span>
                  </Link>
                  <Link href="#" className="text-muted-foreground hover:text-accent transition-colors">
                    <Facebook className="h-5 w-5" />
                    <span className="sr-only">Facebook</span>
                  </Link>
                  <Link href="#" className="text-muted-foreground hover:text-accent transition-colors">
                    <Instagram className="h-5 w-5" />
                    <span className="sr-only">Instagram</span>
                  </Link>
                </div>
            </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Khushboo Frames. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
