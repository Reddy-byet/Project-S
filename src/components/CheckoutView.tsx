/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { CartItem, Language } from "../types";
import { TRANSLATIONS } from "../data";
import { ShieldCheck, Calendar, CreditCard, ChevronRight, Check } from "lucide-react";

interface CheckoutViewProps {
  cartItems: CartItem[];
  language: Language;
  currency: "en" | "my";
  onSuccessOrder: () => void;
}

interface StripeIntentReceipt {
  transactionId: string;
  currency: string;
  itemsCount: number;
  itemsSubtotal: number;
  shippingFee: number;
  orderTotal: number;
  shippingMetadata: any;
  paymentStatus: string;
  stripeIntentSecret: string;
  timestamp: string;
}

export default function CheckoutView({
  cartItems,
  language,
  currency,
  onSuccessOrder,
}: CheckoutViewProps) {
  const t = TRANSLATIONS[language];

  const [fullName, setFullName] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [country, setCountry] = useState<string>("Myanmar");
  const [zipCode, setZipCode] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [receipt, setReceipt] = useState<StripeIntentReceipt | null>(null);

  const subtotal = cartItems.reduce((acc, item) => {
    const itemPrice = currency === "en" ? item.product.priceUSD : item.product.priceMMK;
    return acc + (itemPrice * item.quantity);
  }, 0);

  const shippingFee = currency === "en" ? 15 : 45000;
  const grandTotal = subtotal + shippingFee;

  const handleOrderSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const shipAddress = {
      fullName,
      address,
      city,
      country,
      zipCode,
    };

    try {
      const response = await fetch("/api/payment/create-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cartItems,
          currency: currency === "en" ? "USD" : "MMK",
          shipAddress,
          paymentMethod: "stripe_card",
        }),
      });

      const data = await response.json();
      if (data && data.success) {
        setReceipt(data.receipt);
      } else {
        throw new Error(data.error || "Payment intent failure");
      }
    } catch (err) {
      console.error(err);
      alert(language === "en" ? "Secure Transaction setup failed. Please try Wave/Kpay." : "ငွေပေးချေမှုစနစ် အဆင်မပြေဖြစ်နေပါသည်။");
    } finally {
      setLoading(false);
    }
  };

  const handleSuccessFlowClose = () => {
    setReceipt(null);
    onSuccessOrder();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="checkout-view-section">
      
      {/* Editorial Title banner */}
      <div className="border-b border-red-950/40 pb-6 mb-12 text-center sm:text-left" id="checkout-introduction">
        <h2 className="font-mono text-3xl sm:text-5xl font-black uppercase text-white tracking-widest mt-2">
          {t.checkout_title}
        </h2>
        <span className="text-xs font-mono text-red-500 uppercase mt-2 block tracking-widest">
          {t.checkout_sub}
        </span>
      </div>

      {!receipt ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="checkout-main-grid">
          
          {/* Shipping document address section (Cols 7) */}
          <form onSubmit={handleOrderSubmission} className="lg:col-span-7 space-y-6" id="checkout-details-form">
            
            <div className="bg-[#0a0a0a] border border-neutral-900 p-6 sm:p-8 space-y-6">
              <h3 className="font-mono text-xs font-black uppercase tracking-widest text-white border-b border-neutral-900 pb-3 mb-4">
                {language === "en" ? "COURIER DELIVERY DOSSIER" : "ပို့ဆောင်ရေး သတင်းအချက်အလက်"}
              </h3>

              <div className="space-y-4">
                
                <div>
                  <label className="block text-neutral-400 font-mono text-xs uppercase tracking-wider mb-2">
                    {t.shipping_fullname}
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    placeholder="e.g. Min Thu Han"
                    className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs font-mono rounded-none focus:outline-none focus:border-red-650"
                  />
                </div>

                <div>
                  <label className="block text-neutral-400 font-mono text-xs uppercase tracking-wider mb-2">
                    {t.shipping_address}
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                    placeholder="e.g. Hledan Road, Block 4, Kamayut Township"
                    className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs font-mono rounded-none focus:outline-none focus:border-red-650"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-neutral-400 font-mono text-xs uppercase tracking-wider mb-2">
                      {t.shipping_city}
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      required
                      placeholder="e.g. Yangon"
                      className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs font-mono rounded-none focus:outline-none focus:border-red-650"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-400 font-mono text-xs uppercase tracking-wider mb-2">
                      {t.shipping_zip}
                    </label>
                    <input
                      type="text"
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      required
                      placeholder="e.g. 11041"
                      className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs font-mono rounded-none focus:outline-none focus:border-red-650"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-400 font-mono text-xs uppercase tracking-wider mb-2">
                    {t.shipping_country}
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 text-neutral-300 text-xs font-mono rounded-none focus:outline-none focus:border-red-650 cursor-pointer"
                  >
                    <option value="Myanmar">Myanmar (Burma)</option>
                    <option value="Singapore">Singapore</option>
                    <option value="Thailand">Thailand</option>
                    <option value="Japan">Japan</option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                  </select>
                </div>
              </div>

            </div>

            {/* Payment Section */}
            <div className="bg-[#0a0a0a] border border-neutral-900 p-6 sm:p-8 space-y-4">
              <h3 className="font-mono text-xs font-black uppercase tracking-widest text-white border-b border-neutral-900 pb-3 mb-4">
                {language === "en" ? "STRIPE VERIFIED CARD GATEWAY" : "Stripe အတည်ပြု ကတ်စနစ်"}
              </h3>

              <div className="p-4 bg-neutral-950 border border-neutral-900 rounded-none flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-red-650" />
                <div className="flex-grow">
                  <span className="block text-[10px] font-mono font-bold text-white">4242 •••• •••• 4242</span>
                  <span className="block text-[8px] font-mono text-neutral-500 uppercase">SANDBOX SECURE CARRIER</span>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-1/2">
                  <span className="block text-[9px] font-mono text-neutral-500 uppercase tracking-wider mb-1.5">MUTABLE EXPIRY</span>
                  <div className="px-3.5 py-2.5 bg-neutral-950 text-neutral-400 font-mono text-xs border border-neutral-[850] select-none">12 / 29</div>
                </div>
                <div className="w-1/2">
                  <span className="block text-[9px] font-mono text-neutral-500 uppercase tracking-wider mb-1.5">SECURE CODE</span>
                  <div className="px-3.5 py-2.5 bg-neutral-950 text-neutral-400 font-mono text-xs border border-neutral-[850] select-none">•••</div>
                </div>
              </div>

              <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider leading-relaxed">
                {t.payment_disclaimer}
              </p>
            </div>

            {/* Form button triggers */}
            <button
              type="submit"
              disabled={loading || cartItems.length === 0}
              className={`w-full py-5 bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-black tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2.5 rounded-none outline-none ${
                loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-white" />
              <span>{loading ? "TRANSACTING SECURE DEPOSIT..." : t.checkout_btn}</span>
            </button>
          </form>

          {/* Checkout Bag items summary (Cols 5) */}
          <div className="lg:col-span-5 bg-[#070707] border border-neutral-900 p-6 sm:p-8 flex flex-col justify-between h-fit" id="checkout-bag-summary">
            <div>
              <h3 className="font-mono text-xs font-black uppercase tracking-widest text-white border-b border-neutral-900 pb-3 mb-6">
                {t.order_summary}
              </h3>

              <div className="space-y-4" id="checkout-summary-list">
                {cartItems.map((item, idx) => (
                  <div key={idx} className="flex gap-3 justify-between items-center text-xs font-mono py-2 border-b border-neutral-950">
                    <div className="flex-grow">
                      <span className="font-black text-white hover:text-red-500 uppercase transition-colors">
                        {language === "en" ? item.product.name : item.product.nameYg}
                      </span>
                      <span className="block text-[9px] text-neutral-500 uppercase">
                        {item.selectedSize} / {item.selectedColor} (x{item.quantity})
                      </span>
                    </div>
                    <span className="font-bold text-white text-right">
                      {currency === "en" 
                        ? `$${item.product.priceUSD * item.quantity}` 
                        : `${(item.product.priceMMK * item.quantity).toLocaleString()} MMK`}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary Price table specs */}
            <div className="space-y-3 mt-8 pt-6 border-t border-neutral-950 font-mono text-xs" id="checkout-pricing">
              <div className="flex justify-between text-neutral-450 text-neutral-400">
                <span>{t.subtotal}</span>
                <span>
                  {currency === "en" ? `$${subtotal}` : `${subtotal.toLocaleString()} MMK`}
                </span>
              </div>
              <div className="flex justify-between text-neutral-450 text-neutral-400">
                <span>{t.shipping_fee}</span>
                <span>
                  {currency === "en" ? `$${shippingFee}` : `${shippingFee.toLocaleString()} MMK`}
                </span>
              </div>
              
              <div className="border-t border-neutral-900 pt-4 flex justify-between font-black text-sm text-white">
                <span>{t.total}</span>
                <span className="text-red-600">
                  {currency === "en" ? `$${grandTotal}` : `${grandTotal.toLocaleString()} MMK`}
                </span>
              </div>
            </div>

          </div>

        </div>
      ) : (
        /* Successful Stripe transacted Receipt view */
        <div className="max-w-xl mx-auto bg-neutral-950 border border-neutral-800 p-8 text-center space-y-6" id="payment-receipt-board">
          <div className="w-12 h-12 bg-red-950/20 border border-red-800 text-red-500 flex items-center justify-center mx-auto rounded-full">
            <Check className="w-6 h-6" />
          </div>

          <div className="space-y-2">
            <h3 className="font-mono text-lg font-black text-white uppercase tracking-widest text-center">
              STRETO TRANSACTION SUCCESS!
            </h3>
            <p className="max-w-md mx-auto text-xs font-mono text-neutral-400 leading-relaxed uppercase">
              {t.thanks_order}
            </p>
          </div>

          {/* Tabular specs */}
          <div className="border border-neutral-900 p-4 bg-[#0a0a0a] font-mono text-[10px] space-y-2 text-left tracking-wider">
            <div className="flex justify-between"><span className="text-neutral-500">TRANSACTION ID</span><span className="font-bold text-white">{receipt.transactionId}</span></div>
            <div className="flex justify-between"><span className="text-neutral-500">STATUS</span><span className="font-bold text-red-500">{receipt.paymentStatus}</span></div>
            <div className="flex justify-between"><span className="text-neutral-500">CURRENCY REF</span><span className="font-bold text-white">{receipt.currency}</span></div>
            <div className="flex justify-between"><span className="text-neutral-500">COMPUTED TOTAL</span><span className="font-bold text-white">{receipt.currency === "USD" ? `$${receipt.orderTotal}` : `${receipt.orderTotal.toLocaleString()} MMK`}</span></div>
            <div className="flex justify-between"><span className="text-neutral-500">FITTING CLIENT KEY</span><span className="font-bold text-neutral-400 select-all truncate max-w-[180px]">{receipt.stripeIntentSecret}</span></div>
            <div className="flex justify-between"><span className="text-neutral-500">TIMESTAMP LOG</span><span className="font-bold text-neutral-450 text-neutral-400">{receipt.timestamp}</span></div>
          </div>

          <button
            onClick={handleSuccessFlowClose}
            className="w-full py-4 bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-black tracking-widest uppercase transition-all duration-300"
            id="close-success-flow"
          >
            RETURN TO BASKET
          </button>
        </div>
      )}

    </div>
  );
}
