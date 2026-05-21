/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { X, ShoppingBag, Ruler, Check, ChevronLeft, ChevronRight, Share2 } from "lucide-react";
import { Product, Language } from "../types";
import { TRANSLATIONS } from "../data";

interface ProductDetailDrawerProps {
  product: Product;
  language: Language;
  currency: "en" | "my";
  onClose: () => void;
  onAddToBag: (p: Product, size: string, color: string) => void;
}

export default function ProductDetailDrawer({
  product,
  language,
  currency,
  onClose,
  onAddToBag,
}: ProductDetailDrawerProps) {
  const t = TRANSLATIONS[language];

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || "ONE SIZE");
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0] || "");
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [isAlertVisible, setIsAlertVisible] = useState<boolean>(false);
  const [showSizeChart, setShowSizeChart] = useState<boolean>(false);

  const displayPrice =
    currency === "en"
      ? `$${product.priceUSD}`
      : `${product.priceMMK.toLocaleString()} MMK`;

  const isOutOfStock = product.stock <= 0;

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const handleSubmitToBag = () => {
    onAddToBag(product, selectedSize, selectedColor);
    setIsAlertVisible(true);
    setTimeout(() => {
      setIsAlertVisible(false);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6" id="detail-drawer-overlay">
      
      {/* Modal Main Board */}
      <div className="relative w-full max-w-5xl bg-[#0a0a0a] border border-neutral-800 rounded-none overflow-hidden max-h-[92vh] flex flex-col lg:flex-row" id="detail-board-card">
        
        {/* Subtle Alert toast overlay */}
        {isAlertVisible && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-red-600 text-white font-mono text-xs px-4 py-2.5 uppercase tracking-widest flex items-center gap-2 shadow-xl border border-red-500 animate-bounce">
            <Check className="w-4 h-4 text-white" />
            <span>{t.alert_added}</span>
          </div>
        )}

        {/* Close Button top corner */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-40 p-2 text-neutral-400 hover:text-white bg-black/60 border border-neutral-900 rounded-none transition-colors"
          id="close-drawer-button"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Columns 1: Images Display (Carousel style) */}
        <div className="w-full lg:w-1/2 bg-neutral-950 flex flex-col justify-between p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-neutral-800" id="detail-images-section">
          
          {/* Main Frame layout */}
          <div className="relative aspect-[3/4] flex-grow flex items-center justify-center overflow-hidden">
            <img
              src={product.images[activeImageIndex]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 brightness-95"
              referrerPolicy="no-referrer"
              id="active-carousel-image"
            />

            {/* Alternating Chevron Toggles */}
            {product.images.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-3 p-2 bg-black/50 hover:bg-red-650 text-white border border-neutral-900 transition"
                  id="prev-img-trigger"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-3 p-2 bg-black/50 hover:bg-red-650 text-white border border-neutral-900 transition"
                  id="next-img-trigger"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          {/* Miniature view chips row */}
          {product.images.length > 1 && (
            <div className="flex gap-2.5 mt-4 overflow-x-auto justify-center" id="carousel-chips">
              {product.images.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-12 h-16 bg-neutral-900 cursor-pointer overflow-hidden border transition-all ${
                    idx === activeImageIndex ? "border-red-650 scale-102" : "border-neutral-800 opacity-60"
                  }`}
                >
                  <img src={img} alt="Mini chip view" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Columns 2: Descriptions and Checkout Setup (Scrollable) */}
        <div className="w-full lg:w-1/2 flex flex-col justify-between max-h-[480px] lg:max-h-none overflow-y-auto p-6 sm:p-8" id="detail-descriptor-section">
          
          <div className="space-y-6">
            
            {/* Header / ID Code */}
            <div>
              <span className="text-[10px] font-mono tracking-widest text-red-500 uppercase block mb-1">
                {language === "en" ? product.category : product.categoryYg} / {product.id}
              </span>
              <h2 className="font-mono text-xl sm:text-2xl font-black text-white uppercase tracking-wider mb-2">
                {language === "en" ? product.name : product.nameYg}
              </h2>
              <span className="text-lg sm:text-xl font-mono font-black text-white block">
                {displayPrice}
              </span>
            </div>

            {/* Core Description block */}
            <p className="text-xs sm:text-sm font-mono text-neutral-400 capitalize bg-neutral-950 p-4 border border-neutral-900 leading-relaxed max-w-md">
              {language === "en" ? product.description : product.descriptionYg}
            </p>

            {/* Select Sizing buttons */}
            {!isOutOfStock && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">
                    {t.size_selector}
                  </span>
                  <button
                    onClick={() => setShowSizeChart(!showSizeChart)}
                    className="text-[10px] font-mono text-red-500 hover:text-white uppercase flex items-center gap-1 cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5 text-red-600" />
                    <span>{t.size_guide_btn}</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2" id="detail-size-chips">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3 py-2 text-xs font-mono border uppercase transition-all ${
                        selectedSize === sz
                          ? "bg-red-600 text-white border-red-650 font-black"
                          : "bg-transparent text-neutral-300 border-neutral-800 hover:border-neutral-600"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Model color selection */}
            {!isOutOfStock && product.colors.length > 0 && (
              <div>
                <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase block mb-2">
                  {t.color_selector}
                </span>
                <div className="flex flex-wrap gap-2" id="detail-color-chips">
                  {product.colors.map((col, idx) => {
                    const colorDisplay = language === "en" ? col : product.colorsYg[idx];
                    return (
                      <button
                        key={col}
                        onClick={() => setSelectedColor(col)}
                        className={`px-3.5 py-2 text-[10px] font-mono border uppercase transition-all ${
                          selectedColor === col
                            ? "bg-white text-black border-white font-black"
                            : "bg-transparent text-neutral-400 border-neutral-800 hover:border-neutral-650"
                        }`}
                      >
                        {colorDisplay}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Deep product storytelling (Myanmar / Yangon roots) */}
            <div className="border-t border-neutral-900 pt-5 mt-5">
              <span className="text-[9px] font-mono tracking-widest text-red-500 uppercase block mb-1">
                ARCHIVAL STORYTELLING & MANIFESTO
              </span>
              <p className="text-xs font-mono text-neutral-300 italic tracking-wider leading-relaxed">
                "{language === "en" ? product.storytelling : product.storytellingYg}"
              </p>
            </div>

          </div>

          {/* Trigger Order Bag block */}
          <div className="mt-8 pt-6 border-t border-neutral-950 flex flex-col gap-4">
            {!isOutOfStock ? (
              <button
                onClick={handleSubmitToBag}
                className="w-full py-4.5 bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-black tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2.5 rounded-none outline-none"
                id="add-to-bag-button"
              >
                <ShoppingBag className="w-4 h-4 text-white" />
                <span>{t.add_to_cart}</span>
              </button>
            ) : (
              <button
                disabled
                className="w-full py-4 bg-neutral-900 border border-neutral-850 text-neutral-600 text-xs font-mono font-black tracking-widest uppercase cursor-not-allowed"
              >
                {t.out_of_stock}
              </button>
            )}

            {/* Disclaimer information */}
            <span className="text-[9px] font-mono text-neutral-600 tracking-wider text-center uppercase">
              100% Cotton French Terry / Dry Clean Only / Designed in Burma
            </span>
          </div>

        </div>
      </div>

      {/* Sizing Chart Overlaid board */}
      {showSizeChart && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-[#0a0a0a] border border-neutral-800 p-6 sm:p-8 relative">
            <button
              onClick={() => setShowSizeChart(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white font-mono text-xs"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-mono text-lg font-black text-white uppercase tracking-widest mb-4">
              {t.size_guide_title}
            </h3>
            
            <p className="text-xs font-mono text-neutral-450 leading-relaxed uppercase mb-6 text-neutral-400">
              {t.size_guide_text}
            </p>

            <div className="border border-neutral-900 font-mono text-[10px] tracking-wider text-left overflow-hidden">
              <div className="grid grid-cols-4 bg-neutral-950 text-neutral-400 p-2.5 font-bold uppercase">
                <span>SIZE</span>
                <span>CHEST (IN)</span>
                <span>LENGTH (IN)</span>
                <span>SLEEVE</span>
              </div>
              <div className="grid grid-cols-4 p-2.5 border-t border-neutral-950 text-neutral-300 uppercase">
                <span className="font-bold">S</span>
                <span>44"</span>
                <span>27"</span>
                <span>Dropped</span>
              </div>
              <div className="grid grid-cols-4 p-2.5 border-t border-neutral-950 text-neutral-300 uppercase">
                <span className="font-bold">M</span>
                <span>46"</span>
                <span>28"</span>
                <span>Dropped</span>
              </div>
              <div className="grid grid-cols-4 p-2.5 border-t border-neutral-950 text-neutral-300 uppercase">
                <span className="font-bold">L</span>
                <span>48"</span>
                <span>29"</span>
                <span>Dropped</span>
              </div>
              <div className="grid grid-cols-4 p-2.5 border-t border-neutral-950 text-neutral-300 uppercase">
                <span className="font-bold">XL</span>
                <span>52"</span>
                <span>31"</span>
                <span>Baggy</span>
              </div>
            </div>
            
            <button
              onClick={() => setShowSizeChart(false)}
              className="mt-6 w-full py-2.5 bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-300 hover:text-white uppercase font-bold"
            >
              CLOSE GUIDE CHART
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
