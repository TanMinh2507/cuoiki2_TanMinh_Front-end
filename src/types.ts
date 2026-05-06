/**
 * Pro-level Folder Structure for React/Vite/Next.js
 * 
 * /src
 *   /components    - Reusable UI components (ProductCard, Layout, Header...)
 *   /pages         - Main page components (Home, Detail, Cart...)
 *   /services      - API calls, Axios instances
 *   /types         - TypeScript interfaces/types
 *   /hooks         - Custom React hooks
 *   /utils         - Helper functions (formatting currency, dates...)
 */

export interface IPhoneConfig {
  screen: string;
  chip: string;
  ram: string;
  storage: string[];
}

export interface IPhone {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  colors: string[];
  config: IPhoneConfig;
  images: string[];
  thumbnail: string;
  description: string;
  category: string;
  isStock: boolean;
}

export interface ICartItem extends IPhone {
  selectedColor: string;
  selectedStorage: string;
  quantity: number;
}
