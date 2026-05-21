/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { Search, SlidersHorizontal, Grid3X3, Grid2X2 } from "lucide-react";
import { Product, Language } from "../types";
import { TRANSLATIONS, PRODUCTS } from "../data";
import ProductCard from "./ProductCard";

interface ShopViewProps {
  language: Language;
  currency: "en" | "my";
  onSelectProduct: (p: Product) => void;
  onQuickAdd: (p: Product) => void;
}

export default function ShopView({
  language,
  currency,
  onSelectProduct,
  onQuickAdd,
}: ShopViewProps) {
  const t = TRANSLATIONS[language];
  
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("default");

  // Dynamically obtain unique category names according to selected language
  const categories = useMemo(() => {
    const defaultCats = ["ALL"];
    const setOfCats = new Set<string>();
    PRODUCTS.forEach((p) => {
      setOfCats.add(language === "en" ? p.category : p.categoryYg);
    });
    return [...defaultCats, ...Array.from(setOfCats)];
  }, [language]);

  // Filter and sort items accordingly
  const filteredProducts = useMemo(() => {
    let result = PRODUCTS.filter((p) => {
      const matchCat =
        selectedCategory === "ALL" ||
        (language === "en"
          ? p.category === selectedCategory
          : p.categoryYg === selectedCategory);

      const phrase = searchQuery.toLowerCase();
      const matchSearch =
        p.name.toLowerCase().includes(phrase) ||
        p.nameYg.toLowerCase().includes(phrase) ||
        p.id.toLowerCase().includes(phrase) ||
        p.description.toLowerCase().includes(phrase);

      return matchCat && matchSearch;
    });

    if (sortBy === "price-low") {
      result.sort((a, b) => a.priceUSD - b.priceUSD);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.priceUSD - a.priceUSD);
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy, language]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="shop-container">
      
      {/* Editorial Title Banner */}
      <div className="border-b border-red-950/40 pb-6 mb-8 text-center sm:text-left" id="shop-banner">
        <h2 className="font-mono text-3xl sm:text-5xl font-black uppercase text-white tracking-widest mt-2">
          {t.all_products}
        </h2>
        <p className="text-xs font-mono text-neutral-400 uppercase mt-2 tracking-widest">
          {language === "en" ? "YANGON STREET REVISION ARCHIVE / 2026 DEPLOYMENT" : "ရန်ကုန်လမ်းဘေးဖန်တီးမှု ကန့်သတ်ထုတ်လုပ်မှု စာရင်းချုပ်"}
        </p>
      </div>

      {/* Advanced Filter controls bar */}
      <div className="flex flex-col lg:flex-row gap-6 items-stretch lg:items-center justify-between mb-8 pb-6 border-b border-neutral-900" id="filter-controls">
        
        {/* Horizontal Category triggers */}
        <div className="flex flex-wrap gap-2 items-center" id="category-triggers">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 font-mono text-xs uppercase transition-all duration-200 outline-none ${
                selectedCategory === cat
                  ? "bg-red-600 text-white font-extrabold"
                  : "bg-neutral-900 text-neutral-400 hover:text-white hover:border-neutral-700 hover:bg-neutral-850"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input and Sort control */}
        <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center" id="search-and-sort">
          
          <div className="relative flex-grow sm:flex-none">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input
              type="text"
              placeholder={language === "en" ? "Search archives..." : "ရှာဖွေရန်..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-64 pl-10 pr-4 py-2 bg-neutral-900 border border-neutral-800 text-neutral-200 text-xs font-mono rounded-none focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-650"
              id="search-input"
            />
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-red-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 bg-neutral-900 border border-neutral-800 text-neutral-300 text-xs font-mono rounded-none focus:outline-none focus:border-red-650 cursor-pointer"
              id="sort-select"
            >
              <option value="default">{language === "en" ? "SORT ORDER" : "စီစဉ်မှုပုံစံ"}</option>
              <option value="price-low">{language === "en" ? "PRICE: LOW TO HIGH" : "ဈေးနှုန်း: အနိမ့်မှ အမြင့်"}</option>
              <option value="price-high">{language === "en" ? "PRICE: HIGH TO LOW" : "ဈေးနှုန်း: အမြင့်မှ အနိမ့်"}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid listing products */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" id="product-grid">
          {filteredProducts.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              language={language}
              currency={currency}
              onSelectProduct={onSelectProduct}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center border border-dashed border-neutral-800" id="empty-shop-state">
          <p className="text-sm font-mono text-neutral-500 uppercase tracking-widest">
            {language === "en" ? "No tactical gear matched your filters" : "သင်ရှာဖွေနေသော ကုန်ပစ္စည်းမရှိသေးပါ"}
          </p>
        </div>
      )}
    </div>
  );
}
