/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = "en" | "my";

export interface Product {
  id: string;
  name: string;
  nameYg: string;
  priceUSD: number;
  priceMMK: number;
  description: string;
  descriptionYg: string;
  images: string[];
  category: string;
  categoryYg: string;
  sizes: string[];
  colors: string[];
  colorsYg: string[];
  stock: number;
  tags: string[];
  storytelling: string;
  storytellingYg: string;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface LookbookItem {
  id: string;
  title: string;
  titleYg: string;
  image: string;
  location: string;
  locationYg: string;
  vibe: string;
  vibeYg: string;
  year: string;
}

export interface LanguageSettings {
  language: Language;
  setLanguage: (lang: Language) => void;
}
