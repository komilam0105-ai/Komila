import { GoogleGenAI, Type } from "@google/genai";
import { MenuItem, MENU_ITEMS } from "./menuData";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function naturalLanguageSearch(query: string): Promise<MenuItem[]> {
  if (!query || query.length < 3) return [];

  const systemInstruction = `
    You are a McDonald's menu expert. Based on the user's natural language query, recommend the best items from our current menu.
    Menu context: ${JSON.stringify(MENU_ITEMS.map(i => ({ id: i.id, name: i.name, tags: i.tags, calories: i.calories, price: i.price })))}

    Rules:
    1. Return ONLY the IDs of the recommended items as a JSON array.
    2. If no items match, return an empty array.
    3. Be smart about dietary requests (e.g., "low calorie" means < 400).
    4. Handle queries like "something spicy", "kids meal", "breakfast ideas", "cheap burger".
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      },
    });

    const ids = JSON.parse(response.text || "[]") as string[];
    return MENU_ITEMS.filter(item => ids.includes(item.id));
  } catch (error) {
    console.error("Gemini Search Error:", error);
    return [];
  }
}

export async function getSmartUpsell(cartIds: string[], location: string = "Chicago"): Promise<any> {
  const cartItems = MENU_ITEMS.filter(i => cartIds.includes(i.id));
  const timeOfDay = new Date().getHours();
  let timeStr = "morning";
  if (timeOfDay >= 11 && timeOfDay < 17) timeStr = "afternoon";
  if (timeOfDay >= 17) timeStr = "evening";

  const systemInstruction = `
    You are a McDonald's upsell recommendation engine. 
    Cart items: ${JSON.stringify(cartItems.map(i => i.name))}
    Time of day: ${timeStr}
    Location: ${location}
    Loyalty Tier: Gold

    Rules:
    1. Never suggest an item already in the cart.
    2. Prioritize high-margin items (desserts, drinks, sides).
    3. Use time-of-day context (morning -> coffee, evening -> dessert).
    4. Keep suggestions under 20 words each.
    5. Match the casual, fun McDonald's brand voice.
    
    Return EXACTLY one suggestion as JSON: { "item_name": string, "price": number, "reason": string, "urgency_level": "low" | "medium" | "high" }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Suggest one add-on for this cart.",
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            item_name: { type: Type.STRING },
            price: { type: Type.NUMBER },
            reason: { type: Type.STRING },
            urgency_level: { type: Type.STRING, enum: ["low", "medium", "high"] }
          },
          required: ["item_name", "price", "reason", "urgency_level"]
        }
      },
    });

    return JSON.parse(response.text || "null");
  } catch (error) {
    console.error("Gemini Upsell Error:", error);
    return null;
  }
}
