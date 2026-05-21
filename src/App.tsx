/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Language, Product, CartItem } from "./types";
import { TRANSLATIONS, PRODUCTS } from "./data";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import ShopView from "./components/ShopView";
import LookbookView from "./components/LookbookView";
import OutfitAssistant from "./components/OutfitAssistant";
import ProductDetailDrawer from "./components/ProductDetailDrawer";
import CartDrawer from "./components/CartDrawer";
import CheckoutView from "./components/CheckoutView";
import AboutContact from "./components/AboutContact";
import { Instagram, Facebook, Mail, ShieldAlert, Sparkles, MoveRight, ShoppingBag } from "lucide-react";

export default function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [currency, setCurrency] = useState<"en" | "my">("en"); // "en" is USD, "my" is MMK
  const [activeTab, setActiveTab] = useState<string>("home");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState<boolean>(false);

  // Auto set currency according to language to make it highly convenient
  useEffect(() => {
    setCurrency(language === "en" ? "en" : "my");
  }, [language]);

  // Shopping bag operations
  const handleQuickAdd = (product: Product) => {
    const size = product.sizes[0] || "ONE SIZE";
    const color = product.colors[0] || "";
    handleAddToBag(product, size, color);
  };

  const handleAddToBag = (product: Product, size: string, color: string) => {
    setCartItems((prev) => {
      // Find matching item by id, size and color
      const existingIdx = prev.findIndex(
        (it) =>
          it.product.id === product.id &&
          it.selectedSize === size &&
          it.selectedColor === color
      );

      if (existingIdx > -1) {
        const cloned = [...prev];
        cloned[existingIdx].quantity += 1;
        return cloned;
      } else {
        return [...prev, { product, selectedSize: size, selectedColor: color, quantity: 1 }];
      }
    });
  };

  const handleUpdateQty = (idx: number, qty: number) => {
    if (qty <= 0) {
      handleRemoveItem(idx);
      return;
    }
    setCartItems((prev) => {
      const cloned = [...prev];
      cloned[idx].quantity = qty;
      return cloned;
    });
  };

  const handleRemoveItem = (idx: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleCheckoutTransition = () => {
    setCartOpen(false);
    setActiveTab("checkout");
  };

  const handleSuccessOrder = () => {
    setCartItems([]);
    setActiveTab("home");
  };

  const countTotalCartItems = cartItems.reduce((acc, it) => acc + it.quantity, 0);
  const t = TRANSLATIONS[language];

  // Best Sellers list for featured space
  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#070707] text-white flex flex-col justify-between font-sans selection:bg-red-650 selection:text-white" id="streto-root-layout">
      
      {/* Navigation Suite */}
      <Navigation
        language={language}
        setLanguage={setLanguage}
        currency={currency}
        setCurrency={setCurrency}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={countTotalCartItems}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Main Pages Switchboard */}
      <main className="flex-grow">
        {activeTab === "home" && (
          <div id="home-view-index">
            
            {/* Cinematic Hero header */}
            <Hero
              language={language}
              onExplore={() => setActiveTab("shop")}
              onOpenAssistant={() => setActiveTab("assistant")}
            />

            {/* Featured Best Sellers Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" id="featured-releases-strip">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-red-950/40 pb-5 mb-10" id="featured-title">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-red-500 uppercase block mb-1">
                    {language === "en" ? "CHOSEN ARCHIVE GEAR" : "အကြမ်းစားရွေးချယ်မှု"}
                  </span>
                  <h3 className="font-mono text-2xl sm:text-4xl font-black uppercase text-white tracking-widest">
                    {language === "en" ? "BEST SELLING RELEASES" : "လူကြိုက်အများဆုံး ဝတ်စုံများ"}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveTab("shop")}
                  className="mt-4 sm:mt-0 font-mono text-xs text-neutral-400 hover:text-white uppercase flex items-center gap-1.5 group cursor-pointer"
                >
                  <span>{language === "en" ? "DISCOVER ALL RELEASES" : "ကုန်ပစ္စည်း အားလုံးကြည့်မည်"}</span>
                  <MoveRight className="w-4 h-4 text-red-500 group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>

              {/* Grid 3 Top items */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" id="featured-grid">
                {featuredProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="relative flex flex-col bg-[#0b0b0b] border border-neutral-900 group overflow-hidden hover:border-red-950/50 transition-all duration-300"
                  >
                    {/* Image */}
                    <div
                      className="aspect-[3/4] bg-neutral-950 cursor-pointer overflow-hidden relative"
                      onClick={() => setSelectedProduct(prod)}
                    >
                      <img
                        src={prod.images[0]}
                        alt={prod.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 left-3 bg-red-650 text-white font-mono text-[8px] tracking-widest px-2 py-0.5 rounded-none font-bold uppercase">
                        POPULAR CORES
                      </div>
                    </div>

                    {/* Meta */}
                    <div className="p-4 flex flex-col justify-between flex-grow bg-gradient-to-b from-[#0a0a0a] to-[#040404]" id={`labels-${prod.id}`}>
                      <div>
                        <span className="text-[9px] font-mono tracking-widest text-neutral-500 uppercase block mb-1">
                          {language === "en" ? prod.category : prod.categoryYg}
                        </span>
                        <h4
                          onClick={() => setSelectedProduct(prod)}
                          className="text-xs sm:text-sm font-mono font-bold tracking-wider text-neutral-200 hover:text-red-500 cursor-pointer line-clamp-1 uppercase transition-colors"
                        >
                          {language === "en" ? prod.name : prod.nameYg}
                        </h4>
                      </div>
                      
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xs sm:text-sm font-mono font-black text-white">
                          {currency === "en" ? `$${prod.priceUSD}` : `${prod.priceMMK.toLocaleString()} MMK`}
                        </span>
                        <button
                          onClick={() => handleQuickAdd(prod)}
                          className="p-2.5 bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 hover:border-red-600 text-neutral-300 hover:text-white text-[10px] font-mono tracking-widest duration-300"
                        >
                          {language === "en" ? "QUICK ADD" : "တန်းထည့်ရန်"}
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </section>

            {/* Campaign Lookbook preview segment with custom visual backgrounds */}
            <section className="relative py-24 sm:py-32 bg-neutral-950 border-t border-b border-red-950/30 overflow-hidden" id="campaign-lookbook-strip">
              <div className="absolute inset-0 opacity-20 pointer-events-none select-none z-0">
                <img
                  src="/src/assets/images/streto_lookbook_2_1779354202762.png"
                  alt="Aesthetic print details background"
                  className="w-full h-full object-cover filter blur-xs brightness-30"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white" id="campaign-callout">
                <span className="text-red-500 font-mono text-[10px] tracking-widest uppercase block mb-3">
                  STRETO MONSOON STORY PREVIEW
                </span>
                <h3 className="font-mono text-xl sm:text-3xl font-black uppercase tracking-widest mb-6">
                  {language === "en" ? "VOLUME I: THE MONSOON ALLIANCE" : "ရန်ကုန် ရေးခြစ်မှု လမ်းဘေးမှတ်တမ်း - အတွဲ ၁"}
                </h3>
                <p className="text-xs sm:text-sm font-mono text-neutral-400 uppercase tracking-widest mb-8 leading-relaxed max-w-2xl mx-auto">
                  {language === "en" 
                    ? "Explore the raw concrete textures of Hledan Flyover and heritage colonial alleys of downtown Yangon. Captured with native analog grain, designed by Burmese teenagers."
                    : "ရန်ကုန်လှည်းတန်းခရိုင်နှင့် ကိုလိုနီလမ်းကြားများကြားက ကွန်ကရစ်အနုပညာများကို မြေအောက်စတိုင် ရိုက်ကူးမှု။"}
                </p>

                <button
                  onClick={() => setActiveTab("lookbook")}
                  className="px-10 py-4.5 bg-red-600 hover:bg-white hover:text-black text-white text-xs font-mono font-black tracking-widest uppercase transition-all duration-300"
                >
                  {language === "en" ? "ENTER THE LOOKBOOK" : "စတိုင်လ်စာအုပ် ကြည့်ရန်"}
                </button>
              </div>
            </section>

            {/* Brand story brief snippet list */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" id="brief-pillars-index">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12" id="story-row-snippet">
                
                <div className="space-y-4" id="our-story-headline-card">
                  <span className="text-red-500 font-mono text-[10px] tracking-widest uppercase block">
                    THE STORY CORES
                  </span>
                  <h3 className="font-mono text-xl sm:text-3xl font-black text-white uppercase tracking-wider">
                    {language === "en" ? "YANGON UNDERGROUND REBEL COLLECTIVE" : "ရန်ကုန်မြေအောက် လမ်းဘေးလူငယ်အဖွဲ့"}
                  </h3>
                  <p className="text-xs sm:text-sm font-mono text-neutral-450 text-neutral-400 capitalize tracking-wider leading-relaxed">
                    {t.story_body_1}
                  </p>
                  <button
                    onClick={() => setActiveTab("about")}
                    className="font-mono text-xs text-red-500 hover:text-white uppercase inline-block border-b border-red-600 pb-0.5"
                  >
                    {language === "en" ? "READ FULL MANIFESTO STORY" : "အပြည့်အစုံဖတ်ရန်"}
                  </button>
                </div>

                <div className="bg-[#0a0a0a] border border-neutral-900 p-6 sm:p-8 flex flex-col justify-between h-fit relative">
                  <div className="text-[10px] text-neutral-500 font-mono">SC-ALLIED-FACTION</div>
                  
                  <div className="my-6 space-y-2">
                    <span className="font-mono text-xs font-black text-white uppercase block">
                      STIYLING DESIGN SUITE NOW INTESTING
                    </span>
                    <p className="text-[11px] font-mono text-neutral-450 text-neutral-400 uppercase leading-relaxed">
                      Consult our generative lead designer AI directly built in the website layout to match perfect streetwear combinations! Choose hoodies, cargo wear, or matching sneakers instantly.
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveTab("assistant")}
                    className="w-full py-3 bg-neutral-900 hover:bg-red-600 text-white text-xs font-mono font-bold tracking-widest uppercase duration-300"
                  >
                    {t.recommend_outfit}
                  </button>
                </div>

              </div>
            </section>

          </div>
        )}

        {/* Shop View Panel */}
        {activeTab === "shop" && (
          <ShopView
            language={language}
            currency={currency}
            onSelectProduct={setSelectedProduct}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {/* Lookbook View Panel */}
        {activeTab === "lookbook" && (
          <LookbookView
            language={language}
            onExploreProduct={setSelectedProduct}
          />
        )}

        {/* Outfit Assistant Panel */}
        {activeTab === "assistant" && (
          <OutfitAssistant
            language={language}
            onExploreProduct={setSelectedProduct}
            onAddProductToBag={(p, sz, clr) => handleAddToBag(p, sz, clr)}
          />
        )}

        {/* About & Story / Contact Panel */}
        {activeTab === "about" && (
          <AboutContact
            language={language}
          />
        )}

        {/* Checkout input panel */}
        {activeTab === "checkout" && (
          <CheckoutView
            cartItems={cartItems}
            language={language}
            currency={currency}
            onSuccessOrder={handleSuccessOrder}
          />
        )}
      </main>

      {/* Brand Footer coordinates */}
      <footer className="bg-black border-t border-red-950/20 py-12" id="brand-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8" id="footer-gathers">
          
          {/* Slogans */}
          <div className="md:col-span-4 space-y-4" id="footer-branding">
            <h4 className="font-mono font-black text-xl tracking-widest text-white leading-none">
              STRETO<span className="text-red-600">CULTURE</span>
            </h4>
            <p className="text-[11px] font-mono text-neutral-500 uppercase leading-relaxed max-w-sm">
              World-class luxury underground streetwear brand from Yangon, Myanmar (Burma). 
              Crafted by teenagers, owned by the streets, representing raw creativity.
            </p>
            <div className="text-[10px] font-mono text-neutral-600">
              © {new Date().getFullYear()} STRETOCO. ALL RIGHTS RESERVED SECT.
            </div>
          </div>

          {/* Nav Links column */}
          <div className="md:col-span-3 space-y-3 font-mono text-xs uppercase" id="footer-navigation">
            <span className="text-[10px] text-red-500 tracking-wider block font-bold mb-1">
              ARCHIVES DIVISION
            </span>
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
                className="block text-neutral-450 hover:text-white transition duration-200 py-1"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Direct channels */}
          <div className="md:col-span-5 space-y-4 font-mono text-xs uppercase" id="footer-channels">
            <span className="text-[10px] text-red-500 tracking-wider block font-bold">
              ALLIED COMMUNICATIONS channel
            </span>
            <p className="text-[10px] text-neutral-500 max-w-xs leading-relaxed lowercase">
              Write securely to <span className="text-white">stretoculturehomies@gmail.com</span> or follow our central Facebook feed page to join lookbook castings.
            </p>
            
            {/* Social icons row */}
            <div className="flex gap-4" id="footer-social-row">
              <a
                href="https://www.facebook.com/share/18kUTdS2qm/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-neutral-950 border border-neutral-900 text-neutral-400 hover:text-white hover:border-red-600 hover:bg-neutral-900 transition-all duration-300"
                title="Follow FaceBook Page"
              >
                <Facebook className="w-4 h-4 text-blue-500" />
              </a>
              <a
                href="mailto:stretoculturehomies@gmail.com"
                className="p-3 bg-neutral-950 border border-neutral-900 text-neutral-400 hover:text-white hover:border-red-600 hover:bg-neutral-900 transition-all duration-300"
                title="Send secure Mail"
              >
                <Mail className="w-4 h-4 text-red-500" />
              </a>
            </div>

            {/* Platform indicator */}
            <div className="inline-flex items-center gap-1.5 text-[8px] text-neutral-600 tracking-widest border border-neutral-950 px-2 py-1">
              <ShieldAlert className="w-3.5 h-3.5 text-red-900" />
              <span>STRETO STRIPE-INTEGRATED WEB CORES</span>
            </div>
          </div>

        </div>
      </footer>

      {/* Product Information detailed Modal / Dialog drawer */}
      {selectedProduct && (
        <ProductDetailDrawer
          product={selectedProduct}
          language={language}
          currency={currency}
          onClose={() => setSelectedProduct(null)}
          onAddToBag={(p, sz, clr) => handleAddToBag(p, sz, clr)}
        />
      )}

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        language={language}
        currency={currency}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckoutTransition}
      />

    </div>
  );
}
