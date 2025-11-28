import type { LucideIcon } from 'lucide-react';
import type { StaticImageData } from 'next/image';

export interface Product {
  icon: LucideIcon;
  name: string;
  description: string;
  price: string;
}

export interface ProductCategory {
  name: string;
  products: Product[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  title: string;
  avatarId: string;
  companyLogoId: string;
  companyName: string;
}
