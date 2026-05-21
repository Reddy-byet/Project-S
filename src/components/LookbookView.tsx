/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { LookbookItem, Language, Product } from "../types";
import { LOOKBOOK, TRANSLATIONS, PRODUCTS } from "../data";
import { MapPin, Eye, Camera, PenTool, Radio } from "lucide-react";

interface LookbookViewProps {
  language: Language;
  onExploreProduct: (p: Product) => void;
}

export default function LookbookView({ language, onExploreProduct }: LookbookViewProps) {
  const t = TRANSLATIONS[language];

  // Map lookbook items back to styling products so users can navigate easily
  const getProductForLookbook = (itemId: string) => {
    if (itemId === "LK-01") return PRODUCTS.find(p => p.id === "ST-002"); // Graphic t-shirt
    if (itemId === "LK-02") return PRODUCTS.find(p => p.id === "ST-002");
    if (itemId === "LK-03") return PRODUCTS.find(p => p.id === "ST-001"); // Vintage hoodie
    if (itemId === "LK-04") return PRODUCTS.find(p => p.id === "ST-003"); // Designer Sneakers
    return null;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="lookbook-view-section">
      
      {/* Title */}
      <div className="border-b border-red-950/40 pb-6 mb-12 text-center" id="lookbook-introduction">
        <h2 className="font-mono text-3xl sm:text-5xl font-black uppercase text-white tracking-widest">
          {t.nav_lookbook}
        </h2>
        <p className="text-xs font-mono text-red-500 uppercase mt-2 tracking-widest">
          {language === "en" ? "Volume I: RAW MONSOON & YANGON UNDERGROUND GRAFFITI" : "အတွဲ ၁ - ရန်ကုန်မိုးရာသီနှင့် မြေအောက် ရေးခြစ်မှုအနုပညာ"}
        </p>
      </div>

      {/* Grid of Lookbook editorials */}
      <div className="space-y-16 sm:space-y-24" id="lookbook-list-container">
        {LOOKBOOK.map((item, idx) => {
          const productRelation = getProductForLookbook(item.id);
          const isEven = idx % 2 === 0;

          return (
            <div
              key={item.id}
              className={`flex flex-col lg:flex-row gap-8 lg:gap-16 items-center ${
                isEven ? "" : "lg:flex-row-reverse"
              }`}
              id={`lookbook-card-${item.id}`}
            >
              
              {/* Image box */}
              <div className="w-full lg:w-1/2 relative group overflow-hidden border border-neutral-900 bg-neutral-950">
                <img
                  src={item.image}
                  alt={language === "en" ? item.title : item.titleYg}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-out group-hover:scale-105 brightness-90 contrast-110"
                  referrerPolicy="no-referrer"
                  id={`lookbook-img-${item.id}`}
                />
                
                {/* Modern subtle frame overlays */}
                <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-black/60 border border-neutral-800 text-[10px] font-mono text-neutral-400">
                  {item.year}
                </div>

                <div className="absolute bottom-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {productRelation && (
                    <button
                      onClick={() => onExploreProduct(productRelation)}
                      className="px-4 py-2 text-xs font-mono bg-red-600 text-white font-bold hover:bg-white hover:text-black flex items-center gap-1.5 transition-all duration-300"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{language === "en" ? "SHOP THIS LOOK" : "စတိုင်လ်အား ဝယ်ယူမည်"}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Informative description panel */}
              <div className="w-full lg:w-1/2 flex flex-col justify-center" id={`lookbook-info-${item.id}`}>
                <div className="flex items-center gap-2 text-red-500 font-mono text-xs font-bold mb-3 uppercase tracking-wider">
                  <Radio className="w-3.5 h-3.5 animate-pulse text-red-600" />
                  <span>{item.id} / SC-RECORDING</span>
                </div>

                <h3 className="font-mono text-xl sm:text-3xl font-black text-white uppercase tracking-wider mb-4 leading-tight">
                  {language === "en" ? item.title : item.titleYg}
                </h3>

                {/* Pin info */}
                <div className="flex items-center gap-2 text-neutral-400 font-mono text-xs mb-6 bg-neutral-950/50 p-3 border border-neutral-900/60 w-fit">
                  <MapPin className="w-4 h-4 text-red-500" />
                  <span className="text-[11px] uppercase tracking-widest text-neutral-300">
                    {language === "en" ? item.location : item.locationYg}
                  </span>
                </div>

                {/* Vibe statement */}
                <div className="border-l-2 border-red-600 pl-4 mb-6">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-500 block mb-1">
                    VIBE DIRECTION
                  </span>
                  <p className="text-xs sm:text-sm font-mono text-neutral-300 leading-relaxed uppercase">
                    {language === "en" ? item.vibe : item.vibeYg}
                  </p>
                </div>

                {/* Button link to shop relevant gear */}
                {productRelation && (
                  <button
                    onClick={() => onExploreProduct(productRelation)}
                    className="w-full sm:w-fit px-6 py-3.5 bg-neutral-900 hover:bg-red-600 text-white text-xs font-mono font-bold tracking-widest uppercase transition-all duration-300 border border-neutral-800 hover:border-red-600 flex items-center justify-center gap-2"
                  >
                    <span>{language === "en" ? "INSPECT APPAREL CORES" : "ဝတ်ဆင်ထားသည့် ဖက်ရှင်အားကြည့်မည်"}</span>
                  </button>
                )}

              </div>
            </div>
          );
        })}
      </div>

      {/* Inspirational Quote Banner */}
      <div className="mt-24 p-8 sm:p-12 bg-gradient-to-br from-red-950/20 via-neutral-950 to-neutral-950 border border-red-950/40 text-center relative overflow-hidden" id="lookbook-manifesto">
        <div className="absolute top-0 right-0 p-4 border-b border-l border-red-950/40 text-[9px] text-neutral-600 font-mono">
          © STRETOCULTURE
        </div>
        <h4 className="font-mono text-lg sm:text-2xl font-black text-white uppercase tracking-widest mb-4">
          {language === "en" ? "YANGON RAWCULTURE CHRONICLES" : "ရန်ကုန်မြို့ပြ မြေအောက် ရေးခြစ်မှုမှတ်တမ်း"}
        </h4>
        <p className="max-w-2xl mx-auto text-xs sm:text-sm text-neutral-400 font-mono tracking-wider leading-relaxed">
          {language === "en" ? (
            "We are teenagers who grew up on Hledan flyover skateparks & Sule monsoons. The asphalt is our atelier, and the graffiti on downtown cement walls is our heritage. StretoCulture is the bridge to global runways."
          ) : (
            "ကျွန်ုပ်တို့သည် လှည်းတန်းတံတားအောက် စကိတ်ကွင်းများနှင့် ဆူးလေမိုးရေစက်များအကြား ကြီးပြင်းလာခဲ့သည့် ဆယ်ကျော်သက်များ ဖြစ်ကြသည်။ ကတ္တရာလမ်းမက ကျွန်ုပ်တို့၏ဖန်တီးမှုတိုက်ဖြစ်ပြီး မြို့ပြတံတိုင်းများပေါ်က ပန်းချီကားများက ကျွန်ုပ်တို့၏ အမှတ်တံဆိပ်ဖြစ်သည်။ StretoCulture သည် ကမ္ဘာ့အလယ်ဆီသို့ ချိတ်ဆက်ပေးမည့် တံတားဖြစ်ပါသည်။"
          )}
        </p>
      </div>

    </div>
  );
}
