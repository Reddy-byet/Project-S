/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { X, Trash2, ArrowRight, Shield, RefreshCw } from "lucide-react";
import { CartItem, Language } from "../types";
import { TRANSLATIONS } from "../data";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  language: Language;
  currency: "en" | "my";
  onUpdateQty: (idx: number, qty: number) => void;
  onRemoveItem: (idx: number) => void;
  onCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  language,
  currency,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  const t = TRANSLATIONS[language];

  if (!isOpen) return null;

  const totalCalculated = cartItems.reduce((acc, item) => {
    const itemPrice = currency === "en" ? item.product.priceUSD : item.product.priceMMK;
    return acc + itemPrice * item.quantity;
  }, 0);

  const displayTotal =
    currency === "en"
      ? `$${totalCalculated}`
      : `${totalCalculated.toLocaleString()} MMK`;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end" id="cart-drawer-overlay">
      
      {/* Drawer Card */}
      <div className="w-full max-w-md bg-[#0a0a0a] border-l border-neutral-900 h-full flex flex-col justify-between p-6 sm:p-8 relative" id="cart-drawer-container">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-950 pb-5">
          <div className="flex items-center gap-2">
            <h3 className="font-mono text-lg font-black text-white uppercase tracking-widest">
              {t.cart_title}
            </h3>
            <span className="px-2 py-0.5 bg-neutral-900 text-[10px] text-red-500 font-mono font-bold">
              {cartItems.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white bg-neutral-950/40 border border-neutral-900 rounded-none transition"
            id="close-cart-trigger"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content list (Scrollable) */}
        <div className="flex-grow overflow-y-auto py-5 space-y-4" id="cart-scroller">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-neutral-500 space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest">{t.cart_empty}</span>
            </div>
          ) : (
            cartItems.map((item, idx) => {
              const itemPrice = currency === "en" ? item.product.priceUSD : item.product.priceMMK;
              const productTitle = language === "en" ? item.product.name : item.product.nameYg;

              return (
                <div
                  key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${idx}`}
                  className="flex gap-4 p-4.5 bg-neutral-950 border border-neutral-900 hover:border-red-950/40 transition-colors"
                  id={`cart-item-row-${idx}`}
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-16 h-20 object-cover border border-neutral-900"
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-mono font-black text-white hover:text-red-500 transition-colors cursor-pointer uppercase line-clamp-1">
                        {productTitle}
                      </h4>
                      
                      {/* Configuration selected Sizing / Shades */}
                      <span className="text-[9px] font-mono text-neutral-500 block uppercase mt-0.5">
                        {item.selectedSize} / {item.selectedColor}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-2.5">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-neutral-900 bg-neutral-900/40">
                        <button
                          onClick={() => onUpdateQty(idx, item.quantity - 1)}
                          className="px-2.5 py-1 text-xs font-mono text-neutral-400 hover:text-white"
                          id={`qty-minus-${idx}`}
                        >
                          -
                        </button>
                        <span className="px-2 text-xs font-mono text-white font-bold">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQty(idx, item.quantity + 1)}
                          className="px-2.5 py-1 text-xs font-mono text-neutral-400 hover:text-white"
                          id={`qty-plus-${idx}`}
                        >
                          +
                        </button>
                      </div>

                      {/* Item Price and delete button */}
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-mono font-bold text-white">
                          {currency === "en" ? `$${itemPrice * item.quantity}` : `${(itemPrice * item.quantity).toLocaleString()} MMK`}
                        </span>
                        
                        <button
                          onClick={() => onRemoveItem(idx)}
                          className="p-1.5 text-neutral-500 hover:text-red-500"
                          title="Erase Outfit from Bag"
                          id={`remove-item-${idx}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer actions panel */}
        {cartItems.length > 0 && (
          <div className="border-t border-neutral-950 pt-5 space-y-4 bg-gradient-to-t from-[#0a0a0a] to-[#0a0a0a]/30">
            
            <div className="flex items-center justify-between text-sm font-mono font-bold text-white">
              <span className="text-xs text-neutral-500 tracking-widest uppercase">{t.subtotal}</span>
              <span className="text-base text-red-500">{displayTotal}</span>
            </div>

            <p className="text-[10px] font-mono text-neutral-500 leading-relaxed uppercase">
              {language === "en" 
                ? "Secure digital deposit active. Duties computed dynamically based on postal destination."
                : "အမြန်ချောပို့သတင်းအချက်အလက်များကို မှာယူမှုအတည်ပြုရာတွင် ထည့်သွင်းပေးရမည်။"}
            </p>

            <button
              onClick={onCheckout}
              className="w-full py-4.5 bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-black tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2.5 rounded-none outline-none"
              id="checkout-drawer-trigger"
            >
              <span>{language === "en" ? "PROCEED TO DEPLOY ORDER" : "မှာယူရန် ရှေ့သို့ဆက်မည်"}</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>

            {/* Faction emblem */}
            <div className="flex items-center justify-center gap-1.5 text-neutral-500 border-t border-neutral-950 pt-4" id="secure-emblem">
              <Shield className="w-3.5 h-3.5 text-red-700" />
              <span className="text-[8px] font-mono uppercase tracking-widest">
                STRETOCULTURE DIRECT ORDER INTERACTIONSECURE
              </span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
