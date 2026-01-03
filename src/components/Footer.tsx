import { Twitter, Facebook, Instagram } from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-center md:text-left">
            &copy; {new Date().getFullYear()} Khushboo Frames. All rights reserved.
          </p>
          <div className="text-center md:text-left">
             <p>CONTACT: 9229556593 | ADDRESS: Khushboo Studio, ledua pul, Rajgir - Chhabilapur Rd, Rajgir, Bihar 803116</p>
          </div>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:opacity-80 transition-opacity">
              <Twitter className="h-5 w-5" />
              <span className="sr-only">Twitter</span>
            </Link>
            <Link href="#" className="hover:opacity-80 transition-opacity">
              <Facebook className="h-5 w-5" />
              <span className="sr-only">Facebook</span>
            </Link>
            <Link href="#" className="hover:opacity-80 transition-opacity">
              <Instagram className="h-5 w-5" />
              <span className="sr-only">Instagram</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
