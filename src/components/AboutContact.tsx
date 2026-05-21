/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Mail, Facebook, Send, ThumbsUp, Landmark, Heart } from "lucide-react";
import { Language } from "../types";
import { TRANSLATIONS } from "../data";

interface AboutContactProps {
  language: Language;
}

export default function AboutContact({ language }: AboutContactProps) {
  const t = TRANSLATIONS[language];

  const [formName, setFormName] = useState<string>("");
  const [formEmail, setFormEmail] = useState<string>("");
  const [formMessage, setFormMessage] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormName("");
    setFormEmail("");
    setFormMessage("");
    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="about-contact-section">
      
      {/* Brand Story (High Fashion Editorial Style) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center lg:items-stretch mb-20 pb-16 border-b border-neutral-900" id="editorial-story">
        
        {/* Story Text block (Cols 6) */}
        <div className="lg:col-span-6 flex flex-col justify-between py-4" id="story-narrative">
          <div className="space-y-6">
            <span className="text-[10px] font-mono tracking-widest text-red-500 uppercase block">
              STRETO ARCHIVAL FOUNDING MANIFESTO
            </span>
            <h2 className="font-mono text-xl sm:text-3xl lg:text-4xl font-black text-white uppercase tracking-wider leading-tight">
              {t.story_heading}
            </h2>
            <div className="space-y-4 text-xs sm:text-sm font-mono text-neutral-400 tracking-wider leading-relaxed uppercase">
              <p>{t.story_body_1}</p>
              <p>{t.story_body_2}</p>
            </div>
          </div>

          <div className="mt-8 p-4 bg-neutral-950 border border-neutral-900 flex items-center gap-3">
            <Heart className="w-5 h-5 text-red-650" />
            <span className="text-[10px] sm:text-xs font-mono font-bold text-white uppercase tracking-widest">
              {t.founder_message}
            </span>
          </div>
        </div>

        {/* Dynamic visual placeholder lookbook block (Cols 6) */}
        <div className="lg:col-span-6 relative aspect-[3/4] lg:aspect-auto bg-neutral-950 overflow-hidden border border-neutral-900" id="story-visual-card">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
          <img
            src="/src/assets/images/streto_lookbook_1_1779354185836.png"
            alt="Burmese teenagers in custom vests in colonial Rangon alleys"
            className="w-full h-full object-cover filter brightness-75 contrast-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-6 left-6 z-20 space-y-1 text-left">
            <span className="block text-[8px] font-mono text-red-500 uppercase">VOL 1 LOOKBOOK MODEL SPOT</span>
            <span className="block text-xs sm:text-sm font-mono font-black text-white uppercase">SULE ALLEYWAYS EXTREME</span>
          </div>
        </div>

      </div>

      {/* Brand specs panel */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20 text-center uppercase" id="brand-pillars">
        {[
          { title: "FOUNDERS SPIRIT", value: "TEENAGER COLLECTIVE", desc: "Formulated in downtown Yangon by rebels." },
          { title: "COTTON GRADE", value: "480GSM HEAVY FRENCH TERRY", desc: "The thickest bespoke drop fabric available." },
          { title: "OUR ETHOS", value: "RAW CREATIVITY", desc: "No guidelines, no compromises." },
          { title: "WORLDWIDE ACCESS", value: "EXPRESS GLOBAL SHIPPING", desc: "Yangon to Tokyo, London, Paris and beyond." }
        ].map((pil, idx) => (
          <div key={idx} className="bg-[#0a0a0a] border border-neutral-900 p-6 flex flex-col justify-between h-40">
            <span className="text-[9px] font-mono text-neutral-500">{pil.title}</span>
            <span className="text-xs font-mono font-black text-white px-1 leading-tight">{pil.value}</span>
            <span className="text-[9px] font-mono text-neutral-400 capitalize">{pil.desc}</span>
          </div>
        ))}
      </div>

      {/* Join the Faction form and Social ties */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="contacts-block">
        
        {/* Info panel (Cols 5) */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-between" id="contacts-info-card">
          <div className="space-y-4">
            <h3 className="font-mono text-xl sm:text-2xl font-black text-white uppercase tracking-wider">
              {t.contact_header}
            </h3>
            <p className="text-xs font-mono text-neutral-400 uppercase tracking-wider leading-relaxed">
              {t.contact_sub}
            </p>
          </div>

          <div className="space-y-4 pt-6 border-t border-neutral-950">
            {/* Direct Email */}
            <div className="flex items-center gap-3.5" id="direct-email-row">
              <div className="p-3 bg-neutral-900 border border-neutral-800 text-red-500">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-[8px] font-mono text-neutral-500 uppercase">DIRECT DISPATCH MAIL</span>
                <a
                  href="mailto:stretoculturehomies@gmail.com"
                  className="font-mono text-xs sm:text-sm text-neutral-200 hover:text-red-500 select-all"
                >
                  stretoculturehomies@gmail.com
                </a>
              </div>
            </div>

            {/* Direct Facebook Link Representation */}
            <div className="flex items-center gap-3.5" id="direct-facebook-row">
              <div className="p-3 bg-neutral-900 border border-neutral-800 text-blue-500">
                <Facebook className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-[8px] font-mono text-neutral-500 uppercase">OFFICIAL FACTION FACEBOOK</span>
                <a
                  href="https://www.facebook.com/share/18kUTdS2qm/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs sm:text-sm text-neutral-200 hover:text-red-500 break-all underline decoration-red-600 underline-offset-4"
                >
                  stretoculture / Facebook Feed
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Secure Message Form (Cols 7) */}
        <div className="lg:col-span-7 bg-[#0a0a0a] border border-neutral-900 p-6 sm:p-8 relative" id="message-form-card">
          {submitted && (
            <div className="absolute inset-0 bg-[#0a0a0a]/95 z-30 flex flex-col items-center justify-center text-center p-6 space-y-3" id="contact-submission-notice">
              <ThumbsUp className="w-8 h-8 text-red-650 animate-bounce" />
              <h4 className="font-mono text-sm font-black text-white uppercase tracking-widest">
                DISPATCH SECURE AND VERIFIED!
              </h4>
              <p className="max-w-xs mx-auto text-[11px] font-mono text-neutral-400 capitalize">
                Your message has been coded directly to the founders. Absolute discretion. SC Allied.
              </p>
            </div>
          )}

          <form onSubmit={handleContactSubmit} className="space-y-5">
            <div>
              <label className="block text-neutral-400 font-mono text-xs uppercase tracking-wider mb-2">
                {language === "en" ? "LEGAL NAME / CALLSIGN" : "နာမည် / ခေါ်ဆိုရန်အမည်"}
              </label>
              <input
                type="text"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                required
                placeholder="e.g. Kaung Set"
                className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs font-mono rounded-none focus:outline-none focus:border-red-650"
              />
            </div>

            <div>
              <label className="block text-neutral-400 font-mono text-xs uppercase tracking-wider mb-2">
                {language === "en" ? "SECURE EMAIL ACCOUNT" : "အီးမေးလ် လိပ်စာ"}
              </label>
              <input
                type="email"
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
                required
                placeholder="e.g. kaungset@email.com"
                className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs font-mono rounded-none focus:outline-none focus:border-red-650"
              />
            </div>

            <div>
              <label className="block text-neutral-400 font-mono text-xs uppercase tracking-wider mb-2">
                {language === "en" ? "MESSAGE TRANSCRIPT" : "ပေးပို့လိုသော သတင်းအချက်အလက်"}
              </label>
              <textarea
                value={formMessage}
                onChange={(e) => setFormMessage(e.target.value)}
                required
                rows={4}
                placeholder="Write your lookbook pitching, custom orders or collaborative designs..."
                className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs font-mono rounded-none focus:outline-none focus:border-red-650 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4.5 bg-red-600 hover:bg-white hover:text-black text-white text-xs font-mono font-black tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>{language === "en" ? "DISPATCH FACTION TRANSMISSION" : "သတင်းစကား ပေးပို့မည်"}</span>
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
