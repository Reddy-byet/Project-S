/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Sparkles, Terminal, Swords, RefreshCw, Layers, Check, ShoppingBag } from "lucide-react";
import { Language, Product } from "../types";
import { TRANSLATIONS, PRODUCTS } from "../data";

interface OutfitAssistantProps {
  language: Language;
  onExploreProduct: (p: Product) => void;
  onAddProductToBag: (p: Product, size: string, color: string) => void;
}

interface StylistSuggestion {
  outfitIdea: string;
  stylingDescription: string;
  additionalAccessories: string;
  burnSpiritQuote: string;
}

export default function OutfitAssistant({
  language,
  onExploreProduct,
  onAddProductToBag,
}: OutfitAssistantProps) {
  const t = TRANSLATIONS[language];

  const [vibe, setVibe] = useState<string>("");
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<StylistSuggestion | null>(null);
  const [errorString, setErrorString] = useState<string | null>(null);

  // Suggested quick vibe tag buttons
  const suggestedVibes = language === "en" ? [
    "Skateboarding in Sule Pagoda rain",
    "Downtown Yangon hipster night event",
    "Underground grunge hiphop concert",
    "Oversized techwear cyberpunk setup"
  ] : [
    "ဆူးလေဘုရား မိုးရေထဲ စကိတ်စီးဖက်ရှင်",
    "ရန်ကုန်မြို့လယ် ရှေးဟောင်းလမ်းကြား စတိုင်လ်",
    "မြေအောက်ဟစ်ဟော့ပွဲတော် ဝတ်စုံ",
    "မိုးရာသီ ကာဂိုအပွစတိုင်လ်"
  ];

  const handleToggleItem = (productId: string) => {
    if (selectedItemIds.includes(productId)) {
      setSelectedItemIds(selectedItemIds.filter((id) => id !== productId));
    } else {
      setSelectedItemIds([...selectedItemIds, productId]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorString(null);
    setResult(null);

    // Dynamic product selection titles
    const chosenProductDetails = PRODUCTS.filter((p) => selectedItemIds.includes(p.id))
      .map((p) => `${p.id} (${p.name})`);

    try {
      const response = await fetch("/api/styling-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vibe: vibe || "Yangon street rebel",
          selectedItems: chosenProductDetails,
          lang: language,
        }),
      });

      const data = await response.json();
      if (data && data.success) {
        setResult(data.result);
      } else {
        throw new Error(data.error || "Failed to retrieve recommendations");
      }
    } catch (e: any) {
      console.error(e);
      setErrorString(language === "en" ? "Styling grid connection failed. Please retry." : "စတိုင်လ်လမ်းညွှန်ချက် မရယူနိုင်ပါ။ ကျေးဇူးပြု၍ ထပ်မံကြိုးစားပါ။");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="outfit-copilot-section">
      
      {/* Title */}
      <div className="border-b border-red-950/40 pb-6 mb-12 text-center" id="copilot-intro">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#100505]/65 border border-red-900/40 text-red-500 font-mono text-[10px] tracking-widest uppercase mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>STRETO INTEGRATED STYLING CO-PILOT</span>
        </div>
        <h2 className="font-mono text-3xl sm:text-5xl font-black uppercase text-white tracking-widest mt-2">
          {t.recommendation_title}
        </h2>
        <p className="text-xs font-mono text-neutral-400 uppercase mt-2 tracking-widest">
          {language === "en" ? "Consult our Lead Architect AI for custom street looks & item matching" : "သင့်ဝတ်ဆင်လိုသောပုံစံနှင့် လိုက်ဖက်မည့် ကန့်သတ်ထုတ်ကုန်ပစ္စည်းများကို AI စတိုင်လ်ကျကျ ရွေးချယ်ပေးမည်"}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="styling-interface-row">
        
        {/* Input Panel Form (Cols 5) */}
        <div className="lg:col-span-6 bg-[#0a0a0a] border border-neutral-900 p-6 sm:p-8 flex flex-col justify-between relative" id="assistant-form-card">
          <div className="absolute top-0 right-0 p-3 text-[9px] font-mono text-neutral-600">
            SC-CO-PILOT-v1.1
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Step 1: Vibe */}
            <div>
              <label className="block text-neutral-400 font-mono text-xs uppercase tracking-wider mb-3">
                {language === "en" ? "1. INPUT YOUR URBAN VIBE OR SCENE" : "၁။ ဝတ်ဆင်လိုသော ပတ်ဝန်းကျင် သို့မဟုတ် ပုံစံ"}
              </label>
              <textarea
                value={vibe}
                onChange={(e) => setVibe(e.target.value)}
                placeholder={t.recommendation_placeholder}
                rows={3}
                className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs font-mono rounded-none focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-650 resize-none"
                required
              />

              {/* Quick Vibes List */}
              <div className="mt-3 flex flex-wrap gap-2" id="vibe-suggestions">
                {suggestedVibes.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setVibe(tag)}
                    className="px-3 py-1.5 bg-neutral-900 hover:bg-red-950/45 hover:text-red-500 border border-neutral-800 hover:border-red-900/60 transition text-[10px] font-mono text-neutral-400 uppercase"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Choose Products */}
            <div>
              <label className="block text-neutral-400 font-mono text-xs uppercase tracking-wider mb-3">
                {language === "en" ? "2. INCLUDE SPECIFIC STRETO APPARELS" : "၂။ အောက်ပါ ကုန်ပစ္စည်းများထဲမှ ရွေးချယ်ထည့်သွင်းမည်"}
              </label>
              
              <div className="grid grid-cols-2 gap-3" id="assistant-items-picker">
                {PRODUCTS.map((prod) => {
                  const isChecked = selectedItemIds.includes(prod.id);
                  return (
                    <div
                      key={prod.id}
                      onClick={() => handleToggleItem(prod.id)}
                      className={`relative p-3 border cursor-pointer select-none transition-all duration-300 flex flex-col justify-between ${
                        isChecked 
                          ? "bg-red-950/20 border-red-800 text-white" 
                          : "bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-mono font-black">{prod.id}</span>
                        {isChecked && <Check className="w-3.5 h-3.5 text-red-500" />}
                      </div>
                      <span className="text-[11px] font-mono leading-tight font-bold truncate uppercase block">
                        {language === "en" ? prod.name : prod.nameYg}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Trigger Submission button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-black tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2.5 rounded-none outline-none ${
                loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
              }`}
              id="assistant-submit"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>{language === "en" ? "DECODING VECTOR LOOK..." : "ဗိသုကာပုံစံများ ရေးဆွဲနေသည်..."}</span>
                </>
              ) : (
                <>
                  <Swords className="w-4 h-4 text-white" />
                  <span>{t.recommend_outfit}</span>
                </>
              )}
            </button>
          </form>

        </div>

        {/* Output Panel Form (Cols 7) */}
        <div className="lg:col-span-6 bg-[#040404] border border-neutral-900 border-dashed p-6 sm:p-8 flex flex-col justify-center min-h-[350px] relative overflow-hidden" id="assistant-result-card">
          
          {/* Decorative outline background */}
          <div className="absolute inset-0 bg-gradient-to-br from-red-950/5 via-transparent to-transparent pointer-events-none" />

          {loading && (
            <div className="space-y-4 text-center z-10" id="assistant-loading-state">
              <Terminal className="w-8 h-8 text-red-600 mx-auto animate-pulse" />
              <div className="space-y-2">
                <p className="text-xs font-mono text-red-500 uppercase tracking-widest">
                  [SC-CONNECTION-SECURED]
                </p>
                <p className="text-xs font-mono text-neutral-400 capitalize animate-pulse">
                  Querying Streets AI with style request...
                </p>
              </div>
              
              {/* Subtle tech outline logs bar */}
              <div className="max-w-xs mx-auto border border-neutral-950 p-2.5 bg-neutral-950 rounded text-left">
                <span className="block text-[8px] font-mono text-neutral-500"><span className="text-red-600">✓</span> Initialized system agent...</span>
                <span className="block text-[8px] font-mono text-neutral-500"><span className="text-red-600">✓</span> Loaded language dictionaries: {language === "en" ? "EN" : "Burmese"}...</span>
                <span className="block text-[8px] font-mono text-neutral-500"><span className="text-red-500">⏳</span> Processing style tensors...</span>
              </div>
            </div>
          )}

          {!loading && !result && !errorString && (
            <div className="text-center z-10 space-y-3" id="assistant-neutral-state">
              <Layers className="w-8 h-8 text-neutral-600 mx-auto" />
              <h3 className="font-mono text-xs font-black uppercase tracking-wider text-neutral-400">
                {language === "en" ? "DECK DESIGN TERMINAL IDLE" : "ဒီဇိုင်းဆွဲကိရိယာ အသင့်ရှိသည်"}
              </h3>
              <p className="max-w-xs mx-auto text-[11px] font-mono text-neutral-500 tracking-wider">
                {language === "en" 
                  ? "Select products, pick or define an urban scene concept, and command the AI co-pilot above."
                  : "ကုန်ပစ္စည်းများနှင့် ဝတ်ဆင်လိုသည့်ပုံစံကို ရွေးချယ်ပြီး ဆွဲခိုင်းလိုက်ပါ။"}
              </p>
            </div>
          )}

          {errorString && (
            <div className="text-center z-10 space-y-2" id="assistant-error-state">
              <span className="inline-block px-3 py-1 bg-red-950/20 border border-red-800 text-[10px] font-mono text-red-500 uppercase">
                ERROR CODE - ST-05
              </span>
              <p className="text-xs font-mono text-neutral-400">{errorString}</p>
            </div>
          )}

          {/* Actual Result Render */}
          {!loading && result && (
            <div className="space-y-6 sm:space-y-8 z-10 text-left" id="styling-recommendation-output">
              
              {/* Outfit Header */}
              <div className="border-b border-red-950/40 pb-4">
                <span className="text-[9px] font-mono text-red-500 uppercase tracking-widest block mb-1">
                  RECOMMENDED FITTING DIR
                </span>
                <h3 className="font-mono text-lg sm:text-2xl font-black text-white uppercase tracking-wider leading-none">
                  {result.outfitIdea}
                </h3>
              </div>

              {/* Styling Details */}
              <div className="space-y-2">
                <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block">
                  LAYER & SILHOUETTE DESIGN
                </span>
                <p className="text-xs sm:text-sm font-mono text-neutral-300 leading-relaxed uppercase">
                  {result.stylingDescription}
                </p>
              </div>

              {/* Accessory additions */}
              <div className="space-y-2">
                <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block">
                  BESPOKE ACCESSORIES & ATTITUDE
                </span>
                <p className="text-xs sm:text-sm font-mono text-neutral-400 leading-relaxed uppercase">
                  {result.additionalAccessories}
                </p>
              </div>

              {/* Glowing Manifesto Quote Quote */}
              <div className="p-4 bg-neutral-950 border border-red-950/30">
                <span className="text-[8px] font-mono text-red-650 uppercase tracking-widest block mb-1">
                  RAW CORES SLOGAN
                </span>
                <p className="font-mono text-xs italic font-bold text-red-500 uppercase tracking-wide">
                  "{result.burnSpiritQuote}"
                </p>
              </div>

              {/* Multi action triggers */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-neutral-900" id="output-actions">
                {PRODUCTS.filter(p => selectedItemIds.includes(p.id)).map((p) => (
                  <button
                    key={p.id}
                    onClick={() => onExploreProduct(p)}
                    className="px-3 py-1.5 bg-neutral-900 hover:bg-neutral-800 text-[10px] font-mono text-white transition border border-neutral-800 uppercase"
                  >
                    {language === "en" ? `SHOP ${p.id}` : `${p.id} ဝယ်ရန်`}
                  </button>
                ))}
              </div>

            </div>
          )}

        </div>
      </div>

    </div>
  );
}
