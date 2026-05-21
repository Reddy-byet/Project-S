/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ShoppingBag, Globe, DollarSign, PenTool, User } from "lucide-react";
import { Language } from "../types";
import { TRANSLATIONS } from "../data";

interface NavigationProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  currency: "en" | "my"; // 'en' uses USD, 'my' uses MMK
  setCurrency: (curr: "en" | "my") => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export default function Navigation({
  language,
  setLanguage,
  currency,
  setCurrency,
  activeTab,
  setActiveTab,
  cartCount,
  onOpenCart,
}: NavigationProps) {
  const t = TRANSLATIONS[language];

  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-red-950/40" id="streto-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Slogan */}
          <div className="flex flex-col cursor-pointer" onClick={() => setActiveTab("home")} id="brand-logo-area">
            <h1 className="font-mono font-black text-2xl sm:text-3xl tracking-widest text-white leading-none">
              STRETO<span className="text-red-600">CULTURE</span>
            </h1>
            <span className="text-[9px] font-mono tracking-wider text-neutral-500 uppercase mt-1">
              {t.brand_slogan}
            </span>
          </div>

          {/* Core Desktop Navigation */}
          <nav className="hidden md:flex space-x-6 lg:space-x-8 text-xs font-mono font-bold tracking-wider" id="desktop-links">
            {[
              { id: "home", label: t.nav_home },
              { id: "shop", label: t.nav_shop },
              { id: "lookbook", label: t.nav_lookbook },
              { id: "assistant", label: t.nav_assistant },
              { id: "about", label: t.nav_about },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={`py-2 px-1 relative transition-colors duration-200 uppercase ${
                  activeTab === link.id
                    ? "text-red-500"
                    : "text-neutral-300 hover:text-white"
                }`}
                id={`nav-link-${link.id}`}
              >
                {link.label}
                {activeTab === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-red-600" />
                )}
              </button>
            ))}
          </nav>

          {/* Quick Controls */}
          <div className="flex items-center space-x-3 sm:space-x-5" id="nav-controls">
            
            {/* Language Switcher */}
            <button
              onClick={() => setLanguage(language === "en" ? "my" : "en")}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 hover:text-white hover:border-red-600 font-mono transition-all duration-300"
              title="Switch Language / ဘာသာစကား ပြောင်းရန်"
              id="lang-switcher"
            >
              <Globe className="w-3.5 h-3.5 text-red-500" />
              <span>{language === "en" ? "မြန်မာ" : "EN"}</span>
            </button>

            {/* Currency switcher / MMK-USD auto transition with language */}
            <button
              onClick={() => setCurrency(currency === "en" ? "my" : "en")}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 hover:text-white hover:border-red-600 font-mono transition-all duration-300"
              title="Toggle USD / MMK Currency View"
              id="currency-switcher"
            >
              <DollarSign className="w-3.5 h-3.5 text-red-500" />
              <span>{currency === "en" ? "USD" : "MMK"}</span>
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-neutral-300 hover:text-red-500 transition-colors duration-200"
              id="cart-trigger-button"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-[9px] font-mono font-bold leading-none text-white bg-red-600 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Sticky Rail */}
      <div className="md:hidden flex justify-around items-center h-12 bg-black border-t border-red-950/30 text-[10px] font-mono tracking-widest text-neutral-400" id="mobile-nav-rail">
        {[
          { id: "home", label: t.nav_home },
          { id: "shop", label: t.nav_shop },
          { id: "lookbook", label: t.nav_lookbook },
          { id: "assistant", label: "AI SUITE" },
        ].map((link) => (
          <button
            key={link.id}
            onClick={() => setActiveTab(link.id)}
            className={`py-2 uppercase font-black ${
              activeTab === link.id ? "text-red-500 font-bold" : "text-neutral-400"
            }`}
            id={`mob-nav-${link.id}`}
          >
            {link.label}
          </button>
        ))}
        <button
          onClick={() => setActiveTab("about")}
          className={`py-2 uppercase font-black ${
            activeTab === "about" ? "text-red-500 font-bold" : "text-neutral-400"
          }`}
          id="mob-nav-story"
        >
          {language === "en" ? "STORY" : "ဇာတ်လမ်း"}
        </button>
      </div>
    </header>
  );
}
