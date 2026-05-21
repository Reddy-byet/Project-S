/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Lazy init for Gemini API as per environment guidelines
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY environment variable is not defined. Using dry-run mode.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Real full-stack API Endpoint: AI Styling Assistant
  app.post("/api/styling-assistant", async (req, res) => {
    try {
      const { vibe, selectedItems, lang } = req.body;
      
      const promptText = `
User is seeking styling recommendations for of StretoCulture streetwear products.
Vibe/Setting: "${vibe || "Yangon street rebel"}"
Considered items: ${JSON.stringify(selectedItems || [])}
Output Language: "${lang === "my" ? "Burmese (Myanmar)" : "English"}"

You are the Lead Creative Director and High-Fashion Stylist for 'StretoCulture' (underground luxury streetwear brand from Yangon, Burma, slogan "StretoCulture = Raw Creativity").
Provide outfit styling recommendations incorporating the selected items if any. Keep the tone raw, editorial, streetwise, matching rebel underground youth culture. Use evocative terms about Yangon (monsoons, dark neon alleyways, Sule pagoda skateboard ramps, colonial textures).

You MUST respond in clean JSON matching this exact structure:
{
  "outfitIdea": "Short bold title of the styled look",
  "stylingDescription": "Styling advice on how to layer, accessorize, and carry this outfit",
  "additionalAccessories": "Ideas for additional pieces, footwear or grooming/styling accents",
  "burnSpiritQuote": "A gritty streetwear quote or manifesto line fitting the outfit vibe"
}
`;

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Safe fallback in fallback dev mode when offline/no keys
        const fallbackResponse = lang === "my" ? {
          outfitIdea: "ရန်ကုန် မြေအောက် ကွန်ကရစ် အင်ပါယာ",
          stylingDescription: "မိုးရာသီ ရန်ကုန် လမ်းကြားတွေမှာ ၅၀၀ ဂရမ် ဟူဒီကို အနားဖွာခေါင်းစွပ်နဲ့ တွဲဝတ်ပြီး အောက်ကနေ အပွကာဂိုဘောင်းဘီကို အနီရောင်ဖိနပ်ကြိုးနဲ့ စတိုင်လ်ကျကျ စလွယ်သိုင်း အိတ်တစ်လုံးနဲ့ တွဲဖက်ဝတ်ဆင်ပါ။ ခက်ထန်ပြတ်သားတဲ့ လမ်းဘေးလူငယ်အသွင်ကို အပြည့်အဝပေးစွမ်းမှာပါ။",
          additionalAccessories: "အနီရောင်ရှူးကြိုးများ၊ သံကွင်းနားကပ်များနှင့် Retro မျက်မှန်အနက်ရောင်။",
          burnSpiritQuote: "StretoCulture = တိုက်ပိတ်ခံထားရတဲ့ စိတ်ကူးတွေကို ပခုံးပေါ်မှာဝတ်ဆင်ပြီး လျှောက်လှမ်းခြင်း။"
        } : {
          outfitIdea: "YANGON CONCRETE EMPIRE",
          stylingDescription: "Layer the Raw Vintage Hoodie over the heavy graphic tee. Loose-fitting detatchable cargo pants should pool over your raw sneakers. Complete with the Burmese Syllable Beanie pulled low to capture the monsoon chill.",
          additionalAccessories: "Contrast thick chain necklaces, heavy finger rings, and solid black high-traction streetwear footwear.",
          burnSpiritQuote: "StretoCulture = Raw Creativity. We drape our rebellion on our shoulders."
        };
        return res.json({ success: true, result: fallbackResponse, note: "Offline simulated response" });
      }

      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptText,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              outfitIdea: { type: Type.STRING },
              stylingDescription: { type: Type.STRING },
              additionalAccessories: { type: Type.STRING },
              burnSpiritQuote: { type: Type.STRING },
            },
            required: ["outfitIdea", "stylingDescription", "additionalAccessories", "burnSpiritQuote"],
          },
        },
      });

      if (response && response.text) {
        const resultJson = JSON.parse(response.text.trim());
        res.json({ success: true, result: resultJson });
      } else {
        throw new Error("Empty response from AI model");
      }
    } catch (error: any) {
      console.error("AI Styling Suite Error:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Stripe Session / Payment Intent mock integration structure
  app.post("/api/payment/create-intent", (req, res) => {
    try {
      const { items, currency, shipAddress, paymentMethod } = req.body;
      
      if (!items || items.length === 0) {
        return res.status(400).json({ error: "No items provided in checkouts bag" });
      }
      
      const transactionId = "TX-" + Math.floor(100000 + Math.random() * 900000);
      const fee = currency === "USD" ? 15 : 45000;
      
      let itemsTotal = items.reduce((sum: number, it: any) => {
        const itemPrice = currency === "USD" ? it.product.priceUSD : it.product.priceMMK;
        return sum + (itemPrice * it.quantity);
      }, 0);

      const secureReceipt = {
        transactionId,
        currency,
        itemsCount: items.length,
        itemsSubtotal: itemsTotal,
        shippingFee: fee,
        orderTotal: itemsTotal + fee,
        shippingMetadata: shipAddress,
        paymentStatus: "Deposited_Secured_Sandbox",
        stripeIntentSecret: "sn_live_" + Buffer.from(transactionId).toString("base64"),
        timestamp: new Date().toISOString()
      };

      res.json({ success: true, receipt: secureReceipt });
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // Serve Vite app logic
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`StretoCulture Underground Server running on http://localhost:${PORT}`);
  });
}

startServer();
