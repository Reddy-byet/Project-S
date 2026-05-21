/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ArrowDown, Flame, Zap, ShieldAlert } from "lucide-react";
import { Language } from "../types";
import { TRANSLATIONS } from "../data";

interface HeroProps {
  language: Language;
  onExplore: () => void;
  onOpenAssistant: () => void;
}

export default function Hero({ language, onExplore, onOpenAssistant }: HeroProps) {
  const t = TRANSLATIONS[language];

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center bg-black overflow-hidden" id="streto-hero">
      
      {/* Cinematic Hero Background overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-red-950/20 z-10" />
        <img
          src="/src/assets/images/streto_hero_bg_1779354167141.png"
          alt="StretoCulture Yangon Lookbook"
          className="w-full h-full object-cover scale-105 animation-slow-zoom brightness-50 contrast-115 select-none"
          referrerPolicy="no-referrer"
          id="hero-bg-visual"
        />
      </div>

      {/* Cyberpunk Graffiti Splatter effect styling */}
      <div className="absolute top-1/4 left-10 opacity-20 pointer-events-none select-none z-10 hidden lg:block" id="graffiti-deco-1">
        <span className="font-sans text-9xl tracking-tighter text-red-600/35 font-extrabold rotate-[-12deg] capitalize block">
          STRETO
        </span>
      </div>
      <div className="absolute bottom-1/4 right-10 opacity-15 pointer-events-none select-none z-10 hidden lg:block" id="graffiti-deco-2">
        <span className="font-mono text-8xl tracking-widest text-white/20 font-black rotate-[8deg] uppercase block">
          RAW CREATIVITY
        </span>
      </div>

      {/* Main Content Card container */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 text-center text-white" id="hero-core-content">
        
        {/* Subtle glowing notification label */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/45 border border-red-800/40 text-[10px] font-mono tracking-widest text-red-400 mb-6 sm:mb-8 animate-pulse" id="lookbook-notice">
          <Flame className="w-3.5 h-3.5" />
          <span>YANGON UNDERGROUND EDITION / 2026</span>
        </div>

        {/* Big Editorial Heading */}
        <h2 className="font-mono text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-4 sm:mb-6" id="hero-headline">
          {language === "en" ? (
            <>
              UNLEASH THE <br />
              <span className="text-red-600 block sm:inline">RAW CREATIVITY</span>
            </>
          ) : (
            <>
              အကြမ်းစား <br />
              <span className="text-red-600 block sm:inline">လက်ရာများ</span>
            </>
          )}
        </h2>

        {/* Brand Slogan Translation */}
        <p className="max-w-xl mx-auto text-sm sm:text-lg text-neutral-400 font-mono tracking-wide leading-relaxed mb-8 sm:mb-12 font-medium" id="hero-subtext">
          {language === "en" ? (
            "Luxurious streetwear born in the monsoons of Yangon, Burma. Crafted with ultra-heavyweight armor drapes, blending historic syllables with rebellious street energy."
          ) : (
            "ရန်ကုန်မြို့တော်ရဲ့ မိုးသက်လေတွေအကြား ပေါက်ဖွားလာတဲ့ တန်ဖိုးမြင့်လမ်းဘေးလူငယ်ဖက်ရှင်။ ထူထဲလေးလံသော အထည်ချုပ်လုပ်မှုနှင့် ခေတ်သစ်ပုန်ကန်မှုတို့ ပေါင်းစပ်ဖန်တီးချက်။"
          )}
        </p>

        {/* Multi CTA Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 max-w-lg mx-auto" id="hero-ctas">
          
          <button
            onClick={onExplore}
            className="w-full sm:w-auto px-10 py-5 bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-black tracking-widest uppercase transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-red-600/20 flex items-center justify-center gap-2.5 rounded-none"
            id="explore-products-button"
          >
            <span>{language === "en" ? "ARCHIVE SHOP" : "ကုန်ပစ္စည်းများကြည့်ရန်"}</span>
            <Zap className="w-4 h-4 ml-1" />
          </button>

          <button
            onClick={onOpenAssistant}
            className="w-full sm:w-auto px-10 py-5 bg-transparent hover:bg-neutral-900 text-white text-xs font-mono font-black tracking-widest uppercase border border-neutral-700 hover:border-red-600 transition-all duration-300 flex items-center justify-center gap-2.5 rounded-none"
            id="ai-styling-ctabutton"
          >
            <span>{language === "en" ? "CONSULT AI STYLIST" : "AI ဖက်ရှင်ဗိသုကာ"}</span>
          </button>
        </div>

        {/* Scroll down indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity cursor-pointer hidden md:flex" onClick={onExplore} id="scroll-wheel">
          <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">
            {language === "en" ? "SCROLL TO DISCOVER" : "အောက်သို့ဆွဲရန်"}
          </span>
          <ArrowDown className="w-4 h-4 text-neutral-400 animate-bounce" />
        </div>

      </div>
    </div>
  );
}
