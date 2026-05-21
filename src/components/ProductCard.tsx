/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Eye, Plus, ShoppingBag } from "lucide-react";
import { Product, Language } from "../types";
import { TRANSLATIONS } from "../data";

interface ProductCardProps {
  product: Product;
  language: Language;
  currency: "en" | "my";
  onSelectProduct: (p: Product) => void;
  onQuickAdd: (p: Product) => void;
  key?: any;
}

export default function ProductCard({
  product,
  language,
  currency,
  onSelectProduct,
  onQuickAdd,
}: ProductCardProps) {
  const t = TRANSLATIONS[language];

  // Price formatting
  const displayPrice =
    currency === "en"
      ? `$${product.priceUSD}`
      : `${product.priceMMK.toLocaleString()} MMK`;

  const isOutOfStock = product.stock <= 0;

  return (
    <div
      className="group relative flex flex-col bg-[#0b0b0b] border border-neutral-900 overflow-hidden transition-all duration-300 hover:border-red-950/70"
      id={`product-card-${product.id}`}
    >
      {/* Product Image Area */}
      <div className="relative aspect-[3/4] bg-neutral-950 overflow-hidden cursor-pointer" onClick={() => onSelectProduct(product)}>
        
        {/* Main image */}
        <img
          src={product.images[0]}
          alt={language === "en" ? product.name : product.nameYg}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
          id={`product-image-${product.id}`}
        />

        {/* Secondary image hover layer */}
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={`${product.name} alternate`}
            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out pointer-events-none"
            referrerPolicy="no-referrer"
          />
        )}

        {/* Custom luxury tags */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5" id={`product-badge-${product.id}`}>
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-[8px] font-mono tracking-widest text-[#0a0a0a] bg-white font-extrabold uppercase rounded-none"
            >
              {tag.replace("-", " ")}
            </span>
          ))}
          {isOutOfStock && (
            <span className="px-2 py-0.5 text-[8px] font-mono tracking-widest text-white bg-red-600 font-extrabold uppercase rounded-none">
              {t.out_of_stock}
            </span>
          )}
        </div>

        {/* Overlay Hover Actions */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 z-10" id={`hover-overlay-${product.id}`}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelectProduct(product);
            }}
            className="p-3 bg-white text-black hover:bg-red-600 hover:text-white transition-all duration-300"
            title="Inspect Details"
            id={`inspect-${product.id}`}
          >
            <Eye className="w-4 h-4" />
          </button>
          
          {!isOutOfStock && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onQuickAdd(product);
              }}
              className="p-3 bg-red-600 text-white hover:bg-black hover:text-white transition-all duration-300"
              title="Add Directly to Bag"
              id={`quick-add-${product.id}`}
            >
              <Plus className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Label and Price description */}
      <div className="p-4 flex flex-col justify-between flex-grow bg-gradient-to-b from-[#0a0a0a] to-[#040404]" id={`labels-${product.id}`}>
        <div>
          <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase block mb-1">
            {language === "en" ? product.category : product.categoryYg}
          </span>
          <h3
            onClick={() => onSelectProduct(product)}
            className="text-xs sm:text-sm font-mono font-bold tracking-wider text-neutral-200 hover:text-red-500 cursor-pointer line-clamp-1 transition-colors uppercase"
          >
            {language === "en" ? product.name : product.nameYg}
          </h3>
        </div>
        
        <div className="flex items-center justify-between mt-3" id={`price-row-${product.id}`}>
          <span className="text-xs sm:text-sm font-mono font-black text-white hover:text-red-500 transition-colors">
            {displayPrice}
          </span>
          <span className="text-[9px] font-mono text-neutral-500">
            {product.id}
          </span>
        </div>
      </div>
    </div>
  );
}
